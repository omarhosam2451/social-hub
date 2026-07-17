import { useState, useRef } from "react";
import axios from "axios";
import { FaImage, FaTimes } from "react-icons/fa";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PostCard from "./PostCard";
<<<<<<< HEAD
=======
import toast from "react-hot-toast";
>>>>>>> 9790494 (improvments commit)
// comment: The base URL for the API endpoint
const BASE_URL = "https://route-posts.routemisr.com";

export default function Feed() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef(null);
  const [newPostBody, setNewPostBody] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const fetchPosts = async () => {
    const token = localStorage.getItem("token");
    const response = await axios.get(`${BASE_URL}/posts?limit=50`, { headers: { token } });
    return response.data.data?.posts || response.data.posts || [];
  };

  const { data: posts = [], isLoading, isError, error } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 5, 
  });

  const createPostMutation = useMutation({
    mutationFn: async (formData) => {
      const token = localStorage.getItem("token");
      return axios.post(`${BASE_URL}/posts`, formData, { 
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
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setNewPostBody("");
      setSelectedImage(null);
      setImagePreview(null);
<<<<<<< HEAD
=======
      toast.success("Post created successfully!");
    },
    onError: (err) => {
      console.error("Create post error:", err?.response?.status, err?.response?.data || err.message);
      toast.error(err?.response?.data?.message || "Failed to create post. Please try again.");
>>>>>>> 9790494 (improvments commit)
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

  async function handleCreatePost(e) {
    e.preventDefault();
    if (!newPostBody.trim() && !selectedImage) return;

    const formData = new FormData();
<<<<<<< HEAD
    formData.append("body", newPostBody);
=======
    // API requires body to be non-empty, send a space if only posting an image
    formData.append("body", newPostBody.trim() || " ");
>>>>>>> 9790494 (improvments commit)
    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    createPostMutation.mutate(formData);
  }

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4">
      <div className="max-w-xl mx-auto flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-900 pb-4 border-b-2 border-gray-200">
          Home feed
        </h1>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <form onSubmit={handleCreatePost}>
            <textarea
              value={newPostBody}
              onChange={(e) => setNewPostBody(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              rows={3}
              disabled={createPostMutation.isPending}
            />
            
            {imagePreview && (
              <div className="relative mt-3 rounded-xl overflow-hidden group">
                <img src={imagePreview} alt="Preview" className="w-full max-h-60 object-cover" />
                <button
                  type="button"
                  onClick={() => { setSelectedImage(null); setImagePreview(null); }}
                  className="absolute top-2 right-2 bg-black/50 text-white p-1.5 rounded-full hover:bg-black/70 transition-colors cursor-pointer"
                >
                  <FaTimes size={14} />
                </button>
              </div>
            )}

            <div className="flex justify-between items-center mt-3">
              <div>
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
                  className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors text-sm font-medium p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                  disabled={createPostMutation.isPending}
                >
                  <FaImage size={18} />
                  <span>Photo</span>
                </button>
              </div>
              <button
                type="submit"
                disabled={createPostMutation.isPending || (!newPostBody.trim() && !selectedImage)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {createPostMutation.isPending ? "Posting..." : "Post"}
              </button>
            </div>
          </form>
        </div>

        {(isLoading && !posts.length) && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-gray-400">
            <div className="w-9 h-9 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">Loading posts...</span>
          </div>
        )}

        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
          />
        ))}

        {!isLoading && !isError && posts.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No posts found. Follow some users to see their posts here!
          </div>
        )}
      </div>
    </div>
  );
}