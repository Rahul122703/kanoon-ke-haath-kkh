"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { AppProvider } from "@/components/context";
import Navbar from "@/components/navbar/navbar";
import BlogHero from "@/components/blogHero";
import BlogContent from "@/components/BlogContent";
import Comment from "@/components/comment/comment";
import BlogCard from "@/components/blogcard/blogCards";
import Loader from "@/components/Loader";
import Sub from "@/components/sub/sub";
import Footer from "@/components/footer/footer";

const BlogPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState(null);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await fetch(`/api/v1/blog/${id}`);
        const data = await response.json();
        const parsedBody = JSON.parse(data.body);
        setBlogData({ ...data, body: parsedBody });
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlogData();
    }
  }, [id]);

  if (loading) return <Loader />;

  if (!blogData)
    return <div className="text-center mt-10 text-xl">Blog not found</div>;

  return (
    <AppProvider>
      <Navbar />
      <BlogHero blogData={blogData} languages={blogData.languages || []} />
      <BlogContent chapters={blogData.body || []} />
      <div className="flex flex-col border border-none max-w-[75rem] w-full m-auto mt-6 p-4">
        <span className="font-bold text-3xl">Comments</span>
        <div className="flex flex-row overflow-x-scroll w-full p-2 rounded-lg border border-none scrollbar-hide">
          {blogData.comments?.map((comment, index) => (
            <Comment
              key={index}
              username={comment.username}
              content={comment.content}
            />
          ))}
        </div>
      </div>
      <BlogCard cardData={[]} />
      <Sub />
      <Footer />
    </AppProvider>
  );
};

export default BlogPage;
