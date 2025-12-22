"use client";

import { useEffect, useState, useRef } from "react";
import axios from "axios";
import Link from "next/link";
import AdminLayout from "@/components/AdminLayout";
import { useRouter } from "next/navigation";

export default function Page() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editBlog, setEditBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [categories, setCategories] = useState([]);

  const router = useRouter();

  useEffect(() => {
    const fetchBlogs = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/admin/adminLogin");
        return;
      }

      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/allblogs", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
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

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure to delete this blog?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "https://blog-backend-m61b.onrender.com/api/auth/deleteBlog",
        {
          _id: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id));
    } catch (err) {
      console.log("Error deleting blog:", err);
    }
  };

  const handleEditClick = (blog) => {
    setEditBlog(blog);
    setFormData({
      title: blog.title,
      description: blog.description,
      category: blog.category,
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleEdit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "https://blog-backend-m61b.onrender.com/api/auth/editBlog",
        {
          _id: editBlog._id,
          ...formData,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          blog._id === editBlog._id ? { ...blog, ...formData } : blog
        )
      );

      setEditBlog(null);
      setFormData({ title: "", description: "", category: "" });
    } catch (err) {
      console.log("Error updating blog:", err);
      alert("Failed to update blog.");
    }
  };


  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <AdminLayout>
      <div className="p-5">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          All Blogs


        </h2>

        <div className="w-full flex justify-center mb-4">
          <div className="relative inline-block text-left" ref={dropdownRef}>
            <div>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                type="button"
                className="inline-flex justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50"
                aria-expanded={menuOpen}
              >
                Categories
                <svg
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="-mr-1 size-5 text-gray-400"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            {menuOpen && (
              <div
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                role="menu"
              >
                <div className="py-1">
                  {categories.length > 0 ? (
                    categories.map((category, index) => (
                      <Link
                        key={index}
                        href={`/category/${category}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                        onClick={() => setMenuOpen(false)}
                      >
                        {category}
                      </Link>
                    ))
                  ) : (
                    <span className="block px-4 py-2 text-sm text-gray-500">
                      No categories
                    </span>
                  )}


                </div>
              </div>
            )}
          </div>
        </div>





        {loading && <p className="text-center text-white">Loading blogs...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && !error && blogs.length === 0 && (
          <p className="text-center text-white">No blogs found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-gray-800 bg-opacity-40 px-6 pt-10 pb-20 rounded-lg overflow-hidden text-center relative shadow-md hover:shadow-xl transition duration-300"
            >
              <h2 className="tracking-widest text-xs font-medium text-gray-400 mb-1 uppercase">
                {blog.category}
              </h2>
              <h1 className="text-xl sm:text-2xl font-semibold text-white mb-3">
                {blog.title}
              </h1>
              <p className="text-gray-300 mb-4">
                {blog.description.length > 120
                  ? blog.description.slice(0, 120) + "..."
                  : blog.description}
              </p>
              <Link
                href={`/blogdetails/${blog._id}`}
                className="text-indigo-400 inline-flex items-center hover:underline mb-4"
              >
                Learn More
                <svg
                  className="w-4 h-4 ml-2"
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
              </Link>

              <div className="mt-4 flex justify-center gap-6 absolute bottom-0 left-0 w-full py-4 bg-gray-900 bg-opacity-50">
                <span className="text-gray-400 text-sm flex items-center gap-1">
                  👁️ {blog.views}
                </span>
                <span className="text-gray-400 text-sm flex items-center gap-1">
                  💬 6
                </span>

                <div>
                  <button
                    onClick={() => handleEditClick(blog)}
                    type="button"
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(blog._id)}
                    className="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {editBlog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md relative shadow-lg">
              <button
                onClick={() => setEditBlog(null)}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                ✖
              </button>

              <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
                Edit Blog
              </h2>

              <form key={editBlog._id} onSubmit={handleEdit}>
                <div className="mb-4">
                  <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-white">
                    Title
                  </label>
                  <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-white">
                    Category
                  </label>
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block mb-1 text-sm font-medium text-gray-700 dark:text-white">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full p-2 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    required
                    rows="10"
                  />
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditBlog(null)}
                    className="px-4 py-2 text-sm bg-gray-300 hover:bg-gray-400 rounded dark:bg-gray-600 dark:hover:bg-gray-500 text-black dark:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
