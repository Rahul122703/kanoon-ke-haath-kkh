import React from "react";
import Card from "../card/card";
import CardReadMore from "../card/cardReadMore";

import productData from "./productsData";

const ProductList = () => {
  return (
    <div id="products" className="flex-colborder border border-none mb-[5rem] relative">
      <div className=" inline-flex flex-row absolute top-[-15%] right-[9%]">
        <img
          src="/resources/landingpage/smallrectangle.svg"
          alt="SmallRectangle"
          className="transform translate-x-1/2"
        />
        <img src="/resources/landingpage/bigrectangle.svg" alt="BigRectangle" />
      </div>

      <div className="flex flex-row justify-between w-[95%] items-center border border-none mt-[6rem] mb-[5rem] m-auto">
        <h1 className="text-6xl font-normal capitalize">Products</h1>
        {/* <hr className="flex-1 border-t-1 border-gray-300 ml-8 mr-[9rem]" /> */}
      </div>
      <div className="flex gap-6 justify-start overflow-x-auto w-full px-4 scrollbar-hide">
        <div className="flex flex-nowrap gap-6 h-full p-3 m-auto ">
          {productData.map((category) =>
            category.cards.map((product) => (
              <Card
                key={product.id}
                type="product"
                title={product.title}
                description={product.description}
                price={product.price}
                buttonText={product.buttonText}
              />
            ))
          )}
          <CardReadMore />
        </div>
      </div>
    </div>
  );
};

export default ProductList;
