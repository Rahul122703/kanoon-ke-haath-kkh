"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

import { Montserrat } from "@next/font/google";
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Signup = () => {
  return (
    <div
      className={`parent border border-red h-[100vh] w-full flex flex-row justify-center items-center font-montserrat ${montserrat?.className} bg-[#F9FCFF]`}>
      <div className="border border-none m-auto max-w-[95%] h-[80%] rounded-3xl overflow-hidden flex flex-col justify-between bg-[#F9FCFF]">
        <div className="border border-none flex flex-col justify-center items-center rounded-2xl bg-transparent">
          <div className="border border-none">
            <Image
              src="/resources/kkh_logo.png"
              alt="KKH_LOGO"
              width={80}
              height={103}
            />
          </div>
          <div className="border border-none uppercase font-bold text-2xl">
            kanoon ke haath
          </div>
          <div className="border border-none uppercase text-sm">
            a multilingual legal blog
          </div>
        </div>
        <div className="border-[0.1rem] border-[rgba(0,0,0,0.3)] flex flex-row justify-between h-[80%] mt-[3rem]  overflow-hidden rounded-3xl">
          <div className="w-[70%] h-full p-2 pr-0 bg-[#F9FCFF]">
            <div className="border border-none flex flex-col justify-between bg-gradient-to-b from-[#4470F5] to-[#0E2E8F] rounded-2xl overflow-hidden h-full w-full bg-[#F9FCFF]">
              <div className="border border-none text-white font-bold mt-[1rem] ml-[1rem] text-4xl">
                CREATE AN <br />
                ACCOUNT
              </div>
              <div className=" relative top-1">
                <img
                  src="/resources/signup_page_shape.svg"
                  alt="KKH_LOGO"
                  className="object-cover "
                />
              </div>
            </div>
          </div>
          <div className="border border-none flex flex-col items-center justify-evenly h-[80%] w-[70%] mt-[2.5rem] m-6">
            <form
              action=""
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col items-center justify-evenly px-3 border border-none h-full w-full">
              <input
                type="text"
                placeholder="User Name"
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="capitalize w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <label>
                <input type="checkbox" />
                <span style={{ fontSize: "0.7rem", marginLeft: "0.25rem" }}>
                  I agree to terms of service and privacy policy
                </span>
              </label>
              <button
                type="submit"
                className="bg-[#4470F5] text-white font-bold uppercase py-1 px-28 rounded-2xl">
                Submit
              </button>
              <div className="border border-none capitalize font-bold mt-[1rem] flex items-center justify-center w-full">
                <hr className="border-t-1 border-[rgba(0,0,0,0.3)] w-20" />
                <div className="mx-4 flex flex-row text-sm">
                  or register with
                </div>
                <hr className="border-t-1 border-[rgba(0,0,0,0.3)] w-20" />
              </div>

              <Image
                src="/resources/google_signup_page.png"
                alt="KKH_LOGO"
                width={70}
                height={103}
              />
              <div className="border border-none text-sm">
                Already have an account
                <span className="text-blue-500 underline ml-1">
                  <Link href="/signin">Login here</Link>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
