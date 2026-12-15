import cohere
import numpy as np
import pandas as pd

import faiss
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path
import os
from dotenv import load_dotenv
from document import organization_knowledge


# Load environment variables from .env
env_path = Path(__file__).resolve().parents[3] / ".env.local"  
load_dotenv(env_path)


# Retrieve your API key
api_key = os.getenv("API_KEY")
if not api_key:
    raise RuntimeError("Set API_KEY in the backend environment.")

# Create and retrieve a Cohere API key from os.cohere.ai
co = cohere.Client(api_key)


all_documents = []

for document_type, documents in organization_knowledge.items():

    for document in documents:
        all_documents.append({
            **document,
            "document_type": document_type
        })
# print(all_documents)

texts = []
chunk_titles = []
chunk_sources = []

for document in all_documents:
    text = f"Title: {document['title']}\nContent: {document['content']}"
    chunks = [
        part.strip()
        for part in text.split(".")
        if part.strip()
    ]

    texts.extend(chunks)
    chunk_titles.extend([document["title"]] * len(chunks))
    chunk_sources.extend([document["source"]] * len(chunks))

# print(texts)

response = co.embed(
    texts=texts,
    model="embed-english-v3.0",
    input_type="search_document",
).embeddings



embeds = np.array(response)
# print(embeds.shape)


dim = embeds.shape[1]
index = faiss.IndexFlatL2(dim)
# print(index.is_trained)
index.add(np.float32(embeds))


def search(query, number_of_results=3):
    query_embed = co.embed(texts=[query],
                           input_type="search_query",
                           model="embed-english-v3.0").embeddings[0]

    distances, similar_item_ids = index.search(np.float32([query_embed]), number_of_results)

    matched_item_ids = similar_item_ids[0]
    texts_np = np.array(texts)
    results = pd.DataFrame(data={
        "texts": texts_np[matched_item_ids],
        "titles": np.array(chunk_titles)[matched_item_ids],
        "sources": np.array(chunk_sources)[matched_item_ids],
        "distances": distances[0],
    })

    # print(f"query: {query} \nNearest neighbords")
    return results



app = FastAPI()
frontend_origins = os.getenv(
    "FRONTEND_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,https://ufp-frontend-whty.onrender.com",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip().rstrip("/")
        for origin in frontend_origins.split(",")
        if origin.strip()
    ],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)

# Define the incoming request
class Question(BaseModel):
    question: str

# Create an API endpoint
@app.post("/ask")
def ask_question(data: Question):

    # Get user's question
    user_question = data.question

    # Run your existing RAG pipeline
    answer = search(user_question)

    # # Grounded generation
    docs_dict = [{'text': text} for text in answer['texts']]
    response = co.chat(
        message=user_question,
        documents=docs_dict
    )

    sources = (
        answer[["titles", "sources"]]
        .drop_duplicates()
        .rename(columns={"titles": "title", "sources": "source"})
        .to_dict(orient="records")
    )

    # Return answer as JSON
    return {
        "question": user_question,
        "answer": str(response.text),
        "sources": sources,
    }






























# query = "How much referral bonus is paid for a senior position, and when is it paid?"

# results = search(query)

# # Grounded generation
# docs_dict = [{'text': text} for text in results['texts']]
# response = co.chat(
#     message=query,
#     documents=docs_dict
# )

# print(response.text)