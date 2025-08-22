"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const ArrowButton = ({ bg, hoverbg, color, href = "#" }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={href} passHref>
      <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`w-8 h-8 rounded-full border border-black-200 flex items-center justify-center  
          transition-transform duration-300 transform
          ${bg ?? "bg-white"} 
          hover:${hoverbg ?? "bg-black"} 
          ${hovered ? "rotate-[45deg]" : "rotate-0"}`}
      >
        <ArrowUpRight
          className={`w-5 h-5 ${color ?? "text-black"} transition-transform duration-300 transform`}
        />
      </button>
    </Link>
  );
};

export default ArrowButton;
