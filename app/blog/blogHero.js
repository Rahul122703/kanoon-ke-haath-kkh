import React from "react";

import BlogInfoCard from "./blogInfoCard";
import ImageContainer from "./ImageContainer";

const blogInformation = {
  reviewer_name: "User name",
  Date_of_publication: "user name",
  title: "user name",
  subtitle: "user name",
  last_edited: "27 dec 2025",
  reading_tme: "10 min",
};

const blogHero = () => {
  return (
    <div className="mt-[5.5rem]">
      <div className="border border-black flex flex-row justify-between">
        <BlogInfoCard {...blogInformation} />
        <ImageContainer />
      </div>
    </div>
  );
};

export default blogHero;
