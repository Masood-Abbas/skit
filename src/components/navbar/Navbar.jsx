"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import navLinks from "./data";
import Primarybtn from "../buttons/Primarybtn";
import NavigationLinks from "./NavgationLinks";
import Image from "next/image";


const Navbar = ({
  bgColor,
  textColor,
  dropdownColor,
  bgbtn,
  btntxt,
  rightbgcolor,
  hoverDrop,
  mobiletext,mobilebg
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const [isFixed, setIsFixed] = useState(false);

  const handleMobileToggle = () => setShowMenu(!showMenu);

  useEffect(() => {
    const handleScroll = () => {
      setIsFixed(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full px-6 py-2  ${bgColor ?? "bg-white"}  flex items-center justify-between z-50 transition-all duration-300 ${
        isFixed ? "fixed top-0 left-0 shadow-md" : "sticky top-0"
      }`}
    >
      <Link href="/" className="flex items-center gap-2">
    <Image
      src="/Images/logo.png"   
      alt="Sky IT Logo"
      width={50}      
      height={20}
      className="h-auto w-auto"
      priority
    />
  </Link>
      <NavigationLinks
        links={navLinks}
        bgColor={bgColor}
        textColor={textColor}
        dropdownColor={dropdownColor}
        rightbgcolor={rightbgcolor}
        hoverDrop={hoverDrop}
      />
      <div className="hidden md:block">
        <Primarybtn
          text="Start a project"
          bg={`${bgbtn ?? "bg-black"}`}
          hoverbg="bg-[#3399FF]"
          textcolor={`${btntxt ?? "text-white"}`}
          hovertxtcolor="text-white"
          href={"/contact"}
        />
      </div>
      <button
        aria-label="Toggle menu"
        className={`md:hidden text-2xl ${textColor ?? "text-black"}`}
        onClick={handleMobileToggle}
      >
        {showMenu ? <FiX /> : <FiMenu />}
      </button>

      {/* Mobile Menu */}
      {showMenu && (
        <div className={`fixed inset-0 top-16 left-0 p-6 flex flex-col gap-4 z-40 text-center shadow-lg md:hidden overflow-y-auto ${mobilebg ?? "bg-black"} ${mobiletext ?? "text-white"} transform transition-transform duration-300 ease-in-out animate-slideDown `}>
          {navLinks.map((link, i) => (
            <div key={i}>
              <Link className="relative" href={link.href || "#"}>
                <span className="font-medium text-[12px] hover:text-black">
                  {link.title}
                  {link.title === "Services" && (
                    <span className="absolute top-[-17px] right-[-10px] text-[7px] bg-blue-500 text-white rounded-full px-1.5 py-0.5">
                      13
                    </span>
                  )}
                </span>
              </Link>
            </div>
          ))}

          <div className="w-[70%] mx-auto mt-4">
            <Primarybtn
              text="Start a project"
              bg="bg-white"
              hoverbg="bg-[#3399FF]"
              textcolor="text-black"
              hovertxtcolor="text-white"
              href="/contact"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
