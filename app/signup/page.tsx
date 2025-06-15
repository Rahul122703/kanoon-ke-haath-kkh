"use client";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Montserrat } from "next/font/google";
import { toast } from "react-toastify";
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Signup = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [hashedOtp, setHashedOtp] = useState("");
  const [expiresAt, setExpiresAt] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const router = useRouter();

  // Register
  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();
    const trimmedConfirmPassword = confirmPassword.trim();

    if (!isVerified) {
      toast.info(
        "Email verification required. Please verify your email before proceeding."
      );
      return;
    }

    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedPassword ||
      !trimmedConfirmPassword
    ) {
      toast.error(
        "Please complete all required fields to create your account."
      );
      return;
    }

    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // if (!emailRegex.test(trimmedEmail)) {
    //   alert("Please enter a valid email address.");
    //   return;
    // }

    // const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    // if (!passwordRegex.test(trimmedPassword)) {
    //   alert("Password must be at least 8 characters long and include a number and special character.");
    //   return;
    // }

    if (trimmedPassword !== trimmedConfirmPassword) {
      toast.error(
        "Password mismatch. Please ensure both passwords are identical."
      );
      return;
    }

    try {
      const response = await fetch("/api/v1/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          password: trimmedPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.error?.includes("already exists")) {
          toast.error(
            "This email is already registered. Please use a different email or try logging in."
          );
        } else {
          toast.error(
            `Registration failed: ${data.error || "Please try again later"}`
          );
        }
        return;
      }

      const result = await signIn("credentials", {
        redirect: false,
        callbackUrl: "/information",
        username: trimmedName,
        password: trimmedPassword,
      });

      if (result?.error) {
        toast.error(
          "Account created successfully, but automatic login failed. Please try logging in manually."
        );
        router.push("/signin");
        return;
      }

      toast.success(
        "Welcome to Kanoon Ke Haath! Your account has been created successfully."
      );
      router.push("/information");
      //window.location.href = "/#";
    } catch (error) {
      console.error("Error during registration:", error);
      toast.error(
        "Connection error. Please check your internet and try again."
      );
    }
  };

  // Send OTP
  const handleSendOtp = async () => {
    if (!email || !email.includes("@")) {
      toast.error(
        "Please enter a valid email address to receive the verification code."
      );
      return;
    }

    if (hashedOtp && expiresAt) {
      console.log(hashedOtp, expiresAt);
      const expiryTime = new Date(expiresAt);
      const currentTime = new Date();

      if (currentTime < expiryTime) {
        const minutesRemaining = Math.round(
          (expiryTime.getTime() - currentTime.getTime()) / 60000
        );
        toast.info(
          `A verification code has already been sent. You can request a new code in ${minutesRemaining} minute(s).`
        );
        return;
      }
    }

    try {
      const response = await fetch("/api/v1/verify-email/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        const data = await response.json();
        setHashedOtp(data.hashedOtp);
        setExpiresAt(data.expiresAt);
        setOtpSent(true);
        toast.success(
          "Verification code sent! Please check your email inbox and spam folder."
        );
      } else {
        toast.error(
          "Unable to send verification code. Please check your email address and try again."
        );
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error(
        "Connection error while sending verification code. Please try again later."
      );
    }
  };

  // Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) {
      toast.info("Please enter the verification code sent to your email.");
      return;
    }

    const response = await fetch("/api/v1/verify-email/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        otp,
        hashedOtp,
        expiresAt,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setIsVerified(true);
      toast.success(
        "Email verified successfully! You can now complete your registration."
      );
    } else {
      if (data.error?.includes("expired")) {
        toast.error(
          "Verification code has expired. Please request a new code."
        );
      } else {
        toast.error(
          data.error || "Invalid verification code. Please check and try again."
        );
      }
    }
  };

  return (
    <div
      className={`parent border border-red h-[100vh] w-full flex flex-row justify-center items-center font-montserrat ${montserrat?.className} bg-[#F9FCFF]`}>
      <div className="border border-none m-auto max-w-[95%] h-[80%] rounded-3xl overflow-hidden flex flex-col justify-between bg-[#F9FCFF]">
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
        <div className="border-[0.1rem] border-[rgba(0,0,0,0.3)] flex flex-row justify-between h-[80%] mt-[3rem]  overflow-hidden rounded-3xl">
          <div className="w-[70%] h-full p-2 pr-0 bg-[#F9FCFF]">
            <div className="border border-none flex flex-col justify-between bg-gradient-to-b from-[#4470F5] to-[#0E2E8F] rounded-2xl overflow-hidden h-full w-full bg-[#F9FCFF]">
              <div className="border border-none text-white font-bold mt-[1rem] ml-[1rem] text-4xl">
                CREATE AN <br />
                ACCOUNT
              </div>
              <div className=" relative top-1">
                <img
                  src="/resources/authentication/signup_page_shape.svg"
                  alt="signup_page_shape"
                  className="object-cover "
                />
              </div>
            </div>
          </div>
          <div className="border border-none flex flex-col items-center justify-evenly h-[80%] w-[70%] mt-[2.5rem] m-6">
            <form
              action=""
              onSubmit={handleSubmit}
              className="flex flex-col items-center justify-evenly px-3 border border-none h-full w-full">
              <input
                type="text"
                placeholder="Name"
                onChange={(e) => setName(e.target.value)}
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />
              <div className="border border-none flex flex-row justify-between w-full relative">
                <input
                  type={showPassword1 ? "text" : "password"}
                  placeholder="Password" //123
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
                />
                <button
                  type="button"
                  className="border border-none absolute right-2"
                  onClick={() =>
                    setShowPassword1((currentStateValue) => !currentStateValue)
                  }>
                  {showPassword1 ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              <div className="border border-none flex flex-row justify-between w-full relative">
                <input
                  type={showPassword2 ? "text" : "password"}
                  placeholder="Confirm password" //123
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
                />
                <button
                  type="button"
                  className="border border-none absolute right-2"
                  onClick={() =>
                    setShowPassword2((currentStateValue) => !currentStateValue)
                  }>
                  {showPassword2 ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              />

              {isVerified ? (
                <p style={{ color: "green" }}>Email Verified ✅</p>
              ) : (
                <>
                  {otpSent ? (
                    <>
                      <div className="w-full mt-4">
                        <input
                          type="text"
                          placeholder="Enter OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          className="w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          className="bg-[#4470F5] text-white font-bold uppercase py-1 px-28 rounded-2xl">
                          Verify OTP
                        </button>
                      </div>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="bg-[#4470F5] text-white font-bold uppercase py-1 px-28 rounded-2xl">
                      Send OTP
                    </button>
                  )}
                </>
              )}

              {/* <input
                type="tel"
                placeholder="Phone Number"
                className="capitalize w-full border-b border-[rgba(0,0,0,0.3)] text-gray-500 focus:outline-none focus:border-black focus:ring-0 placeholder:text-gray-500 mb-[1rem]"
              /> */}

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
                src="/resources/authentication/google_signup_page.png"
                alt="KKH_LOGO"
                width={70}
                height={103}
                style={{ cursor: "pointer" }}
                onClick={() => signIn("google", { callbackUrl: "/information" })}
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
