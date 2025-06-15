"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import { QuillDeltaToHtmlConverter } from "quill-delta-to-html"; //used this library to render the json ejected data.

import { toast } from "react-toastify";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  WhatsappIcon,
} from "react-share";

import { FaXTwitter } from "react-icons/fa6";

import { ToastContainer } from "react-toastify";

export default function BlogPage({ chapters, blogTitle }) {
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.chapter || 1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const chapterRefs = useRef([]);
  const sidebarRef = useRef(null);
  const navbarHeight = 80;
  useEffect(() => {
    chapterRefs.current = chapterRefs.current.slice(0, chapters.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.dataset.chapter);
          }
        });
      },
      { threshold: 0.5 }
    );

    chapterRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      chapterRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [chapters]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToChapter = (index) => {
    const element = chapterRefs.current[index];
    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navbarHeight,
        behavior: "smooth",
      });
    }
  };

  const convertDeltaToHTML = (delta) => {
    try {
      const converter = new QuillDeltaToHtmlConverter(delta.ops, {});
      return converter.convert();
    } catch (error) {
      console.error("Error converting delta to HTML:", error);
      return "<p>Invalid content</p>";
    }
  };

  // console.log("Chapters:", chapters);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!", {
      position: "top-right",
      autoClose: 2000,
    });
  };

  return (
    <div className="flex flex-col justify-center items-center mx-auto max-w-6xl mt-10 border border-none">
      <div className="flex mx-auto mt-10 border border-none w-full">
        <div className="w-3/4 border border-none">
          {chapters.map((chapter, index) => (
            <section
              key={chapter.chapter}
              ref={(el) => (chapterRefs.current[index] = el)}
              data-chapter={chapter.chapter}
              className="mb-10 p-6 bg-white rounded-lg">
              <h2 className="text-2xl font-bold mb-4">
                Chapter {chapter.chapter}
              </h2>
              <div
                className="text-gray-700 space-y-4 text-justify"
                dangerouslySetInnerHTML={{
                  //used this method to render the delta format of the ejection
                  __html: convertDeltaToHTML(chapter.content),
                }}
              />
            </section>
          ))}
        </div>

        <div className="w-auto border border-none" ref={sidebarRef}>
          <div className="border border-none sticky top-20 p-4 rounded-lg">
            <div className="border border-none flex flex-row h-auto">
              <div className="w-[2.5%] relative rounded-xl overflow-hidden bg-gray-400">
                <div
                  className="absolute top-0 w-full bg-black transition-all"
                  style={{ height: `${scrollProgress}%` }}></div>
              </div>
              <div className="notranslate">
                <ul className="ml-2 flex flex-col justify-center">
                  {chapters.map((chapter, index) => (
                    <li
                      key={chapter.chapter}
                      className={`p-2 cursor-pointer transition-all ${
                        activeChapter === chapter.chapter
                          ? "font-bold"
                          : "font-normal"
                      }`}
                      onClick={() => scrollToChapter(index)}>
                      Chapter {chapter.chapter}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* <div className="flex flex-col border border-none py-6 pl-3">
              <div className="border border-none capitalize font-bold">
                Share
              </div>
              <hr className="flex-1 border-t-1 border-gray-400 w-[7.5rem] my-2" />
              <div className="flex flex-row border border-none"> social icons
                <Image
                  src="/resources/blogpage/bloghero/facebook.svg"
                  alt="facebook"
                  width={30}
                  height={40}
                  className="mr-4"
                />
                <Image
                  src="/resources/blogpage/bloghero/twitter.svg"
                  alt="twitter"
                  width={30}
                  height={40}
                  className="mr-4"
                />
                <Image
                  src="/resources/blogpage/bloghero/youtube.svg"
                  alt="youtube"
                  width={30}
                  height={40}
                  className="mr-4"
                />
              </div>
            </div> */}
            <div className="flex flex-col border border-none py-6 pl-3">
              <div className="border border-none capitalize font-bold">
                Share
              </div>
              <hr className="flex-1 border-t-1 border-gray-400 w-[7.5rem] my-2" />

              <button
                onClick={handleCopyLink}
                className="bg-black text-white px-4 py-2 rounded-xl font-semibold hover:bg-gray-800 transition-all w-fit mb-4">
                Copy Link
              </button>

              <div className="flex gap-4">
                <div className="flex gap-4">
                  <FacebookShareButton
                    url={window.location.href}
                    htmlTitle="Share on Facebook"
                    hashtag={`${blogTitle}`}>
                    <FacebookIcon size={32} round />
                  </FacebookShareButton>

                  <TwitterShareButton
                    url={window.location.href}
                    htmlTitle="Share on Twitter"
                    title={blogTitle}>
                    <FaXTwitter
                      size={32}
                      className="rounded-full bg-[#1DA1F2] text-white p-1"
                    />
                  </TwitterShareButton>

                  <WhatsappShareButton
                    url={window.location.href}
                    htmlTitle="Share on WhatsApp"
                    title={blogTitle}>
                    <WhatsappIcon size={32} round />
                  </WhatsappShareButton>
                </div>
              </div>
            </div>

            {/* <div className="bg-blue-600 text-white font-bold uppercase rounded-2xl px-4 py-2 text-center mt-10">
              download
            </div> */}
          </div>
        </div>
      </div>

      <div className="bg-blue-600 text-white rounded-xl p-4 w-full max-w-[740px] m-auto my-6">
        <span className="font-bold">Disclaimer</span>
        <br />
        The views expressed in this blog do not necessarily align with the views
        of the Vidhi Center for Legal Policy.
      </div>
      <ToastContainer />
    </div>
  );
}
