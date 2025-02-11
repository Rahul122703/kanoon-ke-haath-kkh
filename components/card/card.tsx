"use client";

import React from "react";

type CardProps = {
  type: "blog" | "product";
  title: string;
  subtitle?: string;
  description: string;
  price?: string;
  buttonText?: string;
  width?: number;
};

const Card: React.FC<CardProps> = ({
  type,
  title,
  description,
  price,
  buttonText,
  width = 300,
}) => {
  return (
    <div
      className={`w-[${width}px] p-4 border rounded-lg shadow-sm bg-white font-montserrat transform transition-transform duration-300 hover:scale-105 hover:shadow-sm cursor-pointer`}>
      <div className="h-60 w-full bg-red-600 mb-4 rounded-lg overflow-hidden"></div>

      <h2 className="text-2xl font-normal">{title}</h2>

      {type !== "product" && !price && (
        <hr className="border-black border-t-1 w-[95%] mt-[1rem]" />
      )}

      {type === "product" && price && (
        <p className="text-blue-600 font-bold text-sm mt-1">{price}</p>
      )}

      <p className="text-sm text-gray-500 my-2">{description}</p>

      {type === "product" && buttonText && (
        <button className="bg-blue-500 text-white px-4 py-2 mt-4 rounded hover:bg-blue-600 w-full">
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default Card;
