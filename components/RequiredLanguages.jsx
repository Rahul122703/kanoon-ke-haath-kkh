import React, { useState } from "react";

const RequiredLanguages = ({ languages, setCurrentLang }) => {
  const [selectedButton, setSelectedButton] = useState({
    number: 0,
    language: "english",
  });

  const languageNameToCode = {
    english: "en",
    hindi: "hi",
    gujarati: "gu",
    bengali: "bn",
    tamil: "ta",
    punjabi: "pn",
  };

  return (
    <div className="flex flex-col border border-none w-full m-auto bg-gray-200">
      <div className="max-w-[1230px] w-full m-auto border border-none my-4">
        <div className="text-xl text-bold">Select the required language</div>
        <hr className="flex-1 border-t-1 border-gray-400  mt-1 mb-3 w-[150px]" />
        <ul className="border border-none flex flex-row flex-wrap justify-between items-center">
          {languages.map((currentItem, index) => {
            return (
              <button
                className={`inline-block px-16 py-1 text-sm font-semibold text-black border border-gray-500 rounded-full capitalize border-t-1 my-1 ${
                  index === selectedButton.number
                    ? `bg-gray-300`
                    : `bg-gray-200`
                }`}
                key={index}
                onClick={() => {
                  const langCode =
                    languageNameToCode[currentItem.toLowerCase()] || "en";
                  setCurrentLang(langCode);

                  setSelectedButton({
                    number: index,
                    language: currentItem,
                  });
                  console.log(selectedButton);
                }}>
                {currentItem}
              </button>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default RequiredLanguages;
