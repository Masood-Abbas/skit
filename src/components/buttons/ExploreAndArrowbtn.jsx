"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const ExploreAndArrowbtn = ({
  href = "#", 
  val,
  bg,
  hoverbg,
  textcolor,
  hovertxtcolor,
  content,
  external = false, 
  border,
  scrollToOpenPositions
}) => {
  const [hovered, setHovered] = useState(false);

  const Arrow = (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`w-10 h-10 rounded-full flex items-center justify-center  
        transition-transform duration-300 transform
        ${bg ?? "bg-white"} 
        hover:${hoverbg ?? "bg-black"} 
        ${hovered ? "rotate-[45deg] mx-2" : "rotate-0"} ${border} `}
    >
      <ArrowUpRight
        className={`w-5 h-5 ${textcolor ?? "text-black"}  transition-transform duration-300 transform`}
      />
    </Link>
  );

  const Explore = (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`
        px-6 py-2 rounded-full text-sm 
        transition flex items-center gap-2 
        ${bg ?? "bg-white"} 
        ${textcolor ?? "text-black"} 
        hover:${hoverbg ?? "bg-black"} 
        hover:${hovertxtcolor ?? "text-white"} ${border}
      `}
    >
      <span>{content ?? "Explore More"}</span>
    </Link>
  );

  return (
    <div>
      <div
        className="inline-flex gap-1 items-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
         onClick={scrollToOpenPositions}
      >
        {val === 1 ? (
          <>
            {Explore}
            {Arrow}
          </>
        ) : (
          <>
            {Arrow}
            {Explore}
          </>
        )}
      </div>
    </div>
  );
};

export default ExploreAndArrowbtn;
