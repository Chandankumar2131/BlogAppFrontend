import API from "../api";
import CommentForm from "./CommentForm";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { useState } from "react";

const PostCard = ({ post, refreshPosts }) => {
  const [liked, setLiked] = useState(false);

  const handleLike = async () => {
    try {
      const res = await API.post("/create/like", { post: post._id, user: "Guest" });
      setLiked(true);
      refreshPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUnlike = async (likeId) => {
    try {
      await API.post("/remove/like", { postId: post._id, likeId });
      setLiked(false);
      refreshPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 mb-6 border border-gray-200 hover:scale-[1.02] transition-all duration-300">
      <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
      <p className="text-gray-700 mb-4">{post.body}</p>

      {/* Likes */}
      <div className="flex items-center mb-4 space-x-4">
        <button
          onClick={liked ? () => handleUnlike(post.likes[0]?._id) : handleLike}
          className="flex items-center space-x-1 focus:outline-none"
        >
          {liked || post.likes.length > 0 ? (
            <HeartSolid className="h-6 w-6 text-red-500 transition-transform hover:scale-110" />
          ) : (
            <HeartOutline className="h-6 w-6 text-gray-400 transition-transform hover:scale-110" />
          )}
          <span className="text-gray-700 font-medium">{post.likes.length}</span>
        </button>
      </div>

      {/* Comments */}
      <div className="mb-4">
        <h4 className="font-bold mb-2">Comments:</h4>
        {post.comments.map((c) => (
          <p key={c._id} className="ml-2 mb-1">
            🗨️ <span className="font-semibold">{c.user}:</span> {c.body}
          </p>
        ))}
      </div>

      <CommentForm postId={post._id} refreshPosts={refreshPosts} />
    </div>
  );
};

export default PostCard;
