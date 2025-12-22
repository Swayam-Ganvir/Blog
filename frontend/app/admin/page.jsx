"use client";

import AdminLayout from "@/components/AdminLayout";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Page() {
  const router = useRouter();
  const [countblogs, setCountblogs] = useState(0);
  const [countusers, setCountusers] = useState(0);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/admin/adminLogin");
      return;
    }
  }, [router]);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/admin");
        setCountblogs(res.data.countblogs);
        setCountusers(res.data.countusers);
      } catch (err) {
        console.error("Error fetching blog count:", err);
      }
    };

    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://blog-backend-m61b.onrender.com/api/auth/allUsers");
        setUsers(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCount();
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this User");
    if (!confirmDelete) return;

    try {
      await axios.post("https://blog-backend-m61b.onrender.com/api/auth/deleteUser", {
        _id: id,
      });
      // Refresh the user list after deletion
      setUsers(users.filter((user) => user._id !== id));
    } catch (err) {
      console.log("Error deleting User : ", err);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-[#0f172a] text-white px-4 sm:px-6 lg:px-8 py-10 font-sans">
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6 rounded-2xl shadow-lg text-center">
            <p className="text-lg text-gray-100">Total Blogs</p>
            <h2 className="text-4xl font-bold mt-2">{countblogs}</h2>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-2xl shadow-lg text-center">
            <p className="text-lg text-gray-100">Total Users</p>
            <h2 className="text-4xl font-bold mt-2">{countusers}</h2>
          </div>
        </div>

        <div className="bg-[#1e293b] p-6 rounded-xl shadow-lg max-w-7xl mx-auto overflow-x-auto">
          <h2 className="text-2xl font-semibold text-white mb-6 border-b border-gray-600 pb-2">
            Registered Users
          </h2>

          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-[#334155] text-gray-300">
                <th className="p-3 text-left">Username</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-center">Blogs</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr
                    key={user._id || index}
                    className="hover:bg-[#475569] transition-all duration-200"
                  >
                    <td className="p-3 border-b border-gray-600">{user.username}</td>
                    <td className="p-3 border-b border-gray-600">{user.email}</td>
                    <td className="p-3 border-b border-gray-600 text-center">
                      {user.blogsCount || 0}
                    </td>
                    <td className="p-3 border-b border-gray-600 text-center">
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-lg transition"
                        type="button"
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="p-4 text-center text-gray-400 border-t border-gray-600"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
