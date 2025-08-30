"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; // You can use any icon library

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = () => {
    console.log("Logout clicked");
    localStorage.removeItem("token");
    router.push("/admin/adminLogin");
  };

  if (!isClient) return null;

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Mobile Sidebar Toggle */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="text-white bg-gray-800 p-2 rounded-md shadow-md hover:bg-gray-700 transition"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="h-full px-4 py-6 overflow-y-auto">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Admin Panel</h2>
          <ul className="space-y-4 font-medium">
            <li>
              <Link
                href="/admin"
                className="block p-2 rounded hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700"
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                href="/admin/allblogs"
                className="block p-2 rounded hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700"
              >
                All Blogs
              </Link>
            </li>
            <li>
              <Link
                href="/admin/addblog"
                className="block p-2 rounded hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700"
              >
                Add Blog
              </Link>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="w-full p-2 text-left text-red-600 dark:text-red-400 rounded hover:bg-red-50 dark:hover:bg-red-900"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 transition-all">{children}</main>
    </div>
  );
}
