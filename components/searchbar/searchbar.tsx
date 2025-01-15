import React from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
  return (
    <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm w-full max-w-[70%] mx-auto border border-grey-300 ml-[3%]">
      <FiSearch className="text-gray-500 text-xl" />
      <input
        type="text"
        placeholder="Search"
        className="bg-white outline-none text-gray-700 ml-3 flex-grow"
      />
    </div>
  );
};

export default SearchBar;
