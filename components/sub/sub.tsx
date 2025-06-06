"use client";

import React, { useState } from "react";
import { Montserrat } from "next/font/google";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const SubscribeForm = () => {
  const [email, setEmail] = useState("");

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    console.log("Frontend: Sending data", { email });

    try {
      const res = await fetch("/api/v1/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Subscription successful!");
        setEmail("");
        console.log("Frontend: Received success response", data);
      } else {
        toast.error(data.error || "Failed to subscribe.");
        console.log("Frontend: Received error response", data);
      }
    } catch (error) {
      toast.error("Something went wrong. Try again later.");
      console.error("Frontend: Network error", error);
    }
  };

  return (
    <>
      <div
        className={`w-full max-w-[1422px] mx-auto rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-6 px-4 sm:px-6 md:px-[40px] py-6 md:py-0 md:h-[100px] bg-[#FDFDFD] shadow-md ${montserrat.className} mb-10`}
        style={{ border: "1px solid #00000040" }}>
        <h2 className="text-[22px] md:text-[27px] font-extrabold leading-[30px] tracking-tight text-center md:text-left">
          Subscribe for Legal Updates
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center w-full md:w-auto gap-4 sm:gap-[12px]">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full sm:w-[280px] h-[45px] px-5 py-2 rounded-full bg-[#FDFDFD] border border-gray-300 text-[16px] leading-[22px] focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="w-full sm:w-auto h-[45px] px-[24px] bg-[#4470F5] text-white text-[16px] font-bold leading-[22px] rounded-full hover:bg-[#4A82D6] transition-all duration-200">
            SUBMIT
          </button>
        </form>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default SubscribeForm;
