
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
  publishDate
}) => {
  // Truncate info to a reasonable length
  const truncatedInfo = info.length > 150 
    ? info.substring(0, 150) + "..." 
    : info;

  return (
    <div className="w-80  overflow-hidden bg-white shadow-md rounded-lg m-2 flex flex-col">
      <div className="h-44 relative overflow-hidden">
        <Image
          src={imgSrc}
          alt={caption}
          layout="fill"
          objectFit="cover"
          className="transition-transform hover:scale-105 duration-300"
        />
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {categories.slice(0, 2).map((category, index) => (
              <span 
                key={index} 
                className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full"
              >
                {category}
              </span>
            ))}
            {categories.length > 2 && (
              <span className="text-xs px-2 py-1 bg-gray-100 text-gray-800 rounded-full">
                +{categories.length - 2}
              </span>
            )}
          </div>
        )}
        
        <h3 className="text-xl font-semibold mb-2 line-clamp-2">{caption}</h3>
        {/* <p className="text-gray-600 mb-4 flex-grow overflow-hidden text-sm">
          {truncatedInfo}
        </p> */}
        
        <div className="">
          {author && (
            <p className="text-sm text-gray-500">
              By <span className="font-medium">{author}</span>
            </p>
          )}
          {publishDate && (
            <p className="text-xs text-gray-400 mt-1">
              {publishDate}
            </p>
          )}
          <Link href={`/blog/${encodeURIComponent(caption)}`} className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium text-sm">
              Read more →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;