"use client";

import React, { useEffect, useState } from "react";
import languageData from "./languageData";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

declare global {
  interface Window {
    google?: {
      translate?: {
        TranslateElement: new (options: object, elementId: string) => void;
      };
    };
    googleTranslateElementInit?: () => void;
  }
}

const LanguageButtons = () => {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const addGoogleTranslateScript = () => {
      if (typeof window !== "undefined" && !window.googleTranslateElementInit) {
        window.googleTranslateElementInit = () => {
          if (window.google?.translate?.TranslateElement) {
            new window.google.translate.TranslateElement(
              { pageLanguage: "en" },
              "google_translate_element"
            );
          }
        };
  
        const script = document.createElement("script");
        script.src =
          "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    };
  
    addGoogleTranslateScript();
  
    // Load previously selected language
    const savedLangCode = localStorage.getItem("selectedLangCode");
    const savedLangIndex = localStorage.getItem("selectedLangIndex");
  
    if (savedLangCode && savedLangIndex) {
      setActive(Number(savedLangIndex));
      const interval = setInterval(() => {
        const googleFrame = document.querySelector(".goog-te-combo") as HTMLSelectElement;
        if (googleFrame) {
          googleFrame.value = savedLangCode;
          googleFrame.dispatchEvent(new Event("change"));
          clearInterval(interval);
        }
      }, 500); // Wait for the dropdown to render
    }
  }, []);
  
  const handleLanguageChange = (langCode: string, index: number) => {
    setActive(index);
    localStorage.setItem("selectedLangCode", langCode);
    localStorage.setItem("selectedLangIndex", index.toString());
  
    const googleFrame = document.querySelector(".goog-te-combo") as HTMLSelectElement;
    if (googleFrame) {
      googleFrame.value = langCode;
      googleFrame.dispatchEvent(new Event("change"));
    }
  }; 

  return (
    <div className={`flex flex-col items-center mt-[3rem] font-montserrat ${montserrat.className}`}>
      <div id="google_translate_element" className="hidden"></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4 p-4">
        {languageData.map((lang, index) => (
          <div
            onClick={() => handleLanguageChange(lang.languageCode, index)}
            key={index}
            className={`relative flex items-center justify-center rounded-full cursor-pointer ${
              index === active ? "" : "p-[2px]"
            }`}
            style={{
              background: index === active ? "#4470F5" : "linear-gradient(#6096EC, #1722A3)",
            }}>
            <div
              className={`rounded-full px-4 py-2 w-full text-center ${
                index === active ? "bg-[#4470F5] text-white" : "bg-white"
              }`}>
              <span className={`text-lg font-medium notranslate ${index === active ? "text-white" : "text-black-500"}`}>
                {lang.languageNameInEnglish}
              </span>
              {lang.nativeScript && (
                <>
                  {" | "}
                  <span className={`font-semibold notranslate ${index === active ? "text-white" : "text-black-500"}`}>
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