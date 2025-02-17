"use client";

import React from "react";
import { FaAngleRight } from "react-icons/fa6";

const CardReadMore = () => {
  return (
    <div
      className={`w-[300px] p-4 border rounded-lg shadow-lg bg-white  font-montserrat flex transform transition-transform duration-300 justify-center items-center cursor-pointer hover:scale-105 hover:shadow-sm`}>
      <div className="centerer border border-none flex flex-col justify-center items-center text-6xl ">
        <FaAngleRight />
        <span className="text-4xl">Read More</span>
      </div>
    </div>
  );
};

export default CardReadMore;
