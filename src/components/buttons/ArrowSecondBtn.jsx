"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const ArrowSecondBtn = ({
  href = "#", // default link
  bg,
  hoverbg,
  width,
  height,
  textcolor,
  hoverTextColor,
}) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`rounded-full border border-black-200 flex items-center justify-center  
        transition-transform duration-300 transform
        ${width ?? "w-10"} ${height ?? "h-10"}
        ${bg ?? "bg-white"} ${hoverbg ?? "hover:bg-black"}`}
    >
      <ArrowUpRight
        className={`w-5 h-5 transition-transform duration-300 transform ${
          hovered
            ? `rotate-0 ${hoverTextColor ?? "text-white"}`
            : `rotate-[45deg] ${textcolor ?? "text-black"}`
        }`}
      />
    </Link>
  );
};

export default ArrowSecondBtn;
