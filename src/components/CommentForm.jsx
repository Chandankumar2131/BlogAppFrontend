import { useState } from "react";
import API from "../api";

const CommentForm = ({ postId, refreshPosts }) => {
  const [body, setBody] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!body.trim()) return;

    try {
      await API.post("/create/comment", { post: postId, user: "Guest", body });
      setBody("");
      refreshPosts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex items-center space-x-2">
      <input
        type="text"
        placeholder="Add a comment..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="flex-1 border border-gray-300 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
      />
      <button
        type="submit"
        className="bg-indigo-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:bg-indigo-600 transition"
      >
        Comment
      </button>
    </form>
  );
};

export default CommentForm;
