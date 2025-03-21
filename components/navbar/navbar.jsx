"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import sublinks from "./data";
import Image from "next/image";

import { Montserrat } from "@next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

import { useGlobalContext } from "../context";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const { isDropdownOpen, setIsDropdownOpen } = useGlobalContext();

  const handleDropdownToggle = (page) => {
    setIsDropdownOpen((prev) => (prev === page ? null : page));
  };

  const handleDropdownClose = () => {
    setIsDropdownOpen(null);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleLinkClick = (url) => {
    if (!url) return;

    // Get the current pathname
    const currentPath = window.location.pathname;
    
    if (url === '/') {
      router.push('/');
    } else if (url.startsWith('/#')) {
      if (currentPath === '/') {
        // If we're already on home page, just scroll
        const element = document.querySelector(url.substring(2));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // If we're on another page, navigate then scroll
        router.push('/').then(() => {
          setTimeout(() => {
            const element = document.querySelector(url.substring(2));
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        });
      }
    } else if (url.startsWith('#')) {
      if (currentPath === '/') {
        // If we're on home page, just scroll
        const element = document.querySelector(url);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // If we're on another page, navigate then scroll
        router.push('/').then(() => {
          setTimeout(() => {
            const element = document.querySelector(url);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        });
      }
    } else if (url.startsWith('/')) {
      router.push(url);
    }
  };

  return (
    <nav
      className={`bg-white border-b border-gray-300 lg:p-4 w-full fixed top-0 left-0 z-50 uppercase font-montserrat ${montserrat.className} mb-[5.5rem]`}>
      <div className="max-w-[96vw] lg:max-w-[100vw] mx-auto flex justify-between items-center border border-none mt-3 lg:m-[unset]">
        <div className="border border-none">
          <Image
            src="/resources/kkh_logo.png"
            alt="KKH_LOGO"
            width={50}
            height={73}
          />
        </div>

        <div className="flex justify-center align-center items-center lg:justify-between border border-none">
          <ul className="hidden lg:flex space-x-6 items-center border border-none lg:mr-9">
            {sublinks.map((item) => (
              <li
                key={item.page}
                className="relative"
                onMouseLeave={handleDropdownClose}>
                <a
                  href={item.url || "#"}
                  onClick={(e) => handleLinkClick(item.url)}
                  onMouseOver={() => handleDropdownToggle(item.page)}
                  className={` ${
                    item.tailwindClass ||
                    "text-gray-800 hover:text-blue-500 font-normal flex flex-row items-center font-montserrat"
                  }`}>
                  {item.page} {item.symbol || ""}
                </a>
                {item.links.length > 0 && (
                  <div
                    className={`absolute left-0 bg-white shadow-md rounded py-2 w-auto transition-all duration-[0.5s] 1234 overflow-auto font-montserrat ${
                      isDropdownOpen === item.page
                        ? "max-h-[500px] opacity-100 visible"
                        : "max-h-0 opacity-0 invisible"
                    }`}>
                    {item.links.map((link, index) => (
                      <a
                        key={index}
                        onClick={() => handleLinkClick(link.url)}
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 cursor-pointer">
                        {link.icon && link.icon}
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
              className="rounded-full"
            />
          </div>
        </div>

        <button
          onClick={toggleMobileMenu}
          className="block lg:hidden text-gray-800 text-2xl">
          ☰
        </button>
      </div>

      <div
        className={`lg:hidden mt-4 transition-all duration-[1s] overflow-hidden ${
          isMobileMenuOpen ? "max-h-[1000px]" : "max-h-0"
        }`}>
        <ul className="space-y-4 bg-white shadow-md rounded-md p-4 border border-gray-200">
          {sublinks.map((item) => (
            <li key={item.page} className="relative">
              <a
                href={item.url || "#"}
                onClick={(e) => handleLinkClick(item.url)}
                className={` ${
                  item.tailwindClass ||
                  "text-gray-800 hover:text-blue-500 font-normal flex flex-row items-center"
                }`}>
                {item.page} {item.symbol || ""}
              </a>
              {item.links.length > 0 && (
                <ul
                  className={`pl-4 mt-2 transition-all duration-[1s] 1234 overflow-hidden ${
                    isDropdownOpen === item.page
                      ? "max-h-[500px] opacity-100"
                      : "max-h-0 opacity-0"
                  }`}>
                  {item.links.map((link, index) => (
                    <li key={index}>
                      <a
                        onClick={() => handleLinkClick(link.url)}
                        className="flex items-center text-gray-700 cursor-pointer">
                        {link.icon && link.icon}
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
