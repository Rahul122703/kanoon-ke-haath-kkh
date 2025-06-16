"use client";

import React from "react";

import { Montserrat } from "next/font/google";

import Blogcard from "./blogInfoCard";
import RequiredLanguages from "./RequiredLanguages.jsx";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const BlogHero = ({ blogData, languages, setCurrentLang }) => {
  return (
    <div
      className={`border border-none font-montserrat w-full flex flex-col items-center   mt-[5.5rem] transform translate-x-1/50 ${montserrat.className}`}>
      <div className="font-semibold mt-4">A MULTILINGUAL LEGAL BLOG</div>
      <hr className="flex-1 border-t-1 border-gray-400 w-full mt-2" />
      <div className="capitalize border border-none w-full m-auto max-w-[90%] text-4xl mt-[2rem]">
        Blogs
        <hr className="flex-1 border-t-1 border-gray-300 w-full mt-2" />
      </div>
      <div className="notranslate">
        <Blogcard {...blogData} />
        {languages.length && (
          <RequiredLanguages
            languages={languages}
            setCurrentLang={setCurrentLang}
          />
        )}
      </div>
    </div>
  );
};

export default BlogHero;
