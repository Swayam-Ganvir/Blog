"use client";
import Link from "next/link";

// Define an array of gradient and shadow colors
const buttonThemes = [
  {
    bg: "from-pink-500 via-red-500 to-yellow-500",
    shadow: "shadow-[0_0_12px_#f472b6]",
  },
  {
    bg: "from-purple-500 via-indigo-500 to-blue-500",
    shadow: "shadow-[0_0_12px_#a78bfa]",
  },
  {
    bg: "from-green-400 via-teal-500 to-cyan-500",
    shadow: "shadow-[0_0_12px_#34d399]",
  },
  {
    bg: "from-yellow-400 via-orange-500 to-pink-500",
    shadow: "shadow-[0_0_12px_#fbbf24]",
  },
  {
    bg: "from-rose-500 via-pink-500 to-fuchsia-500",
    shadow: "shadow-[0_0_12px_#fb7185]",
  },
];

export default function Pagination({ currentPage = 1, totalPages = 5 }) {
  const pageNum = parseInt(currentPage);

  return (
    <nav className="mb-10 flex justify-center flex-wrap gap-2" aria-label="Pagination">
      {/* Previous Button */}
      <Link
        href={`/page/${pageNum - 1}`}
        className={`rounded-lg border border-gray-600 px-3 py-2 text-white hover:bg-gray-700 hover:shadow-lg transition ${
          pageNum === 1 ? "pointer-events-none opacity-40" : ""
        }`}
      >
        <span className="sr-only">Previous</span>
        <svg
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </Link>

      {/* Page Buttons */}
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1;
        const isActive = page === pageNum;
        const theme = buttonThemes[i % buttonThemes.length];

        return (
          <Link
            key={page}
            href={page === 1 ? "/" : `/page/${page}`}
            className={`rounded-lg px-4 py-2 font-semibold transition-transform duration-300 transform hover:scale-105 hover:shadow-xl ${
              isActive
                ? `bg-gradient-to-r ${theme.bg} text-white ${theme.shadow}`
                : "bg-gray-800 text-gray-200 hover:bg-gray-700 hover:shadow-lg"
            }`}
          >
            {page}
          </Link>
        );
      })}

      {/* Next Button */}
      <Link
        href={`/page/${pageNum + 1}`}
        className={`rounded-lg border border-gray-600 px-3 py-2 text-white hover:bg-gray-700 hover:shadow-lg transition ${
          pageNum === totalPages ? "pointer-events-none opacity-40" : ""
        }`}
      >
        <span className="sr-only">Next</span>
        <svg
          className="h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </Link>
    </nav>
  );
}
