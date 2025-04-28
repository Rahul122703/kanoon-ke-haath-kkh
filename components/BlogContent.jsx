"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { QuillDeltaToHtmlConverter } from "quill-delta-to-html";

export default function BlogPage({ chapters }) {
  const [activeChapter, setActiveChapter] = useState(chapters[0]?.chapter || 1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sidebarRef = useRef(null);
  const iframeRef = useRef(null);
  const navbarHeight = 80;

  // Update iframe content with blog chapters
  useEffect(() => {
    if (iframeRef.current && chapters.length > 0) {
      const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
      doc.open();
      doc.write(`
        <html>
          <head>
            <style>
              body { font-family: sans-serif; padding: 20px; }
              h2 { font-size: 24px; margin-bottom: 16px; }
              p { margin-bottom: 16px; }
            </style>
          </head>
          <body>
            ${chapters.map((chapter) => `
              <h2>Chapter ${chapter.chapter}</h2>
              ${convertDeltaToHTML(chapter.content)}
            `).join('')}
          </body>
        </html>
      `);
      doc.close();
    }
  }, [chapters]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToChapter = (index) => {
    const iframe = iframeRef.current;
    if (iframe && iframe.contentWindow) {
      const chapterElements = iframe.contentWindow.document.querySelectorAll("h2");
      if (chapterElements[index]) {
        const y = chapterElements[index].offsetTop;
        iframe.contentWindow.scrollTo({
          top: y - navbarHeight,
          behavior: "smooth",
        });
      }
    }
  };

  // Convert Delta content to HTML
  const convertDeltaToHTML = (delta) => {
    try {
      const converter = new QuillDeltaToHtmlConverter(delta.ops, {});
      return converter.convert();
    } catch (error) {
      console.error("Error converting delta to HTML:", error);
      return "<p>Invalid content</p>";
    }
  };

  console.log("Chapters:", chapters);

  return (
    <div className="flex flex-col justify-center items-center mx-auto max-w-6xl mt-10 border border-none">
      <div className="flex mx-auto mt-10 border border-none w-full">
        <div className="w-3/4 border border-none">
          {/* 🛡 Blog Content inside iframe */}
          <iframe
            ref={iframeRef}
            style={{ width: "100%", height: "1200px", border: "none" }}
            sandbox="allow-same-origin"
            className="notranslate"
            translate="no"
          />
        </div>

        {/* Sidebar */}
        <div className="w-auto border border-none" ref={sidebarRef}>
          <div className="border border-none sticky top-20 p-4 rounded-lg">
            <div className="border border-none flex flex-row h-auto">
              <div className="w-[2.5%] relative rounded-xl overflow-hidden bg-gray-400">
                <div
                  className="absolute top-0 w-full bg-black transition-all"
                  style={{ height: `${scrollProgress}%` }}
                ></div>
              </div>
              <ul className="ml-2 flex flex-col justify-center">
                {chapters.map((chapter, index) => (
                  <li
                    key={chapter.chapter}
                    className={`p-2 cursor-pointer transition-all ${
                      activeChapter === chapter.chapter
                        ? "font-bold"
                        : "font-normal"
                    }`}
                    onClick={() => scrollToChapter(index)}
                  >
                    Chapter {chapter.chapter}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col border border-none py-6 pl-3">
              <div className="border border-none capitalize font-bold">
                Share
              </div>
              <hr className="flex-1 border-t-1 border-gray-400 w-[7.5rem] my-2" />
              <div className="flex flex-row border border-none">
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
            </div>

            <div className="bg-blue-600 text-white font-bold uppercase rounded-2xl px-4 py-2 text-center mt-10">
              download
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-600 text-white rounded-xl p-4 w-full max-w-[740px] m-auto mt-6">
        <span className="font-bold">Disclaimer</span>
        <br />
        The views expressed in this blog do not necessarily align with the views
        of the Vidhi Center for Legal Policy.
      </div>
    </div>
  );
}
