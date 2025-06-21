"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";
import { toast } from "react-toastify";
import { IoArrowBack } from "react-icons/io5";
import Link from "next/link";
import { RxCrossCircled } from "react-icons/rx";

export default function TranslationEditor({ blogId }) {
  const [chapters, setChapters] = useState([{ chapter: 1, content: null }]);
  const [quill, setQuill] = useState(null);
  const editorRef = useRef(null);
  const [title, setTitle] = useState("");
  const [languageCode, setLanguageCode] = useState("en");
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const loadEditor = async () => {
      if (!editorRef.current) return;
      const Quill = (await import("quill")).default;
      const q = new Quill(editorRef.current, {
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
      setQuill(q);
    };
    loadEditor();
  }, []);

  useEffect(() => {
    if (!quill) return;
    quill.setContents(chapters[activeTab].content || []);
  }, [activeTab, quill]);

  const saveCurrentContent = () => {
    if (!quill) return;
    setChapters((prev) => {
      const updated = [...prev];
      updated[activeTab].content = quill.getContents();
      return updated;
    });
  };

  const addChapter = () => {
    saveCurrentContent();
    setChapters((prev) => [
      ...prev,
      { chapter: prev.length + 1, content: null },
    ]);
    setActiveTab(chapters.length);
  };

  const deleteChapter = (index) => {
    if (chapters.length === 1) {
      toast.warn("At least one chapter is required.");
      return;
    }

    saveCurrentContent();
    setChapters((prev) => {
      const updated = prev.filter((_, i) => i !== index);
      return updated.map((ch, idx) => ({
        ...ch,
        chapter: idx + 1,
      }));
    });

    setActiveTab((prev) => {
      if (index === prev && index > 0) return prev - 1;
      if (index < prev) return prev - 1;
      return 0;
    });
  };

  const handleSubmit = async () => {
    const latestDelta = quill.getContents();
    const updatedChapters = chapters.map((ch, idx) =>
      idx === activeTab ? { chapter: ch.chapter, content: latestDelta } : ch
    );

    const translationPayload = {
      language_code: languageCode,
      title,
      content: updatedChapters.map((ch) => ({
        chapter: ch.chapter.toString(),
        content: ch.content || {},
      })),
    };
    console.log("translationPayload");
    console.log(translationPayload);
    try {
      const res = await fetch(`/api/v1/blogs/${blogId}/translations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(translationPayload),
      });

      const result = await res.json();

      if (res.ok) {
        toast.success("Translation submitted successfully!");
        setTitle("");
        setLanguageCode("en");
        setChapters([{ chapter: 1, content: null }]);
        quill.setContents([]);
        setActiveTab(0);
      } else {
        console.error("Submission failed:", result);
        toast.error("Failed to submit translation");
      }
    } catch (error) {
      console.error("Error submitting translation:", error);
      toast.error("Error submitting translation");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-10">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6 space-y-6">
        <div className="flex justify-between items-center">
          <Link href="/" passHref>
            <span className="flex items-center text-blue-600 hover:underline cursor-pointer">
              <IoArrowBack className="mr-1 w-5 h-5" /> Back
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Translation</h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded w-full"
            placeholder="Translated Blog Title"
          />
          <select
            id="language"
            value={languageCode}
            onChange={(e) => setLanguageCode(e.target.value)}
            className="border p-2 rounded w-full">
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="gu">Gujarati</option>
            <option value="bn">Bengali</option>
            <option value="ta">Tamil</option>
            <option value="pn">Punjabi</option>
          </select>
        </div>

        <div className="overflow-x-auto p-3 border border-none">
          <div className="flex space-x-2 border-b">
            {chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => {
                  saveCurrentContent();
                  setActiveTab(idx);
                }}
                className={`relative px-4 py-2 text-sm rounded-t-md focus:outline-none ${
                  idx === activeTab
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}>
                Chapter {ch.chapter}
                <RxCrossCircled
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteChapter(idx);
                  }}
                  className="border border-none absolute top-[-3px] left-[-3px] bg-red-500 text-white rounded-full cursor-pointer w-4 h-4"
                />
              </button>
            ))}
            <button
              onClick={addChapter}
              className="ml-auto px-4 py-2 text-sm text-green-600 hover:text-green-800">
              + Add Chapter
            </button>
          </div>
        </div>

        <div className="border p-3 rounded min-h-[200px] bg-white">
          <div ref={editorRef} className="min-h-[200px]" />
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow-md">
            Submit Translation
          </button>
        </div>
      </div>
    </div>
  );
}
