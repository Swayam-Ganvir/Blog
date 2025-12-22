"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function BlogCard() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 12;

  const cardThemes = [
    {
      bg: "bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(139,92,246,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-teal-900 via-cyan-900 to-sky-900",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(56,189,248,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-rose-900 via-pink-800 to-fuchsia-900",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(236,72,153,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-yellow-800 via-orange-800 to-amber-900",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(251,191,36,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-emerald-900 via-green-800 to-lime-800",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(34,197,94,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-blue-900 via-sky-800 to-indigo-900",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(96,165,250,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-zinc-800 via-neutral-700 to-gray-800",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(156,163,175,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(148,163,184,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-red-900 via-rose-800 to-pink-900",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(239,68,68,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-cyan-900 via-blue-800 to-cyan-700",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(6,182,212,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-purple-800 via-indigo-900 to-purple-700",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(168,85,247,0.4)]",
    },
    {
      bg: "bg-gradient-to-br from-amber-900 via-orange-900 to-yellow-800",
      shadow: "hover:shadow-[0_0_30px_10px_rgba(251,191,36,0.4)]",
    },
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/allblogs");
        setBlogs(res.data);
      } catch (err) {
        setError("Failed to load blogs.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const handleLearnMore = async (id) => {
    try {
      await axios.put(`https://blog-backend-m61b.onrender.com/api/auth/blog/${id}/view`);
    } catch (err) {
      console.log("Failed to increase view count", err);
    } finally {
      window.location.href = `/blogdetails/${id}`;
    }
  };

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  const start = (currentPage - 1) * blogsPerPage;
  const currentBlogs = blogs.slice(start, start + blogsPerPage);

  return (
    <div className="p-5 bg-black min-h-screen">
      <h2
        className="text-4xl font-bold text-center text-cyan-400 mb-10"
        data-aos="zoom-in-up"
      >
        All Blogs
      </h2>

      {loading && <p className="text-center text-gray-300">Loading blogs...</p>}
      {error && <p className="text-red-500 text-center">{error}</p>}
      {!loading && !error && blogs.length === 0 && (
        <p className="text-center text-gray-300">No blogs found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentBlogs.map((blog, index) => {
          const theme = cardThemes[index % cardThemes.length];
          return (
            <div
              key={blog._id}
              className={`${theme.bg} ${theme.shadow}
                px-6 pt-10 pb-20 rounded-2xl overflow-hidden relative 
                shadow-lg transition duration-100 ease-in-out transform hover:-translate-y-1`}
              data-aos="zoom-in-up"
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.transform = `perspective(600px) rotateX(${((y - rect.height / 2) / 7).toFixed(
                  2
                )}deg) rotateY(${((rect.width / 2 - x) / 7).toFixed(2)}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
              }}
            >
              <div className="flex flex-col justify-between h-full text-white">
                <div>
                  <p className="text-sm text-gray-300 uppercase tracking-wider mb-2">
                    {blog.category}
                  </p>
                  <h2 className="text-2xl font-bold leading-snug mb-4 line-clamp-2">
                    {blog.title}
                  </h2>
                  <p className="text-gray-200 text-sm mb-6 line-clamp-3">
                    {blog.description.length > 120
                      ? blog.description.slice(0, 120) + "..."
                      : blog.description}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-auto border-t border-white/10 pt-4">
                  <button
                    onClick={() => handleLearnMore(blog._id)}
                    className="text-cyan-300 text-sm font-medium hover:underline flex items-center"
                  >
                    Learn More
                    <svg
                      className="w-4 h-4 ml-1"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5l7 7-7 7" />
                    </svg>
                  </button>

                  <div className="flex items-center gap-4 text-gray-300 text-xs">
                    <span className="flex items-center gap-1">👁️ {blog.views ?? 0}</span>
                    <span className="flex items-center gap-1">💬 {blog.comment?.length ?? 0}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {totalPages > 1 && (
        <nav className="flex justify-center flex-wrap gap-3 mt-10">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              currentPage === 1
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => {
            const theme = cardThemes[i % cardThemes.length];
            const isActive = currentPage === i + 1;

            return (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg font-medium transition duration-300 
                  ${
                    isActive
                      ? `${theme.bg} text-white ${theme.shadow}`
                      : `bg-gray-800 text-gray-200 hover:${theme.shadow} border border-gray-600`
                  }`}
              >
                {i + 1}
              </button>
            );
          })}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
              currentPage === totalPages
                ? "bg-gray-700 text-gray-500 cursor-not-allowed"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
