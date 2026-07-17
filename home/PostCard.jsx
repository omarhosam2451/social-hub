import { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
<<<<<<< HEAD
import { FaImage, FaTimes } from "react-icons/fa";
=======
import { FaImage, FaTimes, FaShare } from "react-icons/fa";
import toast from "react-hot-toast";
>>>>>>> 9790494 (improvments commit)
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthContext } from "../src/components/context/AuthContext";

const BASE_URL = "https://route-posts.routemisr.com";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Avatar({ src, name, small = false }) {
  const [err, setErr] = useState(false);
  const initial = name ? name[0].toUpperCase() : "?";
  const size = small ? "w-8 h-8 text-xs" : "w-11 h-11 text-base";

  if (!src || err) {
    return (
      <div
        className={`${size} rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold shrink-0`}
      >
        {initial}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      className={`${size} rounded-full object-cover border-2 border-gray-200 shrink-0`}
      onError={() => setErr(true)}
    />
  );
}

export default function PostCard({ post, queryKeyToInvalidate = ["posts"] }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const editImageInputRef = useRef(null);
  const [imgErr, setImgErr] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editBody, setEditBody] = useState(post.body || "");
  const [editImage, setEditImage] = useState(null);
  const [editImagePreview, setEditImagePreview] = useState(post.image || null);
  const [saving, setSaving] = useState(false);
  
  const [showLikersModal, setShowLikersModal] = useState(false);
  const [likers, setLikers] = useState([]);
  const [loadingLikers, setLoadingLikers] = useState(false);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likesCount || post.likes?.length || 0);
<<<<<<< HEAD
=======
  const [sharing, setSharing] = useState(false);
  const [shareCount, setShareCount] = useState(post.sharesCount || post.shares?.length || 0);
>>>>>>> 9790494 (improvments commit)

  const deleteMutation = useMutation({
    mutationFn: async (postId) => {
      const token = localStorage.getItem("token");
      return axios.delete(`${BASE_URL}/posts/${postId}`, { headers: { token } });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeyToInvalidate });
    },
    onError: (err) => {
      console.error("Delete post error", err);
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ postId, formData }) => {
      const token = localStorage.getItem("token");
      return axios.put(`${BASE_URL}/posts/${postId}`, formData, { 
<<<<<<< HEAD
        headers: { 
          token,
          "Content-Type": "multipart/form-data"
        } 
=======
        headers: { token } 
>>>>>>> 9790494 (improvments commit)
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeyToInvalidate });
      setEditing(false);
    },
    onError: (err) => {
      console.error("Update post error", err);
    },
  });

  const likeMutation = useMutation({
    mutationFn: async ({ postId, isLiked }) => {
      const token = localStorage.getItem("token");
      if (!isLiked) {
        return axios.put(`${BASE_URL}/posts/${postId}/like`, {}, { headers: { token } });
      } else {
        return axios.delete(`${BASE_URL}/posts/${postId}/like`, { headers: { token } });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeyToInvalidate });
    },
  });

  function handleEditImageChange(e) {
    const file = e.target.files[0];
    if (file) {
      setEditImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }

  async function handleLike() {
    const prevLiked = liked;
    const prevCount = likeCount;
    setLiked(!prevLiked);
    setLikeCount(prevLiked ? prevCount - 1 : prevCount + 1);
    
    likeMutation.mutate({ postId: post._id, isLiked: prevLiked }, {
      onError: () => {
        setLiked(prevLiked);
        setLikeCount(prevCount);
      }
    });
  }

  async function handleDelete() {
    deleteMutation.mutate(post._id);
    setMenuOpen(false);
  }

<<<<<<< HEAD
=======
  async function handleShare() {
    if (sharing) return;
    setSharing(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${BASE_URL}/posts/${post._id}/share`, {}, { headers: { token } });
      setShareCount((prev) => prev + 1);
      toast.success("Post shared successfully!");
      queryClient.invalidateQueries({ queryKey: queryKeyToInvalidate });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to share post";
      toast.error(msg);
    } finally {
      setSharing(false);
    }
  }

>>>>>>> 9790494 (improvments commit)
  async function handleSaveEdit(e) {
    e.preventDefault();
    if (!editBody.trim() && !editImage) return;
    
    const formData = new FormData();
    formData.append("body", editBody);
    if (editImage) {
      formData.append("image", editImage);
    }

    setSaving(true);
    updateMutation.mutate({ postId: post._id, formData });
    setMenuOpen(false);
  }

  const fetchLikers = async () => {
    setLoadingLikers(true);
    setShowLikersModal(true);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(`${BASE_URL}/posts/${post._id}/likes?page=1`, {
        headers: { token }
      });
      setLikers(response.data?.data || []);
    } catch (err) {
      console.error("Failed to fetch likers", err);
    } finally {
      setLoadingLikers(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 mb-4">
      {showLikersModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-100 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            <div className="px-4 py-3 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-900">Likes</h3>
              <button 
                onClick={() => setShowLikersModal(false)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <FaTimes />
              </button>
            </div>
            <div className="max-h-[300px] overflow-y-auto p-2">
              {loadingLikers ? (
                <div className="py-8 text-center text-gray-400 text-sm">Loading...</div>
              ) : likers.length === 0 ? (
                <div className="py-8 text-center text-gray-400 text-sm">No likes yet</div>
              ) : (
                likers.map((u) => (
                  <div key={u._id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-xl transition-colors">
                    <Avatar src={u.photo} name={u.name} small />
                    <span className="text-sm font-medium text-gray-900">{u.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="cursor-pointer" onClick={() => navigate(`/home/profile/${post.user?._id || post.user}`)}>
            <Avatar src={post.user?.photo} name={post.user?.name} />
          </div>
          <div className="cursor-pointer" onClick={() => navigate(`/home/profile/${post.user?._id || post.user}`)}>
            <p className="text-sm font-semibold text-gray-900 leading-tight hover:underline">
              {post.user?.name || "Unknown"}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-gray-500">{formatDate(post.createdAt)}</span>
              <span className="text-gray-300 text-xs">·</span>
              <span className="text-xs text-gray-500">Public</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-lg cursor-pointer"
          >
            ...
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-9 bg-white border border-gray-200 rounded-xl shadow-lg z-10 w-36 overflow-hidden">
              <button
                onClick={() => { setEditing(true); setMenuOpen(false); }}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                disabled={updateMutation.isPending}
              >
                Edit Post
              </button>
              <button
                onClick={handleDelete}
                className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? "Deleting..." : "Delete Post"}
              </button>
            </div>
          )}
        </div>
      </div>

      {editing ? (
        <form onSubmit={handleSaveEdit} className="px-4 pb-4">
          <textarea
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
            rows={3}
            disabled={saving}
          />

          {editImagePreview && (
            <div className="relative mt-3 rounded-xl overflow-hidden group">
              <img src={editImagePreview} alt="Preview" className="w-full max-h-60 object-cover" />
              <button
                type="button"
                onClick={() => { setEditImage(null); setEditImagePreview(null); }}
                className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-full hover:bg-black/70 transition-colors cursor-pointer"
              >
                <FaTimes size={14} />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center mt-3">
            <button
              type="button"
              onClick={() => editImageInputRef.current.click()}
              className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors text-sm font-medium p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
              disabled={saving}
            >
              <FaImage size={18} />
              <span>Change Photo</span>
            </button>
            <input
              type="file"
              accept="image/*"
              onChange={handleEditImageChange}
              ref={editImageInputRef}
              className="hidden"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setEditing(false); setEditBody(post.body || ""); setEditImagePreview(post.image || null); }}
                className="px-4 py-2 text-sm font-semibold text-gray-500 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
                disabled={saving}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition-colors cursor-pointer"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <>
          {post.body && (
            <p className="px-4 pb-3 text-[14px] text-gray-800 leading-relaxed whitespace-pre-wrap">
              {post.body}
            </p>
          )}

          {post.image && !imgErr && (
            <div className="relative border-y border-gray-100 bg-gray-50">
              <img
                src={post.image}
                alt="Post"
                className="w-full object-cover max-h-[500px]"
                onError={() => setImgErr(true)}
              />
            </div>
          )}
        </>
      )}

      <div className="px-4 pt-2">
        <div className="flex items-center justify-between pb-2 border-b border-gray-100">
          <div 
            className="flex items-center gap-1 text-[13px] text-gray-500 cursor-pointer hover:underline"
            onClick={fetchLikers}
          >
            <span className="flex items-center justify-center w-4 h-4 rounded-full bg-blue-500 text-[10px] text-white">👍</span>
            <span>{likeCount}</span>
          </div>
<<<<<<< HEAD
          <div className="text-[13px] text-gray-500">
            <span>{post.commentsCount || 0} comments</span>
=======
          <div className="flex items-center gap-3 text-[13px] text-gray-500">
            <span>{post.commentsCount || 0} comments</span>
            {shareCount > 0 && <span>{shareCount} shares</span>}
>>>>>>> 9790494 (improvments commit)
          </div>
        </div>

        <div className="flex border-b border-gray-100 px-2 py-1">
          {[
            {
              label: liked ? "Liked" : "Like",
              onClick: handleLike,
              active: liked,
            },
            {
              label: "Comment",
              onClick: () => navigate(`/home/post/${post._id}/comments`),
              active: false,
            },
<<<<<<< HEAD
            { label: "Share", onClick: () => {}, active: false },
          ].map(({ label, onClick, active }) => (
=======
            { label: sharing ? "Sharing..." : "Share", onClick: handleShare, active: false, icon: <FaShare className="text-xs" /> },
          ].map(({ label, onClick, active, icon }) => (
>>>>>>> 9790494 (improvments commit)
            <button
              key={label}
              onClick={onClick}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer
                ${active ? "text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"}`}
            >
<<<<<<< HEAD
              {label}
=======
              {icon} {label}
>>>>>>> 9790494 (improvments commit)
            </button>
          ))}
        </div>
      </div>

      {post.topComment && (
        <div className="px-4 py-3 bg-gray-50/50">
          <div className="flex items-start gap-2">
            <Avatar src={post.topComment.commentCreator?.photo} name={post.topComment.commentCreator?.name} small />
            <div className="flex-1 bg-gray-100 rounded-xl px-3 py-2">
              <p className="text-[12px] font-bold text-gray-900 leading-tight">
                {post.topComment.commentCreator?.name || "User"}
              </p>
              <p className="text-[12px] text-gray-700 mt-0.5 line-clamp-2">
                {post.topComment.content}
              </p>
            </div>
          </div>
          {post.commentsCount > 1 && (
            <button 
              onClick={() => navigate(`/home/post/${post._id}/comments`)}
              className="text-[11px] text-gray-500 font-medium mt-1.5 hover:underline cursor-pointer"
            >
              View all {post.commentsCount} comments
            </button>
          )}
        </div>
      )}
    </div>
  );
}
