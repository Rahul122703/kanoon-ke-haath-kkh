import React from "react";
import Navbar from "@/components/navbar/navbar";
import { AppProvider } from "@/components/context";

import BlogHero from "./blogHero";

import { Montserrat } from "@next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Blogs = () => {
  return (
    <AppProvider>
      <div className={`border border-black  ${montserrat.className}`}>
        <Navbar />

        <BlogHero />
      </div>
    </AppProvider>
  );
};

export default Blogs;
