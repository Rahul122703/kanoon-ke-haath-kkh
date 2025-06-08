"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";
import { toast } from "react-toastify";
import { IoArrowBack } from "react-icons/io5";
import Link from "next/link";

export default function ChapterEditor({ userId }) {
  const [chapters, setChapters] = useState([{ chapter: 1, content: null }]);
  const [quill, setQuill] = useState(null);
  const editorRef = useRef(null);
  const [title, setTitle] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [readingTime, setReadingTime] = useState(0);
  const [thumbnailData, setThumbnailData] = useState(null);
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
            handlers: {
              image: () => handleEditorImageUpload(q),
            },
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

  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/v1/image-upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Image upload failed");
    return data;
  };

  const handleEditorImageUpload = async (quillInstance) => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      try {
        const uploaded = await uploadImageToCloudinary(file);
        const range = quillInstance.getSelection();
        quillInstance.insertEmbed(range.index, "image", uploaded.secure_url);
      } catch (error) {
        console.error("Failed to upload image inside editor:", error);
      }
    };
  };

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

  const handleThumbnailChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const uploaded = await uploadImageToCloudinary(file);
      setThumbnailData(uploaded);
    } catch (error) {
      console.error("Failed to upload thumbnail:", error);
    }
  };

  const handleSubmit = async () => {
    saveCurrentContent();

    const postedContent = chapters.map((ch) => ({
      chapter: ch.chapter.toString(),
      content: ch.content || {},
    }));

    const blogData = {
      tracking_id: 123,
      reviewer,
      reading_time: readingTime,
      title,
      user_id: userId,
      thumbnail: thumbnailData?.secure_url || null,
      translation: {
        language_code: "en",
        title,
        content: postedContent,
      },
    };

    try {
      const res = await fetch("/api/v1/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogData),
      });
      const result = await res.json();
      if (res.ok) {
        toast.success("Blog submitted successfully!");
        setTitle("");
        setReviewer("");
        setReadingTime(0);
        setThumbnailData(null);
        setChapters([{ chapter: 1, content: null }]);
        quill.setContents([]);
      } else {
        console.error("Submission failed:", result);
      }
    } catch (error) {
      console.error("Error submitting blog:", error);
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
          <h1 className="text-2xl font-bold text-gray-800">
            Create Blog Chapters
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded w-full"
            placeholder="Blog Title"
          />
          <input
            id="reviewer"
            type="text"
            value={reviewer}
            onChange={(e) => setReviewer(e.target.value)}
            className="border p-2 rounded w-full"
            placeholder="Reviewer"
          />
          <input
            id="readingTime"
            type="number"
            min="1"
            value={readingTime}
            onChange={(e) => setReadingTime(Number(e.target.value))}
            className="border p-2 rounded w-full"
            placeholder="Reading Time (min)"
          />
          <input
            id="thumbnail"
            type="file"
            accept="image/*"
            onChange={handleThumbnailChange}
            className="border p-2 rounded w-full"
          />
        </div>

        {thumbnailData && (
          <img
            src={thumbnailData.secure_url}
            alt="Thumbnail Preview"
            className="w-32 h-32 object-cover rounded border mt-4"
          />
        )}

        <div className="overflow-x-auto">
          <div className="flex space-x-2 border-b">
            {chapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => {
                  saveCurrentContent();
                  setActiveTab(idx);
                }}
                className={`px-4 py-2 text-sm rounded-t-md focus:outline-none ${
                  idx === activeTab
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}>
                Chapter {ch.chapter}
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
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
