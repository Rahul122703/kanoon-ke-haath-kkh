"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";

export default function ChapterEditor() {
  const [chapters, setChapters] = useState([{ chapter: 1, content: "" }]);
  const editorRefs = useRef([]);
  const [quillInstances, setQuillInstances] = useState([]);
  const [title, setTitle] = useState(""); // State for blog title
  const [reviewer, setReviewer] = useState(""); // State for reviewer
  const [readingTime, setReadingTime] = useState(0); // State for reading time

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

  const handleSubmit = async () => {
    const postedData = chapters.map((chapter, index) => ({
      chapter: chapter.chapter.toString(),
      content: quillInstances[index]?.getContents() || {},
    }));

    // Data to be sent to the API
    const blogData = {
      title,
      reviewer,
      reading_time: readingTime,
      tracking_id: 123,
      user_id: 1,
      translation: {
        language_code: "en",
        title: title,
        content: postedData,
      },
    };

    // Send the data to the API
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
        console.log("Blog created successfully:", result);
        // Redirect or notify the user
        window.location.href = "/blog"; // Redirect to the blog page
      } else {
        console.error("Error creating blog:", result);
      }
    } catch (error) {
      console.error("Error posting data to the API:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Blog Chapters
        </h1>

        {/* New Inputs Section */}
        <div className="mb-6 space-y-4">
          <div>
            <label
              className="block text-gray-700 font-medium mb-1"
              htmlFor="title">
              Blog Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter blog title"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 font-medium mb-1"
              htmlFor="reviewer">
              Reviewer
            </label>
            <input
              type="text"
              id="reviewer"
              value={reviewer}
              onChange={(e) => setReviewer(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter reviewer name"
            />
          </div>

          <div>
            <label
              className="block text-gray-700 font-medium mb-1"
              htmlFor="readingTime">
              Reading Time (in minutes)
            </label>
            <input
              type="number"
              id="readingTime"
              value={readingTime}
              onChange={(e) => setReadingTime(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5"
              min="1"
            />
          </div>
        </div>

        {/* Chapter Editors */}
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
