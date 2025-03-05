"use client";

import Carousel from "./carousel/carousel";
import imageData from "./carousel/imageData";
import { useRef, useEffect, useState } from "react";

import { Montserrat } from "@next/font/google";

import { useGlobalContext } from "../context";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

function Hero() {
  const carouselElement = useRef(null);
  const [carouselHeight, setCarouselHeight] = useState(null);
  const [carouselWidth, setCarouselWidth] = useState(null);
  const { setIsDropdownOpen } = useGlobalContext();

  useEffect(() => {
    if (carouselElement.current) {
      const handleResize = () => {
        const { height, width } =
          carouselElement.current.getBoundingClientRect();
        setCarouselHeight(height);
        setCarouselWidth(width);
      };

      handleResize();

      window.addEventListener("resize", handleResize);

      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }
  }, []);

  return (
    <div
      className={`font-montserrat w-full flex flex-col items-center border border-none  mt-[5.5rem] transform translate-x-1/50 ${montserrat.className}`}
      onMouseOver={() => setIsDropdownOpen((prev) => null)}>
      <div className="font-normal mt-4">A MULTILINGUAL LEGAL BLOG</div>

      <div className="flex flex-row border border-none w-full mt-4 flex-1 h-[35rem]">
        <div className="left-container border bg-blue-700 w-[40%] rounded-tr-3xl rounded-br-3xl text-white bg-gradient-to-b from-[#6197ED] to-[#151FA1] box-border relative ">
          <div className="flex flex-col text-left absolute bottom-0 right-0 p-4 border border-none">
            <div className="large-text font-bold text-5xl inline">
              KANOON KE <br />
              HAATH
            </div>
            <div className="text-2xl">
              Bridging laws across <br />
              languages
            </div>
          </div>
        </div>
        <div
          className="overflow-hidden flex-1 border border-none "
          ref={carouselElement}>
          <Carousel autoSlide={true}>
            {imageData.map((s, index) => (
              // <div
              //   key={index}
              //   className="w-full h-full flex-shrink-0 flex items-center justify-center">
              //   <img
              //     src={s}
              //     className="object-cover h-[38rem] w-full rounded-3xl"
              //     alt={`carousel-slide-${index}`}
              //   />
              // </div>
              <div
                key={index}
                className="w-full h-full phone-height-carousel flex-shrink-0 flex items-center justify-center z-1">
                <video
                  className="object-cover h-[38rem] w-full rounded-3xl z-1"
                  autoPlay
                  muted
                  loop>
                  <source src={s} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </Carousel>
        </div>
      </div>

      {/* Semi-circle shape */}
      <img
        src="/resources/landingpage/semi-ring.svg"
        alt=""
        className="absolute bottom-[-5%] right-[0%] "
      />
    </div>
  );
}

export default Hero;
