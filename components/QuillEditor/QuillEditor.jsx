"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";

export default function ChapterEditor() {
  const [chapters, setChapters] = useState([{ chapter: 1, content: "" }]);
  const editorRefs = useRef([]);
  const [quillInstances, setQuillInstances] = useState([]);

  useEffect(() => {
    const initEditors = async () => {
      const Quill = (await import("quill")).default;

      const instances = chapters.map((_, index) => {
        if (!editorRefs.current[index]) return null;

        const quill = new Quill(editorRefs.current[index], {
          theme: "snow",
          modules: {
            toolbar: {
              container: [
                [{ font: [] }, { size: [] }],
                ["bold", "italic", "underline", "strike"],
                [{ color: [] }, { background: [] }],
                [{ script: "super" }, { script: "sub" }],
                [{ header: 1 }, { header: 2 }],
                ["blockquote", "code-block"],
                [{ list: "ordered" }, { list: "bullet" }],
                [{ indent: "-1" }, { indent: "+1" }],
                [{ align: [] }, { direction: "rtl" }],
                ["link", "image", "video", "formula"],
                ["clean"],
              ],
              handlers: {
                image: () => imageHandler(quill),
              },
            },
          },
        });

        return quill;
      });

      setQuillInstances(instances);
    };

    initEditors();
  }, [chapters.length]);

   // Image Upload Handler for Cloudinary
   const imageHandler = async (quill) => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "your_upload_preset"); // Replace with your Cloudinary preset
      formData.append("cloud_name", "your_cloud_name"); // Replace with your Cloudinary cloud name

      try {
        const response = await fetch(
          "/api/v1/image-upload", // Replace with your Cloudinary endpoint
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await response.json();
        const imageUrl = data.secure_url;

        // Insert uploaded image into Quill editor
        const range = quill.getSelection();
        quill.insertEmbed(range.index, "image", imageUrl);
      } catch (error) {
        console.error("Image upload failed:", error);
      }
    };
  };

  const addChapter = () => {
    const nextChapterNumber = chapters.length + 1;
    setChapters((prev) => [
      ...prev,
      { chapter: nextChapterNumber, content: "" },
    ]);
  };

  const handleSubmit = () => {
    const postedData = chapters.map((chapter, index) => ({
      chapter: chapter.chapter.toString(),
      content: quillInstances[index]?.getContents() || {},
    }));

    console.log("Delta JSON Chapter Data:", postedData);
    localStorage.setItem("blogChapters", JSON.stringify(postedData));
    window.location.href = "/blog";
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Blog Chapters
        </h1>

        {chapters.map((chapter, index) => (
          <div
            key={index}
            className="mb-8 bg-gray-50 p-4 border border-gray-300 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">
              Chapter {chapter.chapter}
            </h2>
            <div
              ref={(el) => (editorRefs.current[index] = el)}
              className="min-h-[200px] bg-white border border-gray-300 rounded-md"
            />
          </div>
        ))}

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={addChapter}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-md transition duration-200">
            + Add Chapter
          </button>
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md transition duration-200">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
