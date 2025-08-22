"use client";

import Dot from "./dot";


const HeadingWithDot = ({ title ,fdot ,sdot ,txtcolor,mb,dot="true",center,fontweight,textSize,width,mtext }) => {
  return (
    <div className={` mb-0 md:${mb} `}>
      <div className={`flex items-center ${center}`}>
        {dot=="true" && <Dot firstdot={fdot} secenddot={sdot} />}
        <h2 className={`${mtext ?? "text-[20px]"} ${textSize ?? "text-2xl"}  ${fontweight ?? "font-medium"} ${txtcolor ?? "text-black"} ${width}`}>{title}</h2>
      </div>
    </div>
  );
};

export default HeadingWithDot;
