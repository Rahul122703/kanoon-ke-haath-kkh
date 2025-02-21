import {
  FaGavel,
  FaShoppingCart,
  FaServicestack,
  FaUser,
  FaAngleDown,
} from "react-icons/fa";
import React from "react";

const sublinks = [
  {
    page: "publish",
    links: [],
    tailwindClass:
      "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-3xl px-[1.5rem] uppercase",
  },
  {
    page: "Home",
    links: [],
  },
  {
    page: "About",
    links: [],
  },
  {
    page: "legal resources",
    symbol: <FaAngleDown />,
    links: [
      {
        label: "Blogs",
        url: "#",
      },
      {
        label: "Cases",
        url: "#",
      },
      {
        label: "Acts",
        url: "#",
      },
    ],
  },
  {
    page: "products",
    symbol: <FaAngleDown />,

    links: [
      { label: "Product1", url: "#" },
      { label: "Product2", url: "#" },
      { label: "Product3", url: "#" },
    ],
  },
  {
    page: "legal services",
    symbol: <FaAngleDown />,

    links: [
      {
        label: "Consultation",
        url: "#",
      },
      {
        label: "Representation",
        url: "#",
      },
      {
        label: "Drafting Doc",
        url: "#",
      },
    ],
  },
  {
    page: "login/register",
    symbol: <FaAngleDown />,

    links: [
      { label: "Login", url: "/signin" },
      { label: "Register", url: "/signup" },
    ],
  },
];

export default sublinks;
