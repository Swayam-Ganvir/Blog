// app/layout.jsx
"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import "@/app/globals.css";
import AOS from "aos";
import "aos/dist/aos.css"
import { useEffect, useState } from "react";

export default function RootLayout({ children }) {

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const pathname = usePathname();

  // Define routes where Navbar should be hidden
  const hideNavbarRoutes = ["/userPanel", "/userPanel/addblog", "/userPanel/allblog"];

  const shouldHideNavbar = hideNavbarRoutes.includes(pathname);

  return (
    <html lang="en">
      <body>
        {!shouldHideNavbar && <Navbar />}
        {children}
      </body>
    </html>
  );
}
