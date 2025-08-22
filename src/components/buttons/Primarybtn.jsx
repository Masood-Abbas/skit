"use client";

import Link from "next/link";

const Primarybtn = ({ bg, hoverbg="bg-[#3399FF]", textcolor, hovertxtcolor="bg-black", text, href="#" }) => {
  return (
    <Link
      href={href}
      className={`
        ${bg || "bg-black"} 
        ${textcolor || "text-white"} 
        text-[14px] px-5 py-2 rounded-full 
        transition 
        hover:${hovertxtcolor }
        hover:${hoverbg}
      `}
    >
      {text}
    </Link>
  );
};
export default Primarybtn;
