import React from "react";

const LanguageSlider = () => {
  return (
    <div className="relative border border-none  h-[25rem] mt-[3rem] font-montserrat overflow-hidden">
      <div className="absolute top-0 left-0 w-[200vw] h-full bg-[url('/resources/landingpage/languageSlider.png')] bg-repeat-x z-[-1] animate-slide" />
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-center text-5xl font-normal text-black">
          Support to
          <span className="mx-2 text-transparent bg-gradient-to-r from-[#6699F2] to-[#121A9F] bg-clip-text font-bold">
            11+
          </span>
          <br />
          Indian languages
        </p>
      </div>
    </div>
  );
};

export default LanguageSlider;
