"use client";

import { useEffect, useRef, useState } from "react";
import "quill/dist/quill.snow.css";
import { toast } from "react-toastify";

export default function ChapterEditor({ userId }) {
  const [chapters, setChapters] = useState([{ chapter: 1, content: "" }]);
  const [quillInstances, setQuillInstances] = useState([]);
  const editorRefs = useRef([]);
  const [title, setTitle] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [readingTime, setReadingTime] = useState(0);
  const [thumbnailData, setThumbnailData] = useState(null);

  useEffect(() => {
    const loadEditors = async () => {
      const Quill = (await import("quill")).default;

      const instances = chapters.map((_, idx) => {
        if (!editorRefs.current[idx]) return null;

        const quill = new Quill(editorRefs.current[idx], {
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
                image: () => handleEditorImageUpload(quill),
              },
            },
          },
        });

        return quill;
      });

      setQuillInstances(instances);
    };

    loadEditors();
  }, [chapters.length]);

  const uploadImageToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/v1/image-upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Image upload failed");

      return data; // contains secure_url, public_id, etc.
    } catch (error) {
      console.error("Image upload error:", error);
      throw error;
    }
  };

  const handleEditorImageUpload = async (quill) => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;

      try {
        const uploaded = await uploadImageToCloudinary(file);

        const range = quill.getSelection();
        quill.insertEmbed(range.index, "image", uploaded.secure_url);
      } catch (error) {
        console.error("Failed to upload image inside editor:", error);
      }
    };
  };

  const addChapter = () => {
    setChapters((prev) => [...prev, { chapter: prev.length + 1, content: "" }]);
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
    const postedContent = chapters.map((ch, idx) => ({
      chapter: ch.chapter.toString(),
      content: quillInstances[idx]?.getContents() || {},
    }));
    const blogData = {
      tracking_id: 123,
      reviewer,
      reading_time: readingTime,
      title,
      user_id: userId,
      thumbnail: thumbnailData?.secure_url || null, // full cloudinary object here
      translation: {
        language_code: "en",
        title,
        content: postedContent,
      },
    };

    try {
      const res = await fetch("/api/v1/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(blogData),
      });

      const result = await res.json();

      if (res.ok) {
        console.log("Blog submitted:", result);
        toast.success("Blog submitted successfully!");
        setTitle("");
        setReviewer("");
        setReadingTime(0);
        setThumbnailData(null);
        setChapters([{ chapter: 1, content: "" }]);
        setQuillInstances([]); // Reset the Quill editor instances
      } else {
        console.error("Submission failed:", result);
      }
    } catch (error) {
      console.error("Error submitting blog:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl">
        <h1 className="text-2xl font-bold text-center mb-8 text-gray-800">
          Create Blog Chapters
        </h1>

        <div className="space-y-6 mb-8">
          <div>
            <label
              htmlFor="title"
              className="block text-gray-700 font-semibold mb-1">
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
              className="block text-gray-700 font-semibold mb-1">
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
              className="block text-gray-700 font-semibold mb-1">
              Reading Time (minutes)
            </label>
            <input
              id="readingTime"
              type="number"
              min="1"
              value={readingTime}
              onChange={(e) => setReadingTime(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 5"
            />
          </div>

          <div>
            <label
              htmlFor="thumbnail"
              className="block text-gray-700 font-semibold mb-1">
              Thumbnail
            </label>
            <input
              id="thumbnail"
              type="file"
              accept="image/*"
              onChange={handleThumbnailChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
            {thumbnailData && (
              <img
                src={thumbnailData.secure_url}
                alt="Thumbnail Preview"
                className="mt-4 w-32 h-32 object-cover rounded-md border"
              />
            )}
          </div>
        </div>

        {chapters.map((ch, idx) => (
          <div
            key={idx}
            className="mb-8 bg-gray-50 p-4 border border-gray-300 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Chapter {ch.chapter}</h2>
            <div
              ref={(el) => (editorRefs.current[idx] = el)}
              className="min-h-[200px] bg-white border border-gray-300 rounded-md"
            />
          </div>
        ))}

        <div className="flex justify-between items-center mt-10">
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
