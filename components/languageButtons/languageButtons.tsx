"use client"
import React, { useEffect } from "react";
import languageData from "./languageData";

import { Montserrat } from "@next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const LanguageButtons = ({ active }) => {
  useEffect(() => {
    const addGoogleTranslateScript = () => {
      const script = document.createElement("script");
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "hi,gu,ta,te,ml,mr,bn,kn,pa,ur", // Customize as needed
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element"
        );
      };
    };

    addGoogleTranslateScript();
  }, []);

  return (
    <div
      className={`flex flex-col items-center justify-center border border-none mt-[3rem] font-montserrat ${montserrat.className}`}>
      
      {/* Google Translate Button */}
      <div id="google_translate_element" className="mb-4"></div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4  2xl:grid-cols-4 gap-4 p-4">
        {languageData.map((lang, index) => (
          <div
            onClick={() => setActive(index)}
            key={index}
            className={`relative flex items-center justify-center rounded-full cursor-pointer ${
              index === active ? "" : "p-[2px]"
            }`}
            style={{
              background:
                index === active
                  ? "#4470F5"
                  : "linear-gradient(#6096EC, #1722A3)",
            }}>
            <div
              className={`rounded-full px-4 py-2 w-full text-center ${
                index === active ? "bg-[#4470F5] text-white" : "bg-white"
              }`}>
              <span
                className={`text-lg font-medium ${
                  index === active ? "text-white" : "text-black-500"
                }`}>
                {lang.languageNameInEnglish}
              </span>
              {lang.nativeScript && (
                <>
                  {" | "}
                  <span
                    className={`font-semibold ${
                      index === active ? "text-white" : "text-black-500"
                    }`}>
                    {lang.nativeScript}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LanguageButtons;
