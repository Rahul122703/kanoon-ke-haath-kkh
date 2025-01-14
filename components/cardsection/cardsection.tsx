import React from "react";
import Card from "../card/card";
import blogData from "./cardData"; // Import the blog data
import CardReadMore from "../card/cardReadMore";

const Cardsection = () => {
  return (
    <div className="flex flex-col items-center gap-8 border border-green w-full m-auto font-montserrat bg-[#F6F6F6]">
      {blogData.map((section) => (
        <div
          key={section.category}
          className="w-full items-center justify-center border border-black flex flex-col mt-10">
          <div className="flex flex-row justify-between w-[95%] items-center mb-8 border border-black">
            <h1 className="text-5xl font-normal capitalize">
              {section.category.replace(/([A-Z])/g, " $1")}
            </h1>
            <hr className="flex-1 border-t-1 border-gray-300 ml-8 mr-8" />
          </div>

          <div className="flex gap-6 justify-start border border-blue overflow-x-auto w-full px-4 scrollbar-hide">
            <div className="flex flex-nowrap gap-6">
              {section.cards.map((card) => (
                <Card
                  key={card.id}
                  type="blog"
                  title={card.title}
                  description={card.description}
                />
              ))}
              <CardReadMore />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cardsection;
