"use client";
import React from "react";
import Image from "next/image";

const TestimonialCard = () => {
  return (
    <div className="flex flex-col w-full max-w-[1149px] mx-auto p-[30px] bg-[#DBE8FC] rounded-2xl shadow-lg mt-12">
      {/* Top Section: President Image + Quote Box */}
      <div className="flex flex-col md:flex-row w-full gap-[30px] mb-[30px]">
        {/* President Box */}
        <div className="flex-1 md:w-[600px] h-[306px] rounded-2xl overflow-hidden">
          <Image
            src="/landingpage/formervicepresident.svg"
            alt="Former Vice President"
            width={600}
            height={306}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Quote Box */}
        <div className="flex-1 md:w-[444px] h-[306px] bg-[#6096EC] rounded-2xl flex items-center justify-center">
          <Image
            src="/landingpage/double-quote.svg"
            alt="Quote"
            width={90}
            height={90}
            className="object-contain"
          />
        </div>
      </div>

      {/* Bottom Section: Quote Text */}
      <div className="flex flex-col justify-center items-center w-full p-6 bg-[#1967D2] text-center rounded-2xl">
        <p className="text-white text-lg md:text-xl leading-snug">
          We are fortunate to have linguistic diversity in the country.
        </p>
        <p className="text-white text-lg md:text-xl leading-snug">
          Our linguistic diversity is our strength as our languages
        </p>
        <p className="text-white text-lg md:text-xl leading-snug">
          symbolize our cultural unity.
        </p>
        <p className="text-white text-lg md:text-xl font-bold mt-2">
          - Former Vice President Venkaiah Naidu
        </p>
      </div>
    </div>
  );
};

export default TestimonialCard;
