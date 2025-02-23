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
    <div className="w-full max-w-7xl mx-auto px-4 mb-[2.5rem]">
      <div
        className={`w-full bg-[#FDFDFD] rounded-[32px] ${montserrat.className}`}
        style={{
          border: "1px solid rgba(0, 0, 0, 0.25)",
        }}>
        <div className="px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <h2 className="text-[28px] font-bold leading-tight flex flex-col">
              <span>Subscribe for Legal</span>
              <span>Updates</span>
            </h2>

            <form
              onSubmit={handleSubmit}
              className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full sm:w-[400px] px-4 py-3 rounded-full bg-white 
                         border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#4169E1] text-white font-bold
                         rounded-full hover:bg-blue-600 transition-colors duration-200">
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscribeForm;
