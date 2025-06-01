"use client";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiEye, FiEyeOff } from "react-icons/fi";

import { Montserrat } from "@next/font/google";
import { toast } from "react-toastify";
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Signin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  // Login
  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      toast.error("Both username and password are required to log in");
      return;
    }

    try {
      const result = await signIn("credentials", {
        redirect: false,
        callbackUrl: "/#",
        username: trimmedUsername,
        password: trimmedPassword,
      });

      if (result?.error) {
        if (result.error.includes("credentials")) {
          toast.error("Invalid username or password. Please try again.");
        } else {
          toast.error("Unable to log in at this time. Please try again later.");
        }
        return;
      }

      toast.success("Welcome back! You've been successfully logged in.");
      router.push("/#");
      //window.location.href = "/#";
    } catch (error) {
      console.error("Error in logging user:", error);
      toast.error(
        "Connection error. Please check your internet and try again."
      );
    }
  };

  return (
    <div
      className={`parent border border-red h-[100vh] w-full flex flex-row justify-center items-center font-montserrat ${montserrat?.className} bg-[#F9FCFF]`}>
      <div className="border border-none m-auto max-w-[95%] h-[80%] rounded-3xl overflow-hidden flex flex-col justify-center items-center bg-[#F9FCFF]">
        <Link href="/">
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
        </Link>
        <div className="border-[0.1rem] border-[rgba(0,0,0,0.3)] flex flex-row justify-between h-[70%] mt-[3rem]  overflow-hidden rounded-3xl">
          <div className="w-[70%] h-full p-2 pr-0 bg-[#F9FCFF]">
            <div className="border border-none flex flex-col justify-between bg-gradient-to-b from-[#4470F5] to-[#0E2E8F] rounded-2xl overflow-hidden h-full w-full bg-[#F9FCFF]">
              <div className="border border-none text-white font-bold mt-[1rem] ml-[1rem] text-4xl uppercase">
                login to <br />
                your <br />
                account
              </div>
              <div className=" relative top-1">
                <img
                  src="/resources/authentication/signin_page_shape.svg"
                  alt="KKH_LOGO"
                  className="object-cover "
                />
              </div>
            </div>
          </div>
          <div className="border border-none  h-[80%] w-[70%] mt-[2.5rem] m-6">
            <div className="border border-none text-black font-semibold mb-[1.5rem] text-3xl capitalize font-montserrat ml-[0.3rem]">
              log in
            </div>
            <form
              action=""
              onSubmit={handleSubmit}
              className="flex flex-col items-center justify-evenly px-3 border border-none h-full w-full">
              <input
                type="text"
                placeholder="User Name"
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <div className="border border-none flex flex-row justify-between w-full relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password" //123
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
                />
                <button
                  type="button"
                  className="border border-none absolute right-2"
                  onClick={() =>
                    setShowPassword((currentStateValue) => !currentStateValue)
                  }>
                  {showPassword ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>

              <button className="bg-[#4470F5] text-white font-bold uppercase py-1 px-28 rounded-2xl">
                Submit
              </button>
              <div className="border border-none capitalize font-bold mt-[1rem] flex items-center justify-center w-full">
                <hr className="border-t-1 border-[rgba(0,0,0,0.3)] w-20" />
                <div className="mx-4 flex flex-row text-sm">or log in with</div>
                <hr className="border-t-1 border-[rgba(0,0,0,0.3)] w-20" />
              </div>

              <Image
                src="/resources/authentication/google_signup_page.png"
                alt="KKH_LOGO"
                width={70}
                height={103}
                style={{ cursor: "pointer" }}
                onClick={() => signIn("google", { callbackUrl: "/#" })}
              />

              <div className="border border-none text-sm mb-5">
                Create a new account
                <span className="text-blue-500 underline ml-1">
                  <Link href="/signup">Click here</Link>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;
