"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import UserLayout from "@/components/UserLayout";

export default function AddUserBlogPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    image: null,
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/user/login");
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      let formattedValue = value;
      if (name === "category") {
        formattedValue = value.toUpperCase();
      } else if (name === "title") {
        formattedValue = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
      }
      setFormData((prev) => ({
        ...prev,
        [name]: formattedValue,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("No authorization. Please login first.");
      return;
    }

    const blogData = new FormData();
    blogData.append("title", formData.title);
    blogData.append("description", formData.description);
    blogData.append("category", formData.category);
    blogData.append("image", formData.image);

    try {
      const res = await axios.post("https://blog-backend-m61b.onrender.com/api/auth/addBlog", blogData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.status === 201) {
        alert("Blog added successfully");
        setFormData({
          title: '',
          description: '',
          category: '',
          image: null,
        });
      }
    } catch (error) {
      alert("Failed to add blog");
      console.error(error);
    }
  };

  return (
    <UserLayout>
      <div className="min-h-screen px-4 py-10 sm:px-10 md:px-20 lg:px-40 bg-gradient-to-br from-black via-gray-900 to-black text-white">
        <h3 className="text-4xl font-bold text-center mb-10 bg-gradient-to-r from-indigo-400 via-pink-500 to-purple-500 bg-clip-text text-transparent animate-fade-in">
          Submit Your Blog
        </h3>

        <form onSubmit={handleSubmit} className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border border-gray-700 space-y-8">
          {/* Upload Section */}
          <div>
            <label className="block text-sm font-semibold mb-2">Upload Image</label>
            <div className="flex justify-center items-center border-2 border-dashed border-indigo-500 p-6 rounded-xl transition-all hover:scale-105">
              <div className="text-center text-gray-300">
                <svg className="mx-auto h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z"
                    clipRule="evenodd"
                  />
                </svg>
                <label htmlFor="image" className="cursor-pointer text-indigo-400 font-semibold">
                  Upload a file
                  <input
                    id="image"
                    name="image"
                    type="file"
                    onChange={handleChange}
                    className="sr-only"
                    required
                  />
                </label>
                <p className="mt-1 text-sm">or drag and drop</p>
              </div>
            </div>
          </div>

          {/* Text Fields */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-1 font-medium">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-gray-900 text-white border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm mb-1 font-medium">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg bg-gray-900 text-white border border-indigo-500 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1 font-medium">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
              className="w-full p-3 rounded-lg bg-gray-900 text-white border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-3 rounded-lg text-white font-semibold bg-gradient-to-r from-indigo-500 via-pink-500 to-purple-500 hover:scale-105 transition-transform duration-300"
            >
              Submit Blog
            </button>
          </div>
        </form>
      </div>
    </UserLayout>
  );
}
