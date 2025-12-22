"use client";
import Navbar from '@/components/Navbar';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

export default function Page() {
    const [userName, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter()

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const res = await axios.post("https://blog-backend-m61b.onrender.com/api/auth/adminLogin", {
                username: userName,
                password: password,
            })

            

            if (res.data.isAdmin) {
                localStorage.setItem("token", res.data.token);
                alert("Successfully Loged in")
                router.push("/admin")

            }

        } catch (err) {
            alert('Invalid username or password')
        }



    }

    


    return (
        <>
            <Navbar>
            </Navbar>
            <div className="text-center">
                <h3 className="mt-3 text-4xl">Admin Login</h3>
            </div>

            <form onSubmit={handleSubmit}>

                <div className="min-h-screen flex flex-col items-center">
                    <div className="p-2 w-full max-w-md">
                        <div className="relative mb-4">
                            <label htmlFor="userName" className="leading-7 text-sm">
                                User Name
                            </label>
                            <input
                                type="text"
                                id="userName"
                                name="userName"
                                value={userName}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                            />
                        </div>
                        <div className="relative">
                            <label htmlFor="password" className="leading-7 text-sm">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                            />

                            <div className="mt-4 flex justify-center">
                                <button
                                    type="submit"
                                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                                >
                                    Submit
                                </button>

                                
                            </div>



                        </div>
                    </div>
                </div>


            </form>


        </>
    );
}
