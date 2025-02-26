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
        className={`font-montserrat flex flex-col items-center border border-none mt-[3rem] transform translate-x-1/50 ${montserrat.className} mx-auto w-full max-w-[108rem] `}>
        <div className="text-3xl text-black self-start capitalize font-bold my-6 mx-[4rem]">
          blogs
        </div>

        <div className="flex flex-row justify-between border border-none w-full px-[4rem]">
          <div className="flex flex-wrap justify-start gap-4 flex-grow border border-none">
            {cardData.map((currentData, index) => (
              <Card key={index} {...currentData} />
            ))}
          </div>

          <div className="border border-none flex flex-col w-[18rem] px-4 sticky top-20 self-start">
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
