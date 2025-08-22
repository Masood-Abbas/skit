"use client";

import Link from "next/link";
import ServiceDropdown from "./ServiceDropdown";

const NavigationLinks = ({ links, textColor, dropdownColor,rightbgcolor,hoverDrop }) => {
  return (
    <nav
      className={`hidden md:flex gap-6 text-[12px] ${textColor ?? "text-black"} items-center relative`}
    >
      {links.map((link, i) =>
        link.subLinks ? (
          <div key={i} className="relative group">
            <Link
              href={link.href ?? "/home"}
              className="cursor-pointer relative font-medium flex items-center"
            >
              <span>{link.title}</span>
              {link.badge && (
                <span className="absolute top-[-10px] right-[-10px] text-[7px] bg-blue-500 text-white rounded-xl px-2 py-0.5">
                      {link.badge}
                    </span>
              )}
            </Link>

            <div className="absolute left-0 top-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ServiceDropdown
                subLinks={link.subLinks}
                textColor={textColor}
                dropdownColor={dropdownColor}
                rightbgcolor={rightbgcolor}
                hoverDrop={hoverDrop}
              />
            </div>
          </div>
        ) : (
          <Link key={i} href={link.href} className="relative hover:underline">
            {link.title}
          </Link>
        )
      )}
    </nav>
  );
};

export default NavigationLinks;
