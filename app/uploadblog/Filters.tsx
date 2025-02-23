import React from "react";

interface FiltersProps {
  FiltersData: object;
}

const Filters: React.FC<FiltersProps> = ({ FiltersData }) => {
  console.log(FiltersData);

  return <div>This is a filter</div>;
};

export default Filters;
