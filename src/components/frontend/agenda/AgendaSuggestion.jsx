import { useEffect, useState } from "react";
import AgendaForm from "./AgendaForm";
import { can } from "../data/userPermission";
import { useMember } from "../member-home-page/MemberContext";
import supabase from "../lib/supabase";
import { useLanguage } from "../context/LanguageContext";
import "./agenda.css";

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";

const total = 32;

const AgendaSuggestion = () => {
  const member = useMember();
  const canAdd = can(member.role, "add", "agenda");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deletingPostId, setDeletingPostId] = useState(null);
  const [likeError, setLikeError] = useState("");
  const [likingPostId, setLikingPostId] = useState(null);

  const { t } = useLanguage();

  useEffect(() => {
    let isCurrent = true;

    const loadPosts = async () => {
      try {
        // RLS decides which agenda rows this signed-in member may read.
        const { data, error } = await supabase
          .from("agenda_posts")
          .select("id, owner_id, agenda_title, description, created_at")
          .order("created_at", { ascending: false });

        if (error) {
          if (isCurrent) setLoadError(error.message);
          return;
        }

        let likeSummaries = [];
        if (data.length > 0) {
          const { data: summaryData, error: summaryError } = await supabase.rpc(
            "get_agenda_post_like_summary",
            { p_post_ids: data.map((post) => post.id) },
          );

          if (summaryError) {
            if (isCurrent) setLoadError(summaryError.message);
            return;
          }

          likeSummaries = summaryData;
        }

        const likeSummaryByPost = new Map(
          likeSummaries.map((summary) => [summary.agenda_post_id, summary]),
        );

        const ownerIds = [...new Set(data.map((post) => post.owner_id))];
        let authors = [];

        if (ownerIds.length > 0) {
          const { data: authorData, error: authorsError } = await supabase
            .from("agenda_post_authors")
            .select("owner_id, first_name, last_name")
            .in("owner_id", ownerIds);

          if (authorsError) {
            if (isCurrent) setLoadError(authorsError.message);
            return;
          }

          authors = authorData;
        }

        const ownerNames = new Map(
          authors.map((author) => [
            author.owner_id,
            [author.first_name, author.last_name].filter(Boolean).join(" "),
          ]),
        );

        if (isCurrent) {
          setPosts(
            data.map((post) => ({
              ...post,
              ownerId: post.owner_id,
              ownerName: ownerNames.get(post.owner_id),
              datePosted: post.created_at,
              likeCount: likeSummaryByPost.get(post.id)?.like_count ?? 0,
              likedByMe: likeSummaryByPost.get(post.id)?.liked_by_me ?? false,
            })),
          );
        }
      } catch (error) {
        if (isCurrent) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "An unexpected error occurred while loading agenda posts.",
          );
        }
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    loadPosts();

    return () => {
      isCurrent = false;
    };
  }, []);

  const handleLike = async (post) => {
    if (post.ownerId === member.id || likingPostId !== null) return;

    setLikeError("");
    setLikingPostId(post.id);

    try {
      const request = post.likedByMe
        ? supabase
            .from("agenda_post_likes")
            .delete()
            .eq("agenda_post_id", post.id)
            .eq("member_id", member.id)
        : supabase.from("agenda_post_likes").insert({
            agenda_post_id: post.id,
            member_id: member.id,
          });
      const { error } = await request;

      if (error) {
        setLikeError(error.message);
        return;
      }

      setPosts((previousPosts) =>
        previousPosts.map((existingPost) =>
          existingPost.id === post.id
            ? {
                ...existingPost,
                likeCount: Math.max(
                  0,
                  existingPost.likeCount + (post.likedByMe ? -1 : 1),
                ),
                likedByMe: !post.likedByMe,
              }
            : existingPost,
        ),
      );
    } catch (error) {
      setLikeError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while updating the like.",
      );
    } finally {
      setLikingPostId(null);
    }
  };

  // Add or update an agenda post
  const handleSave = async (postData) => {
    setSaveError("");
    setIsSaving(true);

    try {
      if (editingPost) {
        if (
          !can(member.role, "edit", "agenda", {
            userId: member.id,
            ownerId: editingPost.ownerId,
          })
        ) {
          return;
        }

        const { data: updatedPost, error } = await supabase
          .from("agenda_posts")
          .update({
            agenda_title: postData.title,
            description: postData.description,
          })
          .eq("id", editingPost.id)
          .eq("owner_id", member.id)
          .select("id, owner_id, agenda_title, description, created_at")
          .single();

        if (error) {
          setSaveError(error.message);
          return;
        }

        setPosts((previousPosts) =>
          previousPosts.map((post) =>
            post.id === updatedPost.id
              ? {
                  ...post,
                  ...updatedPost,
                  ownerId: updatedPost.owner_id,
                  datePosted: updatedPost.created_at,
                }
              : post,
          ),
        );
      } else {
        if (!canAdd) return;

        // The owner comes from the signed-in session; the database supplies ID and timestamp.
        const { data: insertedPost, error } = await supabase
          .from("agenda_posts")
          .insert({
            owner_id: member.id,
            agenda_title: postData.title,
            description: postData.description,
          })
          .select("id, owner_id, agenda_title, description, created_at")
          .single();

        if (error) {
          setSaveError(error.message);
          return;
        }

        setPosts((previousPosts) => [
          {
            ...insertedPost,
            ownerId: insertedPost.owner_id,
            ownerName: [member.firstName, member.lastName]
              .filter(Boolean)
              .join(" "),
            datePosted: insertedPost.created_at,
            likeCount: 0,
            likedByMe: false,
          },
          ...previousPosts,
        ]);
      }

      setShowForm(false);
      setEditingPost(null);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while saving the agenda post.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  // Open form to edit a post
  const handleEdit = (post) => {
    if (
      !can(member.role, "edit", "agenda", {
        userId: member.id,
        ownerId: post.ownerId,
      })
    ) {
      return;
    }

    setEditingPost(post);
    setShowForm(true);
  };

  // Delete a post
  const handleDelete = async (post) => {
    if (
      !can(member.role, "delete", "agenda", {
        userId: member.id,
        ownerId: post.ownerId,
      })
    ) {
      return;
    }

    setDeleteError("");
    setDeletingPostId(post.id);

    try {
      const { error } = await supabase
        .from("agenda_posts")
        .delete()
        .eq("id", post.id)
        .eq("owner_id", member.id)
        .select("id")
        .single();

      if (error) {
        setDeleteError(error.message);
        return;
      }

      setPosts((previousPosts) =>
        previousPosts.filter((existingPost) => existingPost.id !== post.id),
      );
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "An unexpected error occurred while deleting the agenda post.",
      );
    } finally {
      setDeletingPostId(null);
    }
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  return (
    <div className="agenda-container">
      <header className="agenda-header">
        <h2>{t.agenda.agenda_title}</h2>

        {canAdd && !showForm && (
          <button
            className="add-agenda-button"
            onClick={() => setShowForm(true)}
          >
            {t.agenda.post_agenda}
          </button>
        )}
      </header>
      {showForm && (
        <>
          {saveError && <p role="alert">Could not save post: {saveError}</p>}
          <AgendaForm
            post={editingPost}
            onSave={handleSave}
            onCancel={handleCancel}
            isSaving={isSaving}
          />
        </>
      )}

      <div className="agenda-posts">
        <h3>{t.agenda.agenda_suggestion}</h3>
        {deleteError && (
          <p role="alert">Could not delete agenda post: {deleteError}</p>
        )}
        {likeError && <p role="alert">Could not update like: {likeError}</p>}

        {isLoading ? (
          <p role="status">Loading agenda posts...</p>
        ) : loadError ? (
          <p role="alert">Could not load agenda posts: {loadError}</p>
        ) : posts.length === 0 ? (
          <p>{t.agenda.no_agenda_posted}</p>
        ) : (
          <div className="agenda-grid">
            {posts.map((post) => (
              <div className="agenda-card" key={post.id}>
                <h3>{post.agenda_title}</h3>

                <p>{post.description}</p>

                <small>Posted by: {post.ownerName || "Unknown member"}</small>

                <small>
                  Date posted:{" "}
                  {post.datePosted
                    ? new Date(post.datePosted).toLocaleDateString()
                    : "Unknown"}
                </small>

                <div className="agenda-actions">
                  <button
                    type="button"
                    className="like"
                    onClick={() => handleLike(post)}
                    disabled={
                      post.ownerId === member.id || likingPostId !== null
                    }
                    aria-pressed={post.likedByMe}
                    aria-label={
                      post.ownerId === member.id
                        ? `Your post, ${post.likeCount} likes`
                        : post.likedByMe
                          ? "Unlike agenda post"
                          : "Like agenda post"
                    }
                  >
                    <ThumbUpAltIcon aria-hidden="true" />
                    {post.likeCount > 0 ? post.likeCount : " "}
                  </button>

                  {/* Owners alone get edit and delete controls for their posts. */}
                  {can(member.role, "edit", "agenda", {
                    userId: member.id,
                    ownerId: post.ownerId,
                  }) && (
                    <div className="agenda-owner-actions">
                      <button
                        onClick={() => handleEdit(post)}
                        disabled={deletingPostId === post.id}
                      >
                        {t.agenda.create_agenda.edit}
                      </button>
                      {can(member.role, "delete", "agenda", {
                        userId: member.id,
                        ownerId: post.ownerId,
                      }) && (
                        <button
                          onClick={() => handleDelete(post)}
                          disabled={deletingPostId === post.id}
                        >
                          {deletingPostId === post.id
                            ? "Deleting..."
                            : t.agenda.create_agenda.delete}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AgendaSuggestion;
