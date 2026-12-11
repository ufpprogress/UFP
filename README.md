# UFP

## Project structure

- `src/components/frontend/` contains the React UI, page components, navigation, translations, styles, data, layout, theme context, and Supabase client.
- `src/components/backend/` contains the FastAPI RAG service, its `text.txt` document corpus, and Python requirements.
- `supabase/` contains SQL setup scripts for the hosted Supabase backend.

## Run the frontend

```sh
npm install
npm run dev
```

## Run the RAG API

Install the Python dependencies:

```sh
pip install -r src/components/backend/requirements.txt
```

Set `API_KEY` in the project-root `.env.local` file. Set `FRONTEND_ORIGINS` there when the frontend is served from a non-default origin. Start the API from the project root:

```sh
uvicorn search:app --app-dir src/components/backend --host 0.0.0.0 --port 8000
```

The RAG service reads its document corpus from `src/components/backend/text.txt`.
For a deployed frontend, set `VITE_RAG_API_URL` to the backend service's public
origin when building the frontend. Set `FRONTEND_ORIGINS` on the backend to the
frontend's public origin so the browser can call the API.
