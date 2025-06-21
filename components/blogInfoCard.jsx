import React from "react";

function formatDate(isoString) {
  const date = new Date(isoString);
  const options = { day: "2-digit", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-GB", options);
}

const BlogCard = ({
  mostviewed,
  title,
  author,
  designation,
  publishDate,
  reviewer,
  lastEdited,
  readingTime,
  thumbnail,
}) => {
  return (
    <div className="w-[95%] mx-auto p-6 flex flex-col justify-center items-center border border-none notranslate">
      {/* Badge */}
      {mostviewed && (
        <div className="inline-block px-4 py-1 text-sm font-semibold text-gray-700 border border-gray-300 bg-gray-100 rounded-full">
          Most Viewed
        </div>
      )}

      {/* Title */}
      <h1 className="mt-4 text-5xl font-bold text-center capitalize border border-none leading-tight w-full max-w-[1247px] m-auto">
        {title}
      </h1>

      {/* Author Info */}
      <p className="text-black text-center my-2">
        {author} | {designation} | {formatDate(publishDate)}
      </p>

      <div className="border border-none flex flex-col justify-center items-center">
        {/* Review Section */}
        <div className="bg-blue-600 text-white flex items-center justify-around p-4 rounded-t-xl mb-0 w-[90%]">
          <span>
            <span className="font-bold">Reviewer Name</span>:{" "}
            <span className="capitalize">{reviewer}</span>
          </span>
          <span>
            <span className="font-bold">Last Edited: </span>
            {lastEdited}
          </span>
          <span>
            <span className="font-bold">Reading Time: </span>
            {readingTime} min
          </span>
        </div>

        {/* thumbnail */}
        <div className="overflow-hidden rounded-xl shadow-[0px_4px_15px_rgba(0,0,0,0.3)] border border-none h-[45rem] w-[85rem]">
          <img src={thumbnail} alt="Blog" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
