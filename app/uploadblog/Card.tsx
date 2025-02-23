"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface CardProps {
  imgSrc: string;
  caption: string;
  info: string;
}

const Card: React.FC<CardProps> = ({ imgSrc, caption, info }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (cardRef.current) {
      const { width, height } = cardRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }
  }, []);

  const truncateText = (text: string, limit: number) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  return (
    <div
      ref={cardRef}
      className="border border-gray-300 rounded-2xl shadow-lg max-w-[20rem] bg-[#F5F5F5] h-auto">
      <div className="border border-black mx-4 mt-4 rounded-xl h-[65%]">
        {dimensions.width > 0 && (
          <Image
            src={imgSrc}
            alt={caption}
            width={dimensions.width}
            height={dimensions.height * 0.6}
            className="object-cover rounded-xl"
          />
        )}
      </div>

      <div className="pt-1 px-4 pb-4 border border-none">
        <div className="text-[0.9rem] font-semibold">
          {truncateText(caption, 63)}
        </div>
        <hr className="border-t border-gray-300 my-2" />
        <p className="text-[0.7rem] text-gray-600 mt-2">
          {truncateText(info, 73)}
        </p>
      </div>
    </div>
  );
};

export default Card;
