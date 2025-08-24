import { useState } from "react";
import API from "../api";

const PostForm = ({ onPostCreated }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/create/post", { title, body });
      onPostCreated(res.data.post);
      setTitle("");
      setBody("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-xl rounded-2xl p-6 mb-6 border border-gray-200 max-w-2xl mx-auto hover:scale-[1.02] transition-all duration-300"
    >
      <h2 className="text-2xl font-bold text-indigo-600 mb-4 text-center">
        📝 Create a New Post
      </h2>

      <input
        className="border border-gray-300 p-3 w-full mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="border border-gray-300 p-3 w-full mb-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition resize-none"
        placeholder="Post Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        required
        rows={5}
      />

      <button
        type="submit"
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:from-purple-500 hover:to-indigo-500 transition-all w-full"
      >
        Publish
      </button>
    </form>
  );
};

export default PostForm;
