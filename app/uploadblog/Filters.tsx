import React from "react";

interface FiltersProps {
  FiltersData: { parent: string; children: string[] }[];
}

const Filters: React.FC<FiltersProps> = ({ FiltersData }) => {
  return (
    <div>
      {FiltersData.map((currentItem, index) => {
        return (
          <div key={index} className="border border-black mt-4">
            <div className="font-bold text-black text-xl">
              {currentItem.parent}
            </div>
            <ul>
              {currentItem.children.map((child, childIndex) => {
                return (
                  <li
                    className="text-black font-normal text-[1rem]"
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
