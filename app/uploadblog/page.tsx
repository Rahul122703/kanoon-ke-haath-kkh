"use client";

import React, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Navbar from "@/components/navbar/navbar";
import UploadCard from "../../components/uploadcard/uploadCard";
import Card from "@/components/uploadblogcard/Card";
import Filters from "@/components/blogfilter/Filters";
import SmallLoader from "@/components/loaders/SmallLoader";

import FiltersData from "./FiltersData";
import { Montserrat } from "@next/font/google";
import { AppProvider } from "@/components/context";
import { useSession } from "next-auth/react";  //  Import session hook

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

interface Post {
  id: number;
  title: string;
  body: string;
}

const UploadBlog: React.FC = () => {
  const { data: session } = useSession();  //  Get session data
  const isAdmin = session?.user?.role === "admin";  //  Check if user is admin

  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchMoreData = async () => {
    // const response = await fetch(
    //   `https://jsonplaceholder.typicode.com/posts?_limit=3&_page=${page}`
    // );
    const response = await fetch(`/api/v1/blogs?page=${page}&limit=3`);
    const data: Post[] = await response.json();

    if (data.length === 0) {
      setHasMore(false);
      return;
    }

    setPosts((prevPosts) => [...prevPosts, ...data]);
    setPage((prevPage) => prevPage + 1);
  };

  useEffect(() => {
    fetchMoreData(); // Initial fetch
  }, []);

  return (
    <AppProvider>
      <Navbar />
      <div
        className={`font-montserrat w-full flex flex-col items-center border border-none mt-[5.1rem] transform translate-x-1/50 ${montserrat.className} bg-[#f9fcff]`}>

        <div className="font-normal mt-4">A MULTILINGUAL LEGAL BLOG</div>
        <hr className="flex-1 border-t-1 border-gray-400 w-full mt-2" />
        <div className="font-bold mt-4 mb-6 text-2xl">Upload the Blog</div>

        {/* Show Upload Form Only for Admins */}
        {isAdmin ? (
          <UploadCard />
        ) : (
          <p className="text-red-500">Only admins can upload blogs.</p>
        )}

      </div>

      <div
        className={`font-montserrat flex flex-col items-center border border-none mt-[3rem] transform translate-x-1/50 ${montserrat.className} mx-auto w-full max-w-[108rem] `}>
        <div className="text-3xl text-black self-start capitalize font-bold my-6 mx-[4rem]">
          Blogs
        </div>

        <div className="flex flex-row justify-between w-full px-[4rem] border border-none">
          <InfiniteScroll
            dataLength={posts.length}
            next={fetchMoreData}
            hasMore={hasMore}
            loader={<SmallLoader />}
            endMessage={
              <p className="text-center w-full text-gray-500 mt-4">
                No more posts to display.
              </p>
            }
            className="flex flex-wrap justify-start gap-4 flex-grow border border-none p-4">
            {posts.map((post, index) => {
              return (
                <Card
                  key={index}
                  imgSrc="/resources/uploadblogpage/sampleCard2.jpg"
                  caption={`${post.id}: ${post.title}`}
                  info={post.body}
                />
              );
            })}
          </InfiniteScroll>

          <div className="border border-none flex flex-col w-[18rem] px-4 sticky top-20 self-start">
            <div className="text-2xl text-black self-start capitalize font-bold">
              Filter
            </div>
            <hr className="border-t border-gray-300 " />
            <Filters FiltersData={FiltersData} />
          </div>
        </div>
      </div>
    </AppProvider>
  );
};

export default UploadBlog;
