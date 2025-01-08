"use client";

import React, { useState } from "react";
import sublinks from "./data";
import Image from "next/image";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // Separate state for mobile menu toggle

  const handleDropdownToggle = (page: string) => {
    setIsDropdownOpen((prev) => (prev === page ? null : page)); // Toggle the dropdown
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <nav className="bg-white shadow-md p-4 w-full fixed top-0 left-0 z-50 uppercase">
      <div className="max-w-[98%] mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold">
          <Image
            src="/resources/kkh_logo.png"
            alt="KKH_LOGO"
            width={50}
            height={73}
          />
        </div>

        {/* Desktop Menu */}
        <div className="flex justify-center items-center md:w-auto md:w-[54%] md:justify-between md:h-auto">
          <ul className="hidden md:flex space-x-6 items-center">
            {sublinks.map((item) => (
              <li key={item.page} className="relative">
                <a
                  href="#"
                  onMouseOver={() => handleDropdownToggle(item.page)}
                  className={` ${
                    item.tailwindClass ||
                    "text-gray-800 hover:text-blue-500 font-normal flex flex-row items-center"
                  }`}>
                  {item.page} {item.symbol || ""}
                </a>
                {/* Submenu */}
                {item.links.length > 0 && (
                  <div
                    className={`absolute left-0 bg-white shadow-md rounded py-2 w-[12rem] transition-all duration-[0.5s] ease-in-out overflow-hidden ${
                      isDropdownOpen === item.page
                        ? "max-h-[500px] opacity-100 visible"
                        : "max-h-0 opacity-0 invisible"
                    }`}>
                    {item.links.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100">
                        {link.icon}
                        <span className="ml-2">{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div>
            <Image
              src="/resources/random_person.png"
              alt="KKH_LOGO"
              width={50}
              height={73}
            />
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onMouseOver={toggleMobileMenu}
          className="block md:hidden text-gray-800 text-2xl">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden mt-4 transition-all duration-[0.5s] ease-in-out overflow-hidden ${
          isMobileMenuOpen ? "max-h-[1000px]" : "max-h-0"
        }`}>
        <ul className="space-y-4 bg-white shadow-md rounded-md p-4">
          {sublinks.map((item) => (
            <li key={item.page} className="relative">
              <a
                href="#"
                onMouseOver={() => handleDropdownToggle(item.page)}
                className={` ${
                  item.tailwindClass ||
                  "text-gray-800 hover:text-blue-500 font-normal flex flex-row items-center"
                }`}>
                {item.page} {item.symbol || ""}
              </a>
              {/* Submenu */}
              {item.links.length > 0 && (
                <ul
                  className={`pl-4 mt-2 transition-all duration-[0.5s] ease-in-out overflow-hidden ${
                    isDropdownOpen === item.page
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}>
                  {item.links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.url}
                        className="flex items-center text-gray-700">
                        {link.icon}
                        <span className="ml-2">{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
