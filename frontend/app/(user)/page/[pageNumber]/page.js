import BlogCard from "@/components/BlogCard";
import Pagination from "@/components/Pagination";

export default function Page({ params }) {
  const currentPage = parseInt(params.pageNumber);

  return (
    <>
      <BlogCard currentPage={currentPage} />
      
    </>
  );
}