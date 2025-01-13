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
        label: "1. Case Studies",
        icon: <FaGavel />,
        url: "#",
      },
      {
        label: "2. Legal Guides",
        icon: <FaGavel />,
        url: "#",
      },
      {
        label: "3. Articles",
        icon: <FaGavel />,
        url: "#",
      },
    ],
  },
  {
    page: "products",
    symbol: <FaAngleDown />,

    links: [
      { label: "Product1", icon: <FaShoppingCart />, url: "#" },
      { label: "Product2", icon: <FaShoppingCart />, url: "#" },
      { label: "Product3", icon: <FaShoppingCart />, url: "#" },
    ],
  },
  {
    page: "legal services",
    symbol: <FaAngleDown />,

    links: [
      {
        label: "Consultation",
        icon: <FaServicestack />,
        url: "#",
      },
      {
        label: "Representation",
        icon: <FaServicestack />,
        url: "#",
      },
      {
        label: "Drafting Documents",
        icon: <FaServicestack />,
        url: "#",
      },
    ],
  },
  {
    page: "login/register",
    symbol: <FaAngleDown />,

    links: [
      { label: "Login", icon: <FaUser />, url: "/login" },
      { label: "Register", icon: <FaUser />, url: "/register" },
    ],
  },
];

export default sublinks;
