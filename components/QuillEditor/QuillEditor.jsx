"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";

export default function ChapterEditor({ userId }) {
  const [chapters, setChapters] = useState([{ chapter: 1, content: "" }]);
  const editorRefs = useRef([]);
  const [quillInstances, setQuillInstances] = useState([]);
  const [title, setTitle] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [readingTime, setReadingTime] = useState(0);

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
      formData.append("upload_preset", "your_upload_preset");
      formData.append("cloud_name", "your_cloud_name");

      try {
        const response = await fetch("/api/v1/image-upload", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();
        const imageUrl = data.secure_url;

        const range = quill.getSelection();
        quill.insertEmbed(range.index, "image", imageUrl);
      } catch (error) {
        console.error("Image upload failed:", error);
      }
    };
  };

  const addChapter = () => {
    setChapters((prev) => [...prev, { chapter: prev.length + 1, content: "" }]);
  };

  const handleSubmit = async () => {
    const postedData = chapters.map((chapter, index) => ({
      chapter: chapter.chapter.toString(),
      content: quillInstances[index]?.getContents() || {},
    }));

    const blogData = {
      tracking_id: 123,
      reviewer,
      reading_time: readingTime,
      title,
      user_id: userId,
      translation: {
        language_code: "en",
        title,
        content: postedData,
      },
    };

    try {
      const response = await fetch("/api/v1/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      });

      const result = await response.json();

      if (response.ok) {
        console.log("Blog created:", result);
      } else {
        console.error("Failed:", result);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Blog Chapters
        </h1>

        <div className="mb-6 space-y-4">
          <div>
            <label
              htmlFor="title"
              className="block text-gray-700 font-medium mb-1">
              Blog Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter blog title"
            />
          </div>

          <div>
            <label
              htmlFor="reviewer"
              className="block text-gray-700 font-medium mb-1">
              Reviewer
            </label>
            <input
              id="reviewer"
              type="text"
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Enter reviewer name"
            />
          </div>

          <div>
            <label
              htmlFor="readingTime"
              className="block text-gray-700 font-medium mb-1">
              Reading Time (in minutes)
            </label>
            <input
              id="readingTime"
              type="number"
              value={readingTime}
              onChange={(e) => setReadingTime(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5"
              min="1"
            />
          </div>
        </div>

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
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md shadow-md">
            + Add Chapter
          </button>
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
