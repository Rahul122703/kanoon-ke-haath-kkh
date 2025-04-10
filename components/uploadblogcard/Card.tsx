"use client";

import React from "react";
import Image from "next/image";

interface CardProps {
  imgSrc: string;
  caption: string;
  info: string;
}

const Card: React.FC<CardProps> = ({ imgSrc, caption, info }) => {
  const truncateText = (text: string, limit: number) =>
    text?.length > limit ? text.slice(0, limit) + "..." : text;

  return (
    <div
      className="border border-gray-300 rounded-2xl shadow-lg bg-gray-100 h-[21rem] max-w-[18rem] p-4 flex flex-col justify-between
      transition-all duration-300 hover:scale-105 hover:shadow-xl">
      <div className="relative w-full h-[65%] rounded-xl border border-none">
        <Image
          src={imgSrc}
          alt={caption}
          className="w-full h-full object-cover rounded-xl"
          width={0}
          height={0}
          sizes="100vw"
        />
      </div>

      <div className="flex flex-col flex-grow pt-2 border border-none">
        <h3 className="text-sm font-semibold text-gray-900">
          {truncateText(caption, 63)}
        </h3>
        <hr className="border-gray-300 my-2" />
        <p className="text-xs text-gray-600">{truncateText(info, 73)}</p>
      </div>
    </div>
  );
};

export default Card;
