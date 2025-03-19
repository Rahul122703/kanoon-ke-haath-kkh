"use client";

import React, { useState } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const SubscribeForm = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitted email:", email);
  };

  return (
    <div
      className={`w-full max-w-[1422px] mx-auto rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 px-4 sm:px-6 md:px-[40px] py-6 md:py-0 md:h-[100px] bg-[#FDFDFD] shadow-md ${montserrat.className} mb-10`} 
      style={{ border: "1px solid #00000040" }}
    >
      {/* Subscribe Text */}
      <h2 className="text-[22px] md:text-[27px] font-extrabold leading-[30px] tracking-tight text-center md:text-left">
        Subscribe for Legal Updates
      </h2>

      {/* Input Field & Submit Button */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center w-full md:w-auto gap-4 sm:gap-[12px]">
        {/* Input Field */}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full sm:w-[280px] h-[45px] px-5 py-2 rounded-full bg-[#FDFDFD] border border-gray-300 text-[16px] leading-[22px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full sm:w-auto h-[45px] px-[24px] bg-[#4470F5] text-white text-[16px] font-bold leading-[22px] rounded-full hover:bg-[#4A82D6] transition-all duration-200"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
};

export default SubscribeForm;
