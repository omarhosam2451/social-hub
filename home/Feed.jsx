import { useEffect, useState } from "react";
import axios from "axios";
// the api work and connected but there is no posts
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

function Avatar({ src, name, small = false }) {
  const [err, setErr] = useState(false);
  const initial = name ? name[0].toUpperCase() : "?";
  const size = small ? "w-8 h-8 text-xs" : "w-11 h-11 text-base";

  if (!src || err) {
    return (
      <div
        className={`${size} rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-semibold flex-shrink-0`}
      >
        {initial}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      className={`${size} rounded-full object-cover border-2 border-gray-200 flex-shrink-0`}
      onError={() => setErr(true)}
    />
  );
}

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes?.length || 0);
  const [showComments, setShowComments] = useState(false);
  const [imgErr, setImgErr] = useState(false);

  function handleLike() {
    setLiked((p) => !p);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  const topComment = post.comments?.[0];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar src={post.user?.photo} name={post.user?.name} />
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">
              {post.user?.name || "Unknown"}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-xs text-gray-500">{timeAgo(post.createdAt)}</span>
              <span className="text-gray-300 text-xs">·</span>
              <span className="text-xs text-gray-500">🌐 Public</span>
            </div>
          </div>
        </div>
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors text-lg">
          ⋯
        </button>
      </div>

      {post.body && (
        <p className="px-4 pb-3 text-sm text-gray-800 leading-relaxed">{post.body}</p>
      )}

      {post.image && !imgErr && (
        <img
          src={post.image}
          alt="post"
          className="w-full max-h-96 object-cover"
          onError={() => setImgErr(true)}
        />
      )}

      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100">
        <div className="flex items-center gap-1.5 text-xs text-gray-500 cursor-pointer hover:underline">
          <span className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-green-500 inline-flex items-center justify-center text-white text-[9px]">
            👍
          </span>
          <span>{likeCount} likes</span>
        </div>
        <div className="flex gap-3 text-xs text-gray-500">
          {post.comments?.length > 0 && (
            <button
              className="hover:underline hover:text-blue-600 transition-colors"
              onClick={() => setShowComments((p) => !p)}
            >
              {post.comments.length} comments
            </button>
          )}
        </div>
      </div>

      <div className="flex border-b border-gray-100 px-2 py-1">
        {[
          {
            label: liked ? "Liked" : "Like",
            icon: "👍",
            onClick: handleLike,
            active: liked,
          },
          {
            label: "Comment",
            icon: "💬",
            onClick: () => setShowComments((p) => !p),
            active: false,
          },
          { label: "Share", icon: "↗", onClick: () => {}, active: false },
        ].map(({ label, icon, onClick, active }) => (
          <button
            key={label}
            onClick={onClick}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-medium transition-colors
              ${active ? "text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-blue-600"}`}
          >
            {icon} {label}
          </button>
        ))}
      </div>

      {!showComments && topComment && (
        <div className="px-4 pt-3 pb-1">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-2">
            Top comment
          </p>
          <div className="flex items-start gap-2 mb-2">
            <Avatar src={topComment.commentCreator?.photo} name={topComment.commentCreator?.name} small />
            <div className="bg-gray-100 rounded-2xl px-3 py-2 flex-1">
              <p className="text-xs font-semibold text-gray-900 mb-0.5">
                {topComment.commentCreator?.name}
              </p>
              <p className="text-xs text-gray-700 leading-snug">{topComment.content}</p>
            </div>
          </div>
          {post.comments.length > 1 && (
            <button
              className="text-xs font-medium text-gray-500 hover:text-blue-600 hover:underline pb-3 block transition-colors"
              onClick={() => setShowComments(true)}
            >
              View all {post.comments.length} comments
            </button>
          )}
        </div>
      )}

      {showComments && post.comments?.length > 0 && (
        <div className="px-4 pt-3 pb-3 flex flex-col gap-2">
          {post.comments.map((c) => (
            <div key={c._id} className="flex items-start gap-2">
              <Avatar src={c.commentCreator?.photo} name={c.commentCreator?.name} small />
              <div className="bg-gray-100 rounded-2xl px-3 py-2 flex-1">
                <p className="text-xs font-semibold text-gray-900 mb-0.5">
                  {c.commentCreator?.name}
                </p>
                <p className="text-xs text-gray-700 leading-snug">{c.content}</p>
              </div>
            </div>
          ))}
          <button
            className="text-xs font-medium text-gray-500 hover:text-blue-600 hover:underline transition-colors text-left"
            onClick={() => setShowComments(false)}
          >
            Hide comments
          </button>
        </div>
      )}
    </div>
  );
}

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  async function getPosts(pageNum = 1) {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `https://route-posts.routemisr.com/posts/feed?only=following&limit=10&page=${pageNum}`,
        { headers: { token } }
      );
      const data = response.data;
      const newPosts = data.posts || [];
      setPosts((prev) => (pageNum === 1 ? newPosts : [...prev, ...newPosts]));
      setHasMore(pageNum < (data.paginationInfo?.numberOfPages || 1));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  useEffect(() => {
    getPosts(1);
  }, []);

  function loadMore() {
    const next = page + 1;
    setPage(next);
    setLoadingMore(true);
    getPosts(next);
  }

  return (
    <div className="min-h-screen bg-gray-100 py-6 px-4">
      <div className="max-w-xl mx-auto flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-gray-900 pb-4 border-b-2 border-gray-200">
          📰 Your Feed
        </h1>

        {loading && (
          <div className="flex flex-col items-center justify-center py-16 gap-4 text-gray-400">
            <div className="w-9 h-9 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">Loading posts…</span>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-5 text-center text-red-700 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading &&
          posts.map((post) => <PostCard key={post._id} post={post} />)}

        {!loading && !error && posts.length === 0 && (
          <div className="text-center py-16 text-gray-400 text-sm">
            No posts found. Follow some users to see their posts here!
          </div>
        )}

        {!loading && hasMore && (
          <button
            className="w-full py-3.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-blue-600 hover:bg-gray-50 transition-colors disabled:text-gray-300 disabled:cursor-not-allowed"
            onClick={loadMore}
            disabled={loadingMore}
          >
            {loadingMore ? "Loading…" : "Load more posts"}
          </button>
        )}
      </div>
    </div>
  );
}