"use client";
import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Page() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("https://blog-backend-m61b.onrender.com/api/auth/userLogin", formData);
      const { token } = res.data;

      localStorage.setItem("token", token);
      setSuccess(res.data.message);
      console.log("Token:", token);

      router.push("/userPanel");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Something went wrong: " + err.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-[#0f2027] via-[#203a43] to-[#2c5364] px-4">
      <div className="w-full max-w-md bg-[#0e1a25]/80 backdrop-blur-md rounded-2xl border border-[#2e4b5b] p-8 shadow-2xl text-white">
        <h1 className="text-3xl sm:text-4xl font-bold text-center bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text mb-6 leading-tight">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-[#1e2c3a] text-white border border-[#3c5568] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-500 transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg bg-[#1e2c3a] text-white border border-[#3c5568] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-500 transition"
            />
          </div>

          {error && (
            <p className="text-red-400 font-medium text-sm bg-red-900/30 border border-red-500 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-400 font-medium text-sm bg-green-900/30 border border-green-500 px-3 py-2 rounded-md">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-black font-bold shadow-md transition duration-300"
          >
            Login
          </button>

          <p className="text-center text-sm mt-4 text-gray-300">
            Don&apos;t have an account?{" "}
            <Link href="/userRegister" className="text-cyan-400 hover:underline font-medium">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
