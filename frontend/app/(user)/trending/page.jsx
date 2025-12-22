"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function TrendingPage() {
  const [trendingBlogs, setTrendingBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingBlogs = async () => {
      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/trending");
        setTrendingBlogs(res.data);
      } catch (err) {
        console.error("Error fetching trending blogs");
      } finally {
        setLoading(false);
      }
    };
    fetchTrendingBlogs();
  }, []);

  const handleLearnMore = async (id) => {
    try {
      await axios.put(`https://blog-backend-m61b.onrender.com/api/auth/blog/${id}/view`);
    } catch (err) {
      console.error("Failed to increase view count", err);
    } finally {
      window.location.href = `/blogdetails/${id}`;
    }
  };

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
  ];

  return (
    <div className="p-5 bg-black min-h-screen">
      <h2
        className="text-4xl font-bold text-center text-cyan-400 mb-10"
        data-aos="zoom-in-up"
      >
        Trending Blogs
      </h2>


      {loading && <p className="text-center text-gray-300">Loading...</p>}
      {!loading && trendingBlogs.length === 0 && (
        <p className="text-center text-gray-300">No trending blogs found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingBlogs.map((blog, index) => {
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
    </div>
  );
}
