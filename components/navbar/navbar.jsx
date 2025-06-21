"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import sublinks from "./data";
import Image from "next/image";
import { signOut, useSession } from "next-auth/react";
import { Montserrat } from "next/font/google";
import { useGlobalContext } from "../context";
import Link from "next/link";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const { data: session } = useSession(); //  Get session
  const { isDropdownOpen, setIsDropdownOpen } = useGlobalContext();

  const new_sublinks = sublinks.reduce((acc, item) => {
    // Skip login/register if user is logged in
    if (item.page.toLowerCase() === "login/register" && session) return acc;

    acc.push(item);
    return acc;
  }, []);

  if (session) {
    // add logout button to the sublinks if the user is logged in
    new_sublinks.push({
      page: "Logout",
      links: [],
      url: "/signout",
    });
  }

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

    const currentPath = window.location.pathname;

    if (url === "/") {
      router.push("/");
    } else if (url.startsWith("/#")) {
      if (currentPath === "/") {
        const element = document.querySelector(url.substring(2));
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push("/").then(() => {
          setTimeout(() => {
            const element = document.querySelector(url.substring(2));
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 100);
        });
      }
    } else if (url.startsWith("#")) {
      if (currentPath === "/") {
        const element = document.querySelector(url);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        router.push("/").then(() => {
          setTimeout(() => {
            const element = document.querySelector(url);
            if (element) {
              element.scrollIntoView({ behavior: "smooth" });
            }
          }, 100);
        });
      }
    } else if (url.startsWith("/")) {
      if (url == "/signout") {
        handleLogout();
        router.push("/");
      } else {
        router.push(url);
      }
    }
  };

  const handleLogout = () => {
    signOut(); // Log the user out
  };

  return (
    <nav
      className={`bg-white border-b border-gray-300 lg:p-4 w-full fixed top-0 left-0 z-50 uppercase font-montserrat ${montserrat.className} mb-[5.5rem]`}>
      <div className="max-w-[96vw] lg:max-w-[100vw] mx-auto flex justify-between items-center border border-none mt-3 lg:m-[unset]">
        <div className="border border-none">
          <Link href="/">
            <Image
            src="/resources/kkh_logo.png"
            alt="KKH_LOGO"
            width={50}
            height={73}
          />
          </Link>
        </div>

        <div className="flex justify-center align-center items-center lg:justify-between border border-none">
          <ul className="hidden lg:flex space-x-6 items-center border border-none lg:mr-9">
            {new_sublinks.map((item) => (
              <li
                key={item.page}
                className="relative"
                onMouseLeave={handleDropdownClose}>
                <a
                  href={item.url || "#"}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.url);
                  }}
                  onMouseOver={() => handleDropdownToggle(item.page)}
                  className={`${
                    item.tailwindClass ||
                    "text-gray-800 hover:text-blue-500 font-normal flex flex-row items-center font-montserrat"
                  }`}>
                  {item.page} {(item.links?.some(link => link.label) && item.symbol) || ""}
                </a>
                {item.links.some(link => link.label) && (
                  <div
                    className={`absolute left-0 bg-white shadow-md rounded py-2 w-auto transition-all duration-[0.5s] 1234 overflow-auto font-montserrat ${
                      isDropdownOpen === item.page
                        ? "max-h-[500px] opacity-100 visible"
                        : "max-h-0 opacity-0 invisible"
                    }`}>
                    {item.links.map((link, index) => (
                      <a
                        key={index}
                        onClick={() => handleLinkClick(link?.url)}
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
              src={session?.user?.avatar || "/resources/default_avatar.png"}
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

      {/* Mobile menu */}
      <div
        className={`lg:hidden mt-4 transition-all duration-[1s] overflow-hidden ${
          isMobileMenuOpen ? "max-h-[1000px]" : "max-h-0"
        }`}>
        <ul className="space-y-4 bg-white shadow-md rounded-md p-4 border border-gray-200">
          {new_sublinks.map((item) => (
            <li key={item.page} className="relative">
              <a
                href={item.url || "#"}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.url);
                }}
                className={`${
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
