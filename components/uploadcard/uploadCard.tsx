"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { title } from "process";
import { Content } from "@next/font/google";

const handleUpload = async () => {
  const response = await fetch("/api/uploadblog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content}),
  });

  const data = await response.json();
  if (response.ok) {
      alert("Blog uploaded successfully!");
  } else {
      alert(data.error || "Failed to upload blog.");
  }
};

const UploadCard = () => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="border border-gray-500 w-[50rem] p-4 rounded-xl shadow-lg  mx-auto flex flex-col justify-between bg-white mb-16">
      <div className="border-[2px] border-dashed border-[#4470F5] flex flex-col justify-center items-center rounded-lg  h-[50%]">
        <Image
          src="/resources/uploadblogpage/upload.svg"
          alt="upload_button"
          width={50}
          height={73}
          className="mt-8"
        />
        <input type="file" ref={fileInputRef} className="hidden" />
        <button
          onClick={handleButtonClick}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-3xl uppercase my-8">
          click on this link
        </button>
      </div>

      <div className="h-[50%] border border-none flex flex-col justify-between text-sm">
        <h2 className="text-xl font-semibold  mt-4 mb-2">Guidelines</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>The submission shall be authored by not more than 2 persons.</li>
          <li>
            The submission shall be made in <strong>.docx/Word </strong>
            document format.
          </li>
          <li>
            Word limit for the submission should be between
            <strong> 1200-1500 words</strong>, which will be preferred.
          </li>
          <li>
            The submission of the author/authors shall be the original work of
            the author and should not be plagiarized.
          </li>
        </ol>
      </div>
    </div>
  );
};

export default UploadCard;
