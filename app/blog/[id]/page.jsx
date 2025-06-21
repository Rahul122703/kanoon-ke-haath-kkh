"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { AppProvider } from "@/components/context";
import Navbar from "@/components/navbar/navbar";
// import BlogHero from "@/components/BlogHero";
import BlogHero from "../../../components/blogHero";
import BlogContent from "@/components/BlogContent";
import Comment from "@/components/comment/comment";
import BlogCard from "@/components/blogcard/blogCards";
import Loader from "@/components/Loader";
import Sub from "@/components/sub/sub";
import Footer from "@/components/footer/footer";
import Loading from "../../../components/Loader";

const commentsData = [
  {
    username: "Aarav Sharma",
    content:
      "Bahut hi gyanvardhak blog! Ise padhkar mujhe vishay ko samajhne mein madad mili. Dhanyavad!",
  },
  {
    username: "Siya Verma",
    content:
      "Yeh blog bahut accha laga! Mujhe naye tareeke se sochne ka moka mila.",
  },
  {
    username: "Rajesh Gupta",
    content:
      "Aapka likhne ka tareeka bahut prabhavit karne wala hai. Aise hi likhte rahiye!",
  },
  {
    username: "Priya Iyer",
    content:
      "Blog ka content bahut interesting tha! Mujhe is topic par aur bhi blogs padne ka man ho raha hai.",
  },
];

const cardData = [
  {
    category: "related blogs",
    cards: [
      {
        id: 1,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image1.jpg",
      },
      {
        id: 2,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image2.jpg",
      },
      {
        id: 3,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image3.jpg",
      },
      {
        id: 4,
        title: "Name of the Blog",
        description:
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry....",
        image: "path/to/image4.jpg",
      },
    ],
  },
];

const BlogPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [blogData, setBlogData] = useState(null);
  const [currentLang, setCurrentLang] = useState("en");
  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        const response = await fetch(`/api/v1/blog/${id}?lang=${currentLang}`);
        const data = await response.json();
        console.log("Fetched blog data:", data);
        const parsedBody = JSON.parse(data.body);
        setBlogData({ ...data, body: parsedBody });
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      setLoading(true);
      fetchBlogData();
    }
  }, [id, currentLang]);

  useEffect(() => {
    console.log("currentLang");
    console.log(currentLang);
  }, [currentLang]);

  if (loading)
    return (
      <AppProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <Loading />
        </div>
      </AppProvider>
    );

  if (!blogData)
    return <div className="text-center mt-10 text-xl">Blog not found</div>;

  return (
    <AppProvider>
      <Navbar />
      <BlogHero
        blogData={blogData}
        languages={blogData.languages || []}
        setCurrentLang={setCurrentLang}
      />
      <BlogContent chapters={blogData.body || []} blogTitle={blogData.title} />
      {/* <div className="flex flex-col border border-none max-w-[75rem w-full m-auto mt-6 p-4">
        <span className="font-bold text-3xl">Comments</span>
        <div className="flex flex-row overflow-x-scroll w-full p-2 rounded-lg border border-none scrollbar-hide">
          {commentsData.map((comment, index) => (
            <Comment
              key={index}
              username={comment.username}
              content={comment.content}
            />
          ))}
        </div>
      </div>
      <BlogCard cardData={cardData} /> */}
      <Sub />
      <Footer />
    </AppProvider>
  );
};

export default BlogPage;
