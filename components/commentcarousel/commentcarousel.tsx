import React from "react";

const CommentCarousel = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-200 rounded-xl shadow-md border border-gray-200 flex items-center mt-[5rem]  mb-[2rem] relative">
      <div className="flex-1">
        <p className="text-lg font-medium text-black leading-relaxed">
          <span className="text-2xl font-semibold text-black">“</span>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s
          <span className="text-2xl font-semibold text-black">”</span>
        </p>
        <hr className="my-4 border-gray-300" />
      </div>

      {/* User Info Section */}
      <div className="absolute bottom-[-1%] right-4 flex items-center space-x-2 mt-[1rem] border border-none">
        <span className="text-sm font-semibold">User Name3</span>
        <img
          src="/resources/random_person.png"
          alt="User Avatar"
          className="w-10 h-10 rounded-full border border-none object-cover"
        />
      </div>
    </div>
  );
};

export default CommentCarousel;
