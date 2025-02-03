"use client";

import React from "react";
import Card from "../card/card";
import CardReadMore from "../card/cardReadMore";
import SearchBar from "../searchbar/searchbar";

const Cardsection = ({ cardData }) => {
  console.log(cardData);
  return (
    <div className="flex flex-col items-center gap-8 border border-none max-w-[75rem] w-full m-auto mt-6 p-4 font-montserrat bg-white pb-[4rem]">
      {cardData.map((section, index) => (
        <div
          key={section.category}
          className="w-full items-center justify-center border border-none flex flex-col mt-10 ">
          <div
            className={`flex flex-row justify-between w-[95%] items-center mb-6 border border-none ${
              index === 0 ? "flex-wrap" : "none"
            }`}>
            <h1 className="text-4xl font-bold capitalize">
              {section.category.replace(/([A-Z])/g, " $1")}
            </h1>
            {index === -1 ? ( //change -1 to 0 to add search bar to the top or index as per the desired location of the search bar
              <SearchBar />
            ) : null}
          </div>

          <div className="flex gap-6 justify-start  overflow-x-auto w-full px-4 scrollbar-hide">
            <div className="flex flex-nowrap gap-6 h-full p-3 m-auto">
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
