import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-indigo-50 to-pink-50 py-10 px-4">
      {/* Main Container */}
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-6 md:p-10">
        {/* App Heading */}
        <h1 className="text-4xl font-extrabold text-center text-indigo-600 mb-8">
          📰 My Stylish Blog
        </h1>

        {/* Post Form */}
        <PostForm onPostCreated={() => window.location.reload()} />

        {/* Post List */}
        <PostList />
      </div>
    </div>
  );
}

export default App;
