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
  const [active, setActive] = useState(5);

  useEffect(() => {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "googtrans=/en/en; path=/;";
  
    const addGoogleTranslateScript = () => {
      if (typeof window !== "undefined" && !window.googleTranslateElementInit) {
        (window as any).googleTranslateElementInit = () => {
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
  }, []);

  // remove google translate icon and iframe
  // useEffect(() => {
  //   const observer = new MutationObserver(() => {
  //     const icon = document.querySelector('.goog-te-gadget-icon');
  //     if (icon) icon.remove();
  
  //     const frame = document.querySelector('iframe.skiptranslate');
  //     if (frame) frame.remove();
  //   });
  
  //   observer.observe(document.body, {
  //     childList: true,
  //     subtree: true,
  //   });
  
  //   return () => observer.disconnect();
  // }, []);
  

  const handleLanguageChange = (langCode: string, index: number) => {
    setActive(index);

    // If the user is trying to translate to English, just reload the page instead of using google translate
    if (langCode === "en") {
      // Clear google translate cookies and reload page
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      window.location.reload(); 
      return;
    }
    const tryChangingLang = () => {
      const googleFrame = document.querySelector(".goog-te-combo") as HTMLSelectElement;
      if (googleFrame) {
        googleFrame.value = langCode;
        googleFrame.dispatchEvent(new Event("change"));
      } else {
        setTimeout(tryChangingLang, 100);
      }
    };
    tryChangingLang();
  };

  return (
  <div className="notranslate">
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
              <span className={`text-lg font-medium ${index === active ? "text-white" : "text-black-500"}`}>
                {lang.languageNameInEnglish}
              </span>
              {lang.nativeScript && (
                <>
                  {" | "}
                  <span className={`font-semibold ${index === active ? "text-white" : "text-black-500"}`}>
                    {lang.nativeScript}
                  </span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  );
};

export default LanguageButtons;