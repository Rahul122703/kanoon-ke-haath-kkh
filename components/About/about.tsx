"use client"

import Image from "next/image"
import { Montserrat } from "next/font/google"
import { useEffect, useState } from 'react'

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export default function AboutSection() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const calculateScale = () => {
      setScale(0.9);
    };
    calculateScale();
  }, []);

  return (
    <div id="about" className="flex flex-col items-center w-full bg-white">
      <div className="w-full relative">
        {/* About content with existing padding */}
        <div className="w-full flex justify-center py-16 md:py-24">
          <div
            className={`relative w-full max-w-[1432px] mx-auto rounded-[21px] p-6 sm:p-8 md:p-12 ${montserrat.className} overflow-hidden`}
            style={{
              background: "linear-gradient(108.18deg, #117A41 13.41%, #6CCC7F 96.04%)",
              aspectRatio: "1432/700",
            }}
          >
            {/* About Us Heading */}
            <h1 className="text-white font-medium text-3xl md:text-4xl lg:text-[64px] leading-tight md:leading-[65.63px] tracking-tight ml-4 md:ml-8">
              About Us
            </h1>

            {/* Content Section */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-[60px] mt-8 md:mt-[40px] md:ml-[30px] lg:ml-[60px]">
              {/* Image */}
              <div className="w-full max-w-[300px] md:max-w-[350px] lg:max-w-[400px] h-auto aspect-square rounded-[20px] overflow-hidden">
                <Image
                  src="/landingpage/aboutusimage.svg"
                  alt="Discussion among students"
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text Section */}
              <div className="w-full max-w-full md:max-w-[550px] z-10 md:pr-6">
                <h2 className="text-white font-bold text-2xl md:text-[30px] leading-tight md:leading-[36.57px] uppercase tracking-wide">
                  KANOON KE HAATH
                </h2>

                {/* Horizontal Line */}
                <div className="w-full h-[2px] bg-white mt-2 mb-6"></div>

                <p
                  className="text-white text-base sm:text-lg md:text-xl lg:text-[22px] leading-tight md:leading-[30.48px] mt-4"
                  style={{
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                  }}
                >
                  We provide legal knowledge in over 11+ languages. We simplify articles, legal acts, judgments, and case
                  studies to help you understand the law. We aim to break language barriers and make legal information
                  easy to understand for everyone. Whether you're a student, professional, or a curious learner, we offer
                  comprehensive legal resources.
                </p>

                {/* Learn More Button - FIXED with higher z-index */}
                <button
                  className="relative mt-8 bg-[#056F39] text-white px-8 py-3 rounded-full hover:opacity-90 transition-opacity w-auto text-lg font-bold z-20"
                  style={{
                    border: "1px solid rgba(0, 0, 0, 0.25)",
                    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                  }}
                  onClick={() => {
                    // Add your click handler here
                    console.log("Learn More clicked!");
                  }}
                >
                  LEARN MORE
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Orange semi-circle with lower z-index */}
        <div className="absolute bottom-0 right-0 w-[500px] md:w-[650px] lg:w-[900px] h-auto z-5 p-0 m-0">
          <Image
            src="/landingpage/orangesemi.svg"
            alt="Decorative orange semi-circle"
            width={800}
            height={400}
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* Horizontal Line */}
      {/* <div className="w-full h-[1px] bg-[#D9D9D9]"></div> */}
    </div>
  )
}