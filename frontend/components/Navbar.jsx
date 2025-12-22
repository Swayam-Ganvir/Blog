"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const [categories, setCategories] = useState([]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
    <header className="text-white bg-gray-950 shadow-lg">
      <div className="mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center justify-between max-w-7xl">
        <Link
          className="flex title-font font-bold items-center text-white text-2xl hover:text-cyan-400 transition"
          href="/"
        >
          BLOG
        </Link>

        <nav className="flex space-x-4 mt-4 md:mt-0 md:ml-auto text-sm md:text-base">
          <Link
            href="/"
            className="px-3 py-1 rounded-md transition duration-200 hover:bg-gradient-to-r hover:from-pink-500 hover:to-red-500 hover:text-white"
          >
            Home
          </Link>
          <Link
            href="/trending"
            className="px-3 py-1 rounded-md transition duration-200 hover:bg-gradient-to-r hover:from-purple-500 hover:to-indigo-500 hover:text-white"
          >
            Trending
          </Link>
          <Link
            href="/userRegister"
            className="px-3 py-1 rounded-md transition duration-200 hover:bg-gradient-to-r hover:from-orange-400 hover:to-yellow-500 hover:text-white"
          >
            Register/Login
          </Link>
        </nav>

        {/* Category Dropdown */}
        <div className="relative mt-4 md:mt-0 ml-6" ref={dropdownRef}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
            className="inline-flex justify-center items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-md shadow-md hover:shadow-lg transition duration-200"
          >
            Categories
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-5 w-5 text-white"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-md bg-gray-800 shadow-xl ring-1 ring-white/10 z-50">
              <div className="py-2">
                {categories.length > 0 ? (
                  categories.map((category, index) => (
                    <Link
                      key={index}
                      href={`/category/${category}`}
                      className="block px-4 py-2 text-sm text-white hover:bg-gradient-to-r from-cyan-500 to-blue-500 hover:text-white transition rounded-md"
                      onClick={() => setMenuOpen(false)}
                    >
                      {category}
                    </Link>
                  ))
                ) : (
                  <span className="block px-4 py-2 text-sm text-gray-400">
                    No categories
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
