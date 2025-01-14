"use client";

import React from "react";
import { useGlobalContext } from "../context";

type CardProps = {
  type: "blog" | "product";
  title: string;
  subtitle?: string;
  description: string;
  price?: string;
  buttonText?: string;
};

const Card: React.FC<CardProps> = ({
  type,
  title,
  description,
  price,
  buttonText,
}) => {
  return (
    <div
      className={`w-[300px] p-4 border rounded-lg shadow-lg bg-white  font-montserrat`}>
      {/* Placeholder Image */}
      <div className="h-60 w-full bg-red-600 mb-4 rounded-lg overflow-hidden"></div>

      {/* Card Content */}
      <h2 className="text-2xl font-normal">{title}</h2>

      {type !== "product" && !price && (
        <hr className="border-black border-t-1 w-[95%] mt-[1rem]" />
      )}

      {type === "product" && price && (
        <p className="text-blue-600 font-bold text-sm mt-1">{price}</p>
      )}

      <p className="text-sm text-gray-500 my-2">{description}</p>

      {type === "product" && buttonText && (
        <button className="bg-blue-500 text-white px-4 py-2 mt-4 rounded hover:bg-blue-600">
          {buttonText}
        </button>
      )}
    </div>
  );
};

export default Card;
