import React from "react";

interface CommentProps {
  username: string;
  content: string;
}

const Comment: React.FC<CommentProps> = ({ username, content }) => {
  return (
    <div className="w-[1000px] min-w-[400px] mx-2 p-4 bg-gray-200 rounded-lg shadow-md border border-gray-300 relative">
      <div className="flex flex-col items-start">
        <div className="flex items-center">
          <img
            src="/resources/random_person.png"
            alt="User Avatar"
            className="w-12 h-12 rounded-full object-cover"
          />
          <h4 className="text-sm font-semibold ml-4">{username}</h4>
        </div>
        <div className="mt-3">
          <p className="text-xs leading-snug">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default Comment;
