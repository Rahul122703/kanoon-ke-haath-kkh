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
    url: "/uploadblog",
  },
  {
    page: "Home",
    links: [],
    url: "/"
  },
  // {
  //   page: "About",
  //   links: [],
  //   url: "/#about"
  // },
  {
    page: "legal resources",
    symbol: <FaAngleDown />,
    links: [
      {
        label: "Blogs",
        url: "/uploadblog",
      },
      {
        label: "Cases",
        // url: "#",
        url: "/under-development",
      },
      {
        label: "Acts",
        // url: "#",
        url: "/under-development",
      },
    ],
  },
  {
    page: "products",
    symbol: <FaAngleDown />,

    links: [
      { 
        // label: "Product1", 
        // url: "#products" 
        url: "/under-development",
      },
      { 
        // label: "Product2", 
        // url: "#products" 
        url: "/under-development",
      },
      { 
        // label: "Product3", 
        // url: "#products" 
        url: "/under-development",
      },
    ],
  },
  {
    page: "legal services",
    symbol: <FaAngleDown />,

    links: [
      {
        // label: "Consultation",
        // url: "#",
        url: "/under-development",
      },
      {
        // label: "Representation",
        // url: "#",
        url: "/under-development",
      },
      {
        // label: "Drafting Doc",
        // url: "#",
        url: "/under-development",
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
