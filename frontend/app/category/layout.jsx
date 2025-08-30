"use client"

import "../globals.css";
import Navbar from "@/components/Navbar";
import AOS from "aos";
import "aos/dist/aos.css"
import { useEffect, useState } from "react";


export default function RootLayout({ children }) {

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <html lang="en">
      <body>
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
