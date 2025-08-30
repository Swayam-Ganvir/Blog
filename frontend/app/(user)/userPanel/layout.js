// app/layout.jsx
"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import "@/app/globals.css";

export default function RootLayout({ children }) {
  


  return (
    
      <body>
        
        {children}
      </body>
   
  );
}
