import React from "react";

const RequiredLanguages = ({ languages }) => {
  console.log("here", languages);

  return (
    <div className="flex flex-col border border-none w-full m-auto bg-gray-200">
      <div className="max-w-[1230px] w-full m-auto border border-none my-4">
        <div className="text-xl text-bold">Select the required language</div>
        <hr className="flex-1 border-t-1 border-gray-400  mt-1 mb-3 w-[100px]" />
        <ul className="border border-none flex flex-row justify-between items-center">
          {languages.map((currentItem, index) => {
            return (
              <li
                className="inline-block px-16 py-1 text-sm font-semibold text-black border border-gray-500 bg-gray-200 rounded-full capitalize border-t-1"
                key={index}>
                {currentItem}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default RequiredLanguages;
