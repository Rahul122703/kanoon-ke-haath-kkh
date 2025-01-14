import React from "react";
import languageData from "./languageData";

import { Montserrat } from "@next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const LanguageButtons = ({ active }) => {
  return (
    <div
      className={`flex items-center justify-center border border-none mt-[3rem] font-montserrat ${montserrat.className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4  2xl:grid-cols-4 gap-4 p-4">
        {languageData.map((lang, index) => (
          <div
            key={index}
            className={`relative flex items-center justify-center rounded-full ${
              index === active - 1 ? "" : "p-[2px]"
            }`}
            style={{
              background:
                index === active - 1
                  ? "#4470F5"
                  : "linear-gradient(#6096EC, #1722A3)",
            }}>
            <div
              className={`rounded-full px-4 py-2 w-full text-center ${
                index === active - 1 ? "bg-[#4470F5] text-white" : "bg-white"
              }`}>
              <span
                className={`text-lg font-medium ${
                  index === active - 1 ? "text-white" : "text-black-500"
                }`}>
                {lang.languageNameInEnglish}
              </span>
              {lang.nativeScript && (
                <>
                  {" | "}
                  <span
                    className={`font-semibold ${
                      index === active - 1 ? "text-white" : "text-black-500"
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
