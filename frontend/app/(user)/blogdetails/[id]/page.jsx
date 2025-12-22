"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { motion } from "framer-motion";

export default function Page() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);
  const [authorName, setAuthorName] = useState("");

  // Fetch blog data
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`https://blog-backend-m61b.onrender.com/api/auth/blog/${id}`);
        setBlog(res.data);
        setComments(res.data.comment || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load blog details.");
      }
    };

    if (id) fetchBlog();
  }, [id]);

  // Fetch author's name once blog is loaded
  useEffect(() => {
    const fetchAuthor = async () => {
      if (blog?.userId) {
        try {
          const res = await axios.get(`https://blog-backend-m61b.onrender.com/api/auth/getUserName/${blog.userId}`);
          setAuthorName(res.data.username);
        } catch (err) {
          console.error("Failed to fetch author name", err);
        }
      }
    };

    fetchAuthor();
  }, [blog?.userId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username.trim() || !text.trim()) {
      return alert("Please fill in both fields");
    }

    try {
      await axios.post(`https://blog-backend-m61b.onrender.com/api/auth/blog/${id}/comment`, {
        username,
        text,
      });

      setComments((prev) => [...prev, { username, text }]);
      setText("");
    } catch (err) {
      console.error("Failed to post comment", err);
      alert("Failed to post comment");
    }
  };

  if (error) return <p className="text-red-500 text-center">{error}</p>;
  if (!blog) return <p className="text-white text-center">Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#0f2027] via-[#203a43] to-[#2c5364] text-white py-10 font-sans relative">
      <div className="w-full flex flex-col lg:grid lg:grid-cols-[280px_2fr_500px] gap-6 px-4 sm:px-6 relative">
        {/* Left Sidebar */}
        <aside className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-10 bg-[#161b22] rounded-xl p-6 shadow-lg border border-[#30363d] space-y-6"
          >
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-3xl font-bold text-cyan-400 break-words"
            >
              {blog.title}
            </motion.h1>
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm uppercase tracking-widest text-[#8b949e]"
            >
              {blog.category}
            </motion.h3>

            {/* Blog Image */}
            {blog.image && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <img
                  src={`https://blog-backend-m61b.onrender.com${blog.image}`}
                  alt="Blog"
                  className="rounded-lg border border-gray-700 object-cover max-h-[250px] w-full"
                />
              </motion.div>
            )}

            {/* Author Name */}
            {authorName && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-sm text-gray-400 mt-2"
              >
                Written by <span className="text-white font-medium">{authorName}</span>
              </motion.p>
            )}
          </motion.div>
        </aside>

        {/* Blog Content */}
        <main className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-[#161b22] p-8 rounded-xl border border-[#30363d] shadow-md"
          >
            <h2 className="text-2xl font-semibold text-[#c9d1d9] mb-4">Blog Content</h2>
            <p className="text-[#d0d7de] leading-relaxed whitespace-pre-line">
              {blog.description}
            </p>
          </motion.div>

          {/* Comments for mobile */}
          <section className="block lg:hidden">
            <CommentSection
              comments={comments}
              username={username}
              text={text}
              setUsername={setUsername}
              setText={setText}
              handleSubmit={handleSubmit}
            />
          </section>
        </main>

        {/* Comments for desktop */}
        <aside className="hidden lg:block">
          <div className="sticky top-10">
            <CommentSection
              comments={comments}
              username={username}
              text={text}
              setUsername={setUsername}
              setText={setText}
              handleSubmit={handleSubmit}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function CommentSection({ comments, username, text, setUsername, setText, handleSubmit }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-[#161b22] p-6 rounded-xl border border-[#30363d] shadow-md max-h-[90vh] overflow-y-auto"
    >
      <h2 className="text-2xl font-semibold text-[#7efff5] mb-6">Leave a Comment</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mb-6">
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Your name"
          className="w-full px-4 py-2 rounded-md bg-[#0d1117] text-white border border-gray-600 placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 outline-none"
        />
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your comment..."
          className="w-full px-4 py-2 rounded-md bg-[#0d1117] text-white border border-gray-600 placeholder-gray-400 focus:ring-2 focus:ring-green-400 outline-none"
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-cyan-400 to-green-400 hover:from-green-500 hover:to-cyan-500 transition-all text-black font-bold py-2.5 rounded-lg shadow-md"
        >
          Post Comment
        </motion.button>
      </form>

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500">No comments yet.</p>
        ) : (
          comments.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0d1117] border border-gray-700 rounded-md p-4"
            >
              <p className="font-semibold text-white">{c.username}</p>
              <p className="text-gray-400 text-sm mt-1">{c.text}</p>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
