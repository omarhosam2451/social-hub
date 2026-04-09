import React, { useState } from "react";
import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import PostCard from "./PostCard";
import { Avatar } from "./PostCard";
import { FaUserFriends, FaRegBookmark, FaThList, FaInfoCircle, FaEnvelope, FaHistory } from "react-icons/fa";
import { MdOutlinePostAdd } from "react-icons/md";

const BASE_URL = "https://route-posts.routemisr.com";

export default function Profile() {
  const navigate = useNavigate();
  const { id: targetId } = useParams();
  const [activeTab, setActiveTab] = useState("posts");

  const isOwnProfile = !targetId;

  const { data: profileResponse, isLoading: isProfileLoading } = useQuery({
    queryKey: ["profileData", targetId || "me"],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      const url = isOwnProfile 
        ? `${BASE_URL}/users/profile-data` 
        : `${BASE_URL}/users/${targetId}/profile`;
      
      const res = await axios.get(url, { headers: { token } });
      return res.data;
    },
    staleTime: 1000 * 60 * 5,
  });

  const profileData = profileResponse?.user || profileResponse?.data?.user;
  const userId = profileData?._id;
  const userName = profileData?.name;

  const { data: userPosts = [], isLoading: isPostsLoading } = useQuery({
    queryKey: ["userPosts", userId, userName],
    queryFn: async () => {
      const token = localStorage.getItem("token");
      let foundPosts = [];

      try {
        const url = `${BASE_URL}/users/${userId}/posts`;
        const res1 = await axios.get(url, { headers: { token } });
        foundPosts = res1.data?.posts || res1.data?.data?.posts || [];
      } catch (e) {}

      if (foundPosts.length === 0 && isOwnProfile) {
        try {
          const res2 = await axios.get(`${BASE_URL}/posts?limit=100`, { headers: { token } });
          const allPosts = res2.data?.posts || res2.data?.data?.posts || [];
          foundPosts = allPosts.filter(p => 
            p.user?._id === userId || 
            (userName && p.user?.name === userName)
          );
        } catch (e) {}
      }

      return foundPosts;
    },
    enabled: !!userId,
    staleTime: 1000 * 60 * 2,
  });

  if (isProfileLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-gray-400">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
        <span className="font-medium animate-pulse">Connecting...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-12">
      <div className="h-44 bg-[#0f172a] w-full" />

      <div className="max-w-6xl mx-auto px-4">
        
        <div className="bg-white rounded-[32px] shadow-sm -mt-20 relative z-10 p-8 border border-gray-100 flex flex-col md:flex-row items-center md:items-end gap-6 mb-6 font-sans">
          <div className="relative -mt-24 md:-mt-32">
            <div className="p-2 bg-white rounded-full shadow-xl">
              <Avatar src={profileData?.photo} name={profileData?.name} className="w-36 h-36 md:w-44 md:h-44 rounded-full border-4 border-white shadow-inner" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left mb-2">
            <div className="flex flex-col md:flex-row items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">{profileData?.name || "User"}</h1>
              <span className="text-xl text-gray-400 font-medium">@{profileData?.name?.toLowerCase().replace(/\s+/g, '') || "handle"}</span>
            </div>
            <div className="inline-flex mt-3 items-center gap-2 px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-bold border border-blue-100">
              <FaUserFriends size={14} />
              Route Posts member
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Followers", value: profileData?.followersCount || "0" },
              { label: "Following", value: profileData?.followingCount || "0" },
              { label: "Bookmarks", value: profileData?.bookmarksCount || "0" }
            ].map((s) => (
              <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm text-center min-w-[110px]">
                <p className="text-[10px] uppercase tracking-tighter text-gray-400 font-bold mb-1">{s.label}</p>
                <p className="text-2xl font-black text-gray-900">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8">
              <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">About</h3>
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><FaEnvelope /></div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Email</p>
                    <p className="text-sm font-semibold text-gray-700">{profileData?.email || "No email"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400"><FaHistory /></div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">Status</p>
                    <p className="text-sm font-semibold text-gray-700">Active on Route Posts</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 min-h-[400px]">
              <div className="flex p-2 bg-gray-50/50">
                <button onClick={() => setActiveTab("posts")} className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === "posts" ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}><MdOutlinePostAdd size={20} /> {isOwnProfile ? "My Posts" : "Posts"}</button>
                <button onClick={() => setActiveTab("saved")} className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-bold transition-all ${activeTab === "saved" ? "bg-white text-blue-600 shadow-sm" : "text-gray-400 hover:text-gray-600"}`}><FaRegBookmark size={18} /> Saved</button>
              </div>
              <div className="p-6">
                {activeTab === "posts" ? (
                  <div className="flex flex-col gap-4">
                    {isPostsLoading ? (
                      <div className="py-20 text-center text-gray-400 italic">Searching...</div>
                    ) : userPosts.length === 0 ? (
                      <div className="py-20 text-center">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4"><FaThList className="text-blue-200 text-3xl" /></div>
                        <p className="text-gray-400 font-medium italic">You have not posted yet.</p>
                      </div>
                    ) : (
                      userPosts.map((post) => <PostCard key={post._id} post={post} queryKeyToInvalidate={["userPosts", userId, "posts"]} />)
                    )}
                  </div>
                ) : (
                  <div className="py-20 text-center"><p className="text-gray-400 font-medium italic">No saved content found.</p></div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
              <p className="text-[11px] text-blue-600 font-black uppercase tracking-[0.2em] mb-3">{isOwnProfile ? "My Posts" : "Posts Collected"}</p>
              <p className="text-5xl font-black text-gray-900">{userPosts.length}</p>
            </div>
            <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 hover:shadow-md transition-shadow">
              <p className="text-[11px] text-indigo-600 font-black uppercase tracking-[0.2em] mb-3">Saved Posts</p>
              <p className="text-5xl font-black text-gray-900">{profileData?.bookmarks?.length || 0}</p>
            </div>
            <div className="bg-blue-600 rounded-[32px] p-8 text-white shadow-lg shadow-blue-200">
              <h4 className="font-black text-xl mb-2">Social Hub</h4>
              <p className="text-blue-100 text-xs font-semibold leading-relaxed mb-6">Your personal space to share and discover.</p>
              <button onClick={() => { navigator.clipboard.writeText(window.location.href); alert("Profile link copied!"); }} className="w-full py-3 bg-white/20 rounded-2xl font-bold hover:bg-white/30 transition-all text-sm border border-white/20">Copy Link</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
