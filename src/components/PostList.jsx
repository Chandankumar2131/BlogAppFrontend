import { useEffect, useState } from "react";
import API from "../api";
import PostCard from "./PostCard";

const PostList = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/get/posts");
      setPosts(res.data.post);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-indigo-50 to-pink-50 py-10 px-4 md:px-20">
      {/* Page Heading */}
      <h2 className="text-4xl font-extrabold text-center text-indigo-600 mb-10">
        📰 Latest Posts
      </h2>

      {/* Posts Grid */}
      <div className="flex flex-col gap-6">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No posts available 😔
          </p>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} refreshPosts={fetchPosts} />
          ))
        )}
      </div>
    </div>
  );
};

export default PostList;
