import React from "react";

interface BlogInfoCardProps {
  [key: string]: string;
}

function capitalizeSnakeCase(input: string): string {
  return input
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

const BlogInfoCard: React.FC<BlogInfoCardProps> = (props) => {
  return (
    <div className="border-[0.1rem] border-[rgba(0,0,0,0.3] rounded-2xl bg-[#FAFAFA]">
      <ul>
        {Object.entries(props).map(([key, value]) => (
          <li key={key}>
            <strong>{capitalizeSnakeCase(key)}:</strong>{" "}
            <span className="font-sembold">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogInfoCard;
