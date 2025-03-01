"use client"

import Image from "next/image"
import { Montserrat } from "next/font/google"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export default function AboutSection() {
  return (
    <div className="flex justify-center w-full py-16 md:py-24">
      <div
        className={`relative w-full max-w-[1432px] mx-auto rounded-[21px] p-4 sm:p-8 md:p-[50px] ${montserrat.className} overflow-hidden`}
        style={{
          background: "linear-gradient(108.18deg, #117A41 13.41%, #6CCC7F 96.04%)",
          aspectRatio: "1432/793"
        }}
      >
        {/* About Us Heading - Kept in original position */}
        <h1
  className="text-white font-bold text-3xl md:text-4xl lg:text-[64px] leading-tight md:leading-[65.63px] tracking-tight mt-4"
  style={{ fontWeight: 500 }}
>
  About Us
</h1>

        
        {/* Content Section - Slightly shifted right */}
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-8 md:gap-[50px] mt-2 md:mt-[40px] md:ml-[120px] lg:ml-[150px]">
          {/* Image */}
          <div className="w-full max-w-[300px] md:max-w-[350px] lg:max-w-[446px] h-auto aspect-square rounded-[20px] overflow-hidden">
            <Image
              src="/landingpage/aboutusimage.svg"
              alt="Discussion among students"
              width={446}
              height={446}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Text Section */}
          <div className="w-full max-w-full md:max-w-[435px]">
            <h2
              className="text-white font-semibold text-2xl md:text-[30px] leading-tight md:leading-[36.57px] uppercase tracking-wide"
              style={{ fontWeight: 700 }}
            >
              KANOON KE HAATH
            </h2>
            
            {/* Underline below heading */}
            <div className="w-full border-t-[2px] border-white mt-2"></div>
            
            <p
              className="text-white text-base sm:text-lg md:text-xl lg:text-[24px] leading-tight md:leading-[30.48px] mt-7"
              style={{
                fontFamily: "Montserrat",
                fontWeight: 500,
                letterSpacing: "-0.05em",
              }}
            >
              We provide legal knowledge in over 11+ languages. We simplify articles, legal acts, judgments, and case
              studies to help you understand the law. We aim to break language barriers and make legal information easy to
              understand for everyone. Whether you're a student, professional, or a curious learner, we offer
              comprehensive legal resources.
            </p>
            
            {/* Learn More Button with New Styling */}
            <button
              className="mt-6 bg-[#056F39] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:opacity-90 transition-opacity w-full sm:w-auto md:w-[273px] h-auto md:h-[73px] text-base sm:text-lg md:text-2xl"
              style={{
                border: "1px solid #00000040",
                fontFamily: "Montserrat",
                fontWeight: 700,
                lineHeight: "24.61px",
                letterSpacing: "0%",
                textAlign: "center",
              }}
            >
              Learn More
            </button>
          </div>
        </div>
        
        {/* Decorative Shape */}
        <div className="absolute right-0 bottom-0 w-full md:w-2/3 lg:w-1/2">
          <Image
            src="/landingpage/semicircle.svg"
            alt="Decorative shape"
            width={967}
            height={269}
            className="w-full h-auto"
            priority
          />
        </div>
      </div>
    </div>
  )
}