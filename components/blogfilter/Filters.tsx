import React from "react";

interface FiltersProps {
  FiltersData: { parent: string; children: string[] }[];
}

const Filters: React.FC<FiltersProps> = ({ FiltersData }) => {
  return (
    <div className="border border-none w-[20rem]">
      {FiltersData.map((currentItem, index) => {
        return (
          <div key={index} className="border border-none mt-4">
            <div className="font-bold text-black text-lg">
              {currentItem.parent}
            </div>
            <ul>
              {currentItem.children.map((child, childIndex) => {
                return (
                  <li
                    className="text-black font-normal text-[1rem] cursor-pointer"
                    key={childIndex}>
                    {child}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default Filters;
