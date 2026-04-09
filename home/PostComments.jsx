import React, { useState, useRef, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaImage, FaTimes, FaTrash, FaThumbsUp } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../src/components/context/AuthContext";
import toast from "react-hot-toast";

const BASE_URL = "https://route-posts.routemisr.com";

export default function PostComments() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const fileInputRef = useRef(null);

  const currentUserId = user?.id || user?._id || user?.userId || user?.sub;

  const [newComment, setNewComment] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editCommentContent, setEditCommentContent] = useState("");

  const fetchComments = async () => {
    const token = localStorage.getItem("token");
    const response = await axios.get(
      `${BASE_URL}/posts/${id}/comments?page=1`,
      { headers: { token } }
    );
    return response.data?.data?.comments || response.data?.comments || [];
  };

  const { data: comments = [], isLoading, isError, error } = useQuery({
    queryKey: ["comments", id],
    queryFn: fetchComments,
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  });

  const addCommentMutation = useMutation({
    mutationFn: async (formData) => {
      const token = localStorage.getItem("token");
      return axios.post(
        `${BASE_URL}/posts/${id}/comments`,
        formData,
        { 
          headers: { 
            token,
            "Content-Type": "multipart/form-data"
          } 
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", id]);
      setNewComment("");
      setSelectedImage(null);
      setImagePreview(null);
      toast.success("Comment posted successfully!");
    },
    onError: (err) => {
      console.error("Failed to post comment", err);
      toast.error(err.response?.data?.message || "Failed to post comment");
    }
  });

  const updateCommentMutation = useMutation({
    mutationFn: async ({ commentId, content }) => {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("content", content);

      return axios.put(
        `${BASE_URL}/posts/${id}/comments/${commentId}`,
        formData,
        { 
          headers: { 
            token,
            "Content-Type": "multipart/form-data" 
          } 
        }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", id]);
      setEditingCommentId(null);
      setEditCommentContent("");
      toast.success("Comment updated successfully!");
    },
    onError: (err) => {
      console.error("Failed to update comment", err);
      toast.error(err.response?.data?.message || "Failed to update comment");
    }
  });

  const deleteCommentMutation = useMutation({
    mutationFn: async (commentId) => {
      const token = localStorage.getItem("token");
      return axios.delete(
        `${BASE_URL}/posts/${id}/comments/${commentId}`,
        { headers: { token } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["comments", id]);
      toast.success("Comment deleted successfully!");
    },
    onError: (err) => {
      console.error("Failed to delete comment", err);
      toast.error(err.response?.data?.message || "Failed to delete comment");
    }
  });

  const likeCommentMutation = useMutation({
    mutationFn: async (commentId) => {
      const token = localStorage.getItem("token");
      return axios.put(
        `${BASE_URL}/posts/${id}/comments/${commentId}/like`,
        {},
        { headers: { token } }
      );
    },
    onMutate: async (commentId) => {
      await queryClient.cancelQueries(["comments", id]);
      const previousComments = queryClient.getQueryData(["comments", id]);
      queryClient.setQueryData(["comments", id], (old) => {
        if (!old) return [];
        return old.map(c => {
          if (c._id === commentId) {
            const isLiked = c.likedByMe || c.likes?.some(l => l._id === currentUserId);
            return {
              ...c,
              likedByMe: !isLiked,
              likesCount: Math.max(0, isLiked ? (c.likesCount - 1) : (c.likesCount + 1))
            };
          }
          return c;
        });
      });
      return { previousComments };
    },
    onError: (err, commentId, context) => {
      queryClient.setQueryData(["comments", id], context.previousComments);
      console.error("Failed to toggle like", err);
      toast.error(err.response?.data?.message || "Failed to toggle like");
    },
    onSettled: () => {
      queryClient.invalidateQueries(["comments", id]);
    },
  });

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!newComment.trim() && !selectedImage) return;

    const formData = new FormData();
    formData.append("content", newComment);
    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    addCommentMutation.mutate(formData);
  }

  function handleDeleteComment(commentId) {
    deleteCommentMutation.mutate(commentId);
  }

  function handleStartEdit(comment) {
    setEditingCommentId(comment._id);
    setEditCommentContent(comment.content);
  }

  function handleSaveEdit(commentId) {
    if (!editCommentContent.trim()) return;
    updateCommentMutation.mutate({ commentId, content: editCommentContent });
  }

  return (
    <div className="max-w-2xl mx-auto py-6 px-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2 cursor-pointer"
      >
        <span>&larr;</span> Back to Feed
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">
          Comments
        </h1>

        <form onSubmit={handleAddComment} className="mb-8">
          <div className="flex flex-col gap-3">
            <div className="flex gap-3">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                disabled={addCommentMutation.isPending}
              />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                ref={fileInputRef}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current.click()}
                className="flex items-center justify-center text-gray-400 hover:text-blue-600 transition-colors p-2 rounded-xl border border-gray-200 bg-gray-50 cursor-pointer"
                disabled={addCommentMutation.isPending}
              >
                <FaImage size={20} />
              </button>
              <button
                type="submit"
                disabled={addCommentMutation.isPending || (!newComment.trim() && !selectedImage)}
                className="bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {addCommentMutation.isPending ? "..." : "Post"}
              </button>
            </div>

            {imagePreview && (
              <div className="relative w-32 h-32 rounded-xl overflow-hidden border border-gray-200">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => { setSelectedImage(null); setImagePreview(null); }}
                  className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full hover:bg-black/70 transition-colors cursor-pointer"
                >
                  <FaTimes size={10} />
                </button>
              </div>
            )}
          </div>
        </form>

        {(isLoading && !comments.length) && (
          <div className="flex flex-col items-center justify-center py-10 gap-3 text-gray-400">
            <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">Loading comments...</span>
          </div>
        )}

        {!isLoading && !isError && comments.length === 0 && (
          <div className="text-center py-10 text-gray-400 text-sm">
            No comments yet. Be the first to comment!
          </div>
        )}

        {comments.map((c) => {
          const isCommentOwner = currentUserId && currentUserId === c.commentCreator?._id;
          const isEditing = editingCommentId === c._id;

          return (
            <div key={c._id} className="flex items-start gap-3 mb-4 last:mb-0">
              {c.commentCreator?.photo ? (
                <img
                  src={c.commentCreator.photo}
                  alt={c.commentCreator?.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-gray-100 shrink-0"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold shrink-0">
                  {c.commentCreator?.name?.[0]?.toUpperCase() || "?"}
                </div>
              )}
              <div className="flex-1 flex flex-col gap-1">
                <div className="bg-gray-50 rounded-2xl px-4 py-3 border border-gray-100">
                  <p className="text-sm font-bold text-gray-900 mb-1">
                    {c.commentCreator?.name || "Unknown"}
                  </p>
                  
                  {isEditing ? (
                    <div className="flex flex-col gap-2 mt-2">
                      <textarea
                        value={editCommentContent}
                        onChange={(e) => setEditCommentContent(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                        rows={2}
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingCommentId(null)}
                          className="text-xs text-gray-500 hover:text-gray-700 font-medium px-2 py-1 rounded cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(c._id)}
                          disabled={updateCommentMutation.isPending || !editCommentContent.trim()}
                          className="text-xs text-blue-600 hover:text-blue-800 font-bold px-2 py-1 rounded cursor-pointer disabled:text-blue-300"
                        >
                          {updateCommentMutation.isPending ? "Saving..." : "Save"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {c.content}
                    </p>
                  )}
                </div>
                {c.image && (
                  <img 
                    src={c.image} 
                    alt="comment-attachment" 
                    className="max-w-xs rounded-xl border border-gray-100 shadow-sm"
                  />
                )}
                <div className="flex items-center gap-4 px-2 pt-1">
                  <button
                    onClick={() => likeCommentMutation.mutate(c._id)}
                    className={`flex items-center gap-1 text-xs transition-colors cursor-pointer ${
                      c.likedByMe || (c.likes?.some(l => l._id === currentUserId)) 
                        ? "text-blue-600 font-bold" 
                        : "text-gray-500 hover:text-blue-600"
                    }`}
                  >
                    <FaThumbsUp size={12} />
                    <span>Like{c.likesCount ? ` (${c.likesCount})` : ""}</span>
                  </button>
                  {!isEditing && (
                    <>
                      <button
                        onClick={() => handleStartEdit(c)}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        <span>Update</span>
                      </button>
                      <button
                        onClick={() => handleDeleteComment(c._id)}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
                        disabled={deleteCommentMutation.isPending}
                      >
                        <FaTrash size={11} />
                        <span>Delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

