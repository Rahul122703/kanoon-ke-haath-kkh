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
  const [error, setError] = useState(""); // <-- email error state
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate email before submit
    if (!email.trim()) {
      setError("Email is required");
      return;
    } else if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setError(""); // clear error if valid
    setIsSubmitting(true);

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
      } else {
        toast.error(data.error || "Failed to subscribe.");
      }
    } catch (error) {
      toast.error("Something went wrong. Try again later.");
      console.error("Frontend: Network error", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError(""); // clear error when typing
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
          className="flex flex-col sm:flex-row items-center w-full md:w-auto gap-4 sm:gap-[12px]"
          noValidate>
          <div className="w-full sm:w-[280px] flex flex-col">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email"
              className={`h-[45px] px-5 py-2 rounded-full bg-[#FDFDFD] border text-[16px] leading-[22px] focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error ? "border-red-500" : "border-gray-300"
              }`}
              required
            />
            {error && (
              <span className="text-red-500 text-sm mt-1 font-montserrat">
                {error}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex items-center justify-center w-full sm:w-auto h-[45px] px-[24px] ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#4470F5] hover:bg-blue-700"
            } text-white text-[16px] font-bold leading-[22px] rounded-full shadow-md transition uppercase min-w-[120px]`}>
            {isSubmitting ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                Sending...
              </div>
            ) : (
              "SUBMIT"
            )}
          </button>
        </form>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
};

export default SubscribeForm;
