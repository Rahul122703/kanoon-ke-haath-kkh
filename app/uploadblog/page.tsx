"use client";

import React, { useState, useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Navbar from "@/components/navbar/navbar";
import UploadCard from "../../components/uploadcard/uploadCard";
import Card from "@/components/uploadblogcard/Card";
import Filters from "@/components/blogfilter/Filters";
import SmallLoader from "@/components/loaders/SmallLoader";
import { useFilterStore } from "lib/filterStore";

import FiltersData from "./FiltersData";
import { Montserrat } from "@next/font/google";
import { AppProvider } from "@/components/context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

interface Post {
  id: number;
  title: string;
  body: string;
  author: string;
  authorAvatar?: string;
  publishDate: string;
  categories: string[];
  tags: string[];
  views: number;
  likes: number;
}

interface PaginationData {
  total: number;
  pages: number;
  currentPage: number;
  perPage: number;
  hasMore: boolean;
}

interface ApiResponse {
  data: Post[];
  pagination: PaginationData;
}

const UploadBlog: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { activeFilters, activeFilterCount, applyFilters } = useFilterStore();

  // Handle search button click
  const handleSearch = () => {
    applyFilters();
    // Reset pagination and fetch with new filters
    setPosts([]);
    setPage(1);
    setHasMore(true);

    const currentActiveFilters = useFilterStore.getState().activeFilters;

    fetchMoreData(true, currentActiveFilters);
  };

  // Initial data fetch
  useEffect(() => {
    fetchMoreData(true);
  }, []);

  const fetchMoreData = async (reset = false, filters = useFilterStore.getState().activeFilters) => {
    if (isLoading) return;
    
    try {
      setIsLoading(true);
      const currentPage = reset ? 1 : page;
      
      // Build query string from active filters (only applied ones)
      const queryParams = new URLSearchParams();
      queryParams.append('page', currentPage.toString());
      queryParams.append('limit', '3');
      
      // Add all active filters to query params
      Object.entries(filters).forEach(([key, values]) => {
        if (values.length > 0) {
          queryParams.append(key, values.join(','));
        }
      });
      
      const response = await fetch(`/api/v1/blogs?${queryParams.toString()}`);
      const result: ApiResponse = await response.json();

      if (!result.data || result.data.length === 0) {
        setHasMore(false);
        setIsLoading(false);
        return;
      }

      if (reset) {
        setPosts(result.data);
      } else {
        setPosts((prevPosts) => [...prevPosts, ...result.data]);
      }
      
      setPage(currentPage + 1);
      setHasMore(result.pagination.hasMore);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AppProvider>
      <Navbar />
      <div
        className={`font-montserrat w-full flex flex-col items-center border border-none mt-[5.1rem] transform translate-x-1/50 ${montserrat.className} bg-[#f9fcff]`}>
        <div className="font-normal mt-4">A MULTILINGUAL LEGAL BLOG</div>
        <hr className="flex-1 border-t-1 border-gray-400 w-full mt-2" />
        <div className="font-bold mt-4 mb-6 text-2xl">Upload the Blog</div>
        <UploadCard />
      </div>

      <div
        className={`font-montserrat flex flex-col items-center border border-none mt-[3rem] transform translate-x-1/50 ${montserrat.className} mx-auto w-full max-w-[108rem] `}>
        <div className="text-3xl text-black self-start capitalize font-bold my-6 mx-[4rem]">
          blogs
          {activeFilterCount > 0 && (
            <span className="ml-2 text-sm px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
              {activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} applied
            </span>
          )}
        </div>

<<<<<<< HEAD
        <div className="flex flex-row justify-between w-full px-[4rem] border border-none">
          <div className="flex-grow border border-none p-4">
            {/* Blog posts content - no changes here */}
            {isLoading && posts.length === 0 ? (
              <div className="flex justify-center mt-8">
                <SmallLoader />
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                No blogs found with the selected filters.
              </div>
            ) : (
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
                className="flex flex-wrap justify-start gap-4">
                {posts.map((post) => (
                  <Card
                    key={post.id}
                    imgSrc="/resources/uploadblogpage/sampleCard2.jpg"
                    caption={post.title}
                    info={post.body}
                    categories={post.categories}
                    author={post.author}
                    publishDate={new Date(post.publishDate).toLocaleDateString()}
                  />
                ))}
              </InfiniteScroll>
            )}
          </div>
=======
        <div className="flex flex-row justify-between  w-full px-[4rem] border border-none">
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
              console.log("hey this is the post", post);
              return (
                <Card
                  key={index}
                  imgSrc={post.thumbnail}
                  caption={`${post.id}: ${post.title}`}
                  info={post.body}
                />
              );
            })}
          </InfiniteScroll>
>>>>>>> 3eea1d72b222efedcabfa86be8effb34a725e396

          <div className="border border-none w-[18rem] px-4 h-fit sticky top-20 self-start">
            <div className="text-2xl text-black self-start capitalize font-bold">
              filter
            </div>
            <hr className="border-t border-gray-300" />
            <Filters FiltersData={FiltersData} onSearch={handleSearch} />
          </div>
        </div>
      </div>
    </AppProvider>
  );
};

export default UploadBlog;