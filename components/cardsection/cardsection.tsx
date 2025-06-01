import React from "react";
import Card from "../card/card";
import CardReadMore from "../card/cardReadMore";
import SearchBar from "../searchbar/searchbar";

interface CardType {
  id: string;
  title: string;
  description: string;
}

interface BlogSection {
  category: string;
  cards: CardType[];
}

interface CardSectionProps {
  blogData: BlogSection[];
}

const Cardsection: React.FC<CardSectionProps> = ({ blogData }) => {
  return (
    <div className="flex flex-col items-center gap-8 border border-green w-full m-auto font-montserrat bg-[#F6F6F6] pb-[4rem]">
      {blogData.map((section, index) => (
        <div
          key={section.category}
          className="w-full items-center justify-center border border-none flex flex-col mt-10">
          <div
            className={`flex flex-row justify-between w-[95%] items-center mb-6 border border-none ${
              index === 0 ? "flex-wrap" : ""
            }`}>
            <h1 className="text-6xl font-normal capitalize">
              {section.category.replace(/([A-Z])/g, " $1")}
            </h1>

            {/* Change condition to index === 0 or any index where you want the SearchBar */}
            {index === 0 ? (
              <SearchBar />
            ) : (
              <hr className="flex-1 border-t-1 border-gray-300 ml-8 mr-[9rem]" />
            )}
          </div>

          <div className="flex gap-6 justify-start overflow-x-auto w-full px-4 scrollbar-hide">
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
