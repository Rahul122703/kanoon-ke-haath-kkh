import React from "react";
import Navbar from "@/components/navbar/navbar";

import UploadCard from "./uploadCard";
import cardData from "./cardData";
import Card from "./Card";

import Filters from "./Filters";
import FiltersData from "./FiltersData";

import { Montserrat } from "@next/font/google";
import { AppProvider } from "@/components/context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const UploadBlog: React.FC = () => {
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
        className={`font-montserrat flex flex-col items-center border border-black mt-[3rem] transform translate-x-1/50 ${montserrat.className} mx-auto w-full max-w-[105rem]`}>
        <div className="text-3xl text-black self-start capitalize font-bold my-6">
          blogs
        </div>
        <div className="flex flex-row justify-between border border-black w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4   gap-4">
            {cardData.map((currentData, index) => (
              <Card key={index} {...currentData} />
            ))}
          </div>

          <div className="border border-black flex flex-col w-[18rem] px-4">
            <div className="text-2xl text-black self-start capitalize font-bold">
              filter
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
