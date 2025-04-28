"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

interface CardProps {
  imgSrc: string;
  caption: string;
  info: string;
  categories?: string[];
  author?: string;
  publishDate?: string;
}

const Card: React.FC<CardProps> = ({
  imgSrc,
  caption,
  info,
  categories = [],
  author,
  publishDate,
}) => {
  const truncateText = (text: string, limit: number) =>
    text.length > limit ? text.slice(0, limit) + "..." : text;

  return (
    <Link
      href={`/blog/${encodeURIComponent(caption)}`}
      className="border border-gray-300 rounded-2xl shadow-lg bg-gray-100 h-[21rem] max-w-[18rem] p-4 flex flex-col justify-between transition-all duration-300 hover:scale-105 hover:shadow-xl">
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
        <h3 className="text-lg font-semibold text-gray-900">
          {truncateText(caption, 63)}
        </h3>

        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-1 my-2">
            {categories.slice(0, 2).map((category, index) => (
              <span
                key={index}
                className="text-[10px] px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                {category}
              </span>
            ))}
            {categories.length > 2 && (
              <span className="text-[10px] px-2 py-1 bg-gray-100 text-gray-800 rounded-full">
                +{categories.length - 2}
              </span>
            )}
          </div>
        )}

        <hr className="border-gray-300 my-2" />

        {/* <p className="text-xs text-gray-600">{truncateText(info, 73)}</p> */}

        {author && (
          <p className="text-sm text-gray-500 mt-2">
            By <span className="font-medium">{author}</span>
          </p>
        )}
        {publishDate && <p className="text-sm text-gray-400">{publishDate}</p>}
      </div>
    </Link>
  );
};

export default Card;
