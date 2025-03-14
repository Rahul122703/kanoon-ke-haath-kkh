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
            },
          },
        });

        return quill;
      });

      setQuillInstances(instances);
    };

    initEditors();
  }, [chapters.length]);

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
