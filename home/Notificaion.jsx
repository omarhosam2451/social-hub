<<<<<<< HEAD
import React from 'react'

export default function Notification() {
  return (
<>
    <div>Notification</div>

</>
  )
}
=======
import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaHeart, FaComment, FaBell, FaCheckDouble, FaRedo } from "react-icons/fa";
import { AuthContext } from "../src/components/context/AuthContext";

const BASE_URL = "https://route-posts.routemisr.com";

function timeAgo(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffSec < 60) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function Avatar({ src, name }) {
  const [err, setErr] = useState(false);
  const initial = name ? name[0].toUpperCase() : "?";

  if (!src || err) {
    return (
      <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm shrink-0">
        {initial}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 shrink-0"
      onError={() => setErr(true)}
    />
  );
}

// Extract notifications array from any API response shape
function extractNotifications(responseData) {
  const d = responseData;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data?.notifications)) return d.data.notifications;
  if (Array.isArray(d?.notifications)) return d.notifications;
  if (Array.isArray(d?.data)) return d.data;
  if (d?.data && typeof d.data === "object") {
    const keys = Object.keys(d.data);
    for (const key of keys) {
      if (Array.isArray(d.data[key])) {
        return d.data[key];
      }
    }
  }
  return [];
}

// Extract unread count from any API response shape
function extractUnreadCount(responseData) {
  const d = responseData;
  const candidates = [
    d?.data?.unreadCount,
    d?.data?.count,
    d?.unreadCount,
    d?.count,
    d?.data,
  ];
  for (const val of candidates) {
    if (typeof val === "number") return val;
  }
  return 0;
}

export default function Notification() {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [markingAll, setMarkingAll] = useState(false);
  const [error, setError] = useState(null);

  const authToken = token || localStorage.getItem("token");

  useEffect(() => {
    if (authToken) {
      fetchNotifications(1);
      fetchUnreadCount();

      // Poll every 5 seconds for new notifications in the background
      const interval = setInterval(() => {
        fetchNotifications(1, false, true);
        fetchUnreadCount();
      }, 5000);

      return () => clearInterval(interval);
    } else {
      setLoading(false);
      setError("You must be logged in to view notifications.");
    }
  }, [authToken]);

  async function fetchNotifications(pageNum, append = false, silent = false) {
    if (!silent) {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);
    }

    try {
      const response = await axios.get(
        `${BASE_URL}/notifications?unread=false&page=${pageNum}&limit=10`,
        { headers: { token: authToken } }
      );

      const data = extractNotifications(response.data);

      if (append) {
        setNotifications((prev) => [...prev, ...data]);
      } else {
        setNotifications(data);
      }

      setHasMore(data.length >= 10);
      setPage(pageNum);
    } catch (err) {
      const errMsg = err?.response?.data?.message || err.message || "Unknown error";
      const status = err?.response?.status;
      console.error("Failed to fetch notifications:", status, err?.response?.data || err.message);
      if (!append && !silent) {
        setError(`Failed to load notifications${status ? ` (${status})` : ""}: ${errMsg}`);
      }
    } finally {
      if (!silent) {
        setLoading(false);
        setLoadingMore(false);
      }
    }
  }

  async function fetchUnreadCount() {
    try {
      const response = await axios.get(`${BASE_URL}/notifications/unread-count`, {
        headers: { token: authToken },
      });
      setUnreadCount(extractUnreadCount(response.data));
    } catch (err) {
      console.error("Failed to fetch unread count:", err?.response?.status, err?.response?.data || err.message);
    }
  }

  async function markAsRead(notificationId) {
    try {
      await axios.patch(
        `${BASE_URL}/notifications/${notificationId}/read`,
        {},
        { headers: { token: authToken } }
      );
      setNotifications((prev) =>
        prev.map((n) =>
          n._id === notificationId ? { ...n, isRead: true } : n
        )
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark notification as read:", err?.response?.data || err.message);
    }
  }

  async function markAllAsRead() {
    setMarkingAll(true);
    try {
      await axios.patch(
        `${BASE_URL}/notifications/read-all`,
        {},
        { headers: { token: authToken } }
      );
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read:", err?.response?.data || err.message);
    } finally {
      setMarkingAll(false);
    }
  }

  function handleNotificationClick(notif) {
    if (!notif.isRead) {
      markAsRead(notif._id);
    }
    // Navigate to the post
    const postId = notif.entityId || notif.post?._id || notif.post || notif.postId;
    if (postId) {
      navigate(`/home/post/${postId}/comments`);
    }
  }

  function getNotificationType(notif) {
    const type = (notif.type || "").toLowerCase();
    if (type.includes("like")) return "like";
    if (type.includes("comment")) return "comment";
    // Fallback: check message text
    const msg = (notif.message || notif.content || notif.body || notif.text || "").toLowerCase();
    if (msg.includes("like")) return "like";
    if (msg.includes("comment")) return "comment";
    return "other";
  }

  function getNotificationMessage(notif) {
    // Use API-provided message if available
    if (typeof notif.message === "string" && notif.message) return notif.message;
    if (typeof notif.content === "string" && notif.content) return notif.content;
    if (typeof notif.body === "string" && notif.body) return notif.body;
    if (typeof notif.text === "string" && notif.text) return notif.text;

    // Build message from type + actor
    const type = getNotificationType(notif);
    const actor = getNotificationSender(notif);
    const actorName = actor?.name || "Someone";
    if (type === "like") return `${actorName} liked your post`;
    if (type === "comment") return `${actorName} commented on your post`;
    return `${actorName} interacted with your post`;
  }

  function getNotificationSender(notif) {
    return notif.actor || notif.sender || notif.user || notif.from || {};
  }

  function getNotificationPostImage(notif) {
    if (notif.entity?.image) return notif.entity.image;
    if (notif.post?.image) return notif.post.image;
    if (notif.postImage) return notif.postImage;
    return null;
  }

  function handleRefresh() {
    fetchNotifications(1);
    fetchUnreadCount();
  }

  const filteredNotifications =
    activeTab === "all"
      ? notifications
      : activeTab === "unread"
      ? notifications.filter((n) => !n.isRead)
      : notifications.filter((n) => getNotificationType(n) === activeTab);

  const likeCount = notifications.filter((n) => getNotificationType(n) === "like").length;
  const commentCount = notifications.filter((n) => getNotificationType(n) === "comment").length;

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white">
              <FaBell className="text-lg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
              <p className="text-sm text-gray-500">
                {unreadCount > 0
                  ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
                  : "You're all caught up!"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-blue-600 bg-gray-50 hover:bg-blue-50 px-3 py-2 rounded-xl transition-all cursor-pointer"
              title="Refresh notifications"
            >
              <FaRedo className="text-xs" />
            </button>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                disabled={markingAll}
                className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-2 rounded-xl transition-all cursor-pointer disabled:opacity-50"
              >
                <FaCheckDouble className="text-xs" />
                {markingAll ? "Marking..." : "Mark all read"}
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-1.5 flex gap-1 mb-4">
          {[
            { key: "all", label: "All", count: notifications.length },
            { key: "unread", label: "Unread", count: unreadCount },
            { key: "like", label: "Likes", count: likeCount, icon: <FaHeart className="text-xs" /> },
            { key: "comment", label: "Comments", count: commentCount, icon: <FaComment className="text-xs" /> },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.key
                  ? "bg-blue-500 text-white shadow-md"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              {tab.icon}
              {tab.label}
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full ${
                  activeTab === tab.key
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-gray-400">
            <div className="w-9 h-9 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">Loading notifications...</span>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-white rounded-2xl shadow-sm border border-red-200 p-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-4">
              <FaBell className="text-2xl text-red-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Something went wrong</h3>
            <p className="text-sm text-red-500 mb-4">{error}</p>
            <button
              onClick={handleRefresh}
              className="bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredNotifications.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <FaBell className="text-2xl text-gray-300" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">No notifications yet</h3>
            <p className="text-sm text-gray-400">
              {activeTab === "like"
                ? "No likes on your posts yet."
                : activeTab === "comment"
                ? "No comments on your posts yet."
                : activeTab === "unread"
                ? "You've read all your notifications!"
                : "When someone likes or comments on your posts, you'll see it here."}
            </p>
          </div>
        )}

        {/* Notification List */}
        {!loading && filteredNotifications.length > 0 && (
          <div className="flex flex-col gap-2">
            {filteredNotifications.map((notif, index) => {
              const type = getNotificationType(notif);
              const sender = getNotificationSender(notif);
              const message = getNotificationMessage(notif);
              const postImage = getNotificationPostImage(notif);

              return (
                <div
                  key={notif._id || index}
                  onClick={() => handleNotificationClick(notif)}
                  className={`bg-white rounded-2xl shadow-sm border p-4 hover:shadow-md transition-all cursor-pointer group ${
                    notif.isRead
                      ? "border-gray-100"
                      : "border-blue-200 bg-blue-50/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar with icon badge */}
                    <div className="relative shrink-0">
                      <Avatar src={sender?.photo} name={sender?.name} />
                      <div
                        className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] shadow-sm border-2 border-white ${
                          type === "like" ? "bg-red-500" : type === "comment" ? "bg-blue-500" : "bg-gray-400"
                        }`}
                      >
                        {type === "like" ? <FaHeart /> : <FaComment />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 leading-snug">
                        {message}
                      </p>

                      {/* Time & read status */}
                      <div className="flex items-center gap-2 mt-1.5">
                        <p className="text-xs text-gray-400">
                          {timeAgo(notif.createdAt)}
                        </p>
                        {!notif.isRead && (
                          <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        )}
                      </div>
                    </div>

                    {/* Post image thumbnail */}
                    {postImage && (
                      <img
                        src={postImage}
                        alt="Post"
                        className="w-12 h-12 rounded-lg object-cover border border-gray-200 shrink-0"
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {/* Load More Button */}
            {hasMore && (
              <button
                onClick={() => fetchNotifications(page + 1, true)}
                disabled={loadingMore}
                className="w-full py-3 text-sm font-semibold text-blue-600 bg-white border border-gray-100 rounded-2xl shadow-sm hover:bg-blue-50 transition-all cursor-pointer disabled:opacity-50"
              >
                {loadingMore ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
                    Loading...
                  </div>
                ) : (
                  "Load More"
                )}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
>>>>>>> 9790494 (improvments commit)
