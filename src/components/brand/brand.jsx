"use client";

import { logos } from "../../api/HomeData";
import Dot from "../DotCollision/dot";

import ScrollingRow  from "./ScrollingRow";



const BrandSection = ({textColor,heading,flexStart,bgColor, font="md:text-[24px]" ,dot="true" ,mb,w70,padding,mheading,width}) => {
  return (
    <section className={`w-[95%] ${width} mx-auto overflow-hidden  py-10 ${padding} ${bgColor ?? "bg-white/5"} ${textColor ?? "text-black"} my-10  rounded-xl`}>
      <div className={`flex items-center ${flexStart ?? "justify-center"} px-2 ${mb??"mb-4"} space-x-2 `}>
        {dot=="true" &&<Dot  />}
        <h2 className={`text-[19px] ${font} ${textColor?? "text-black"}  ${w70} ${mheading}`} >
          {heading ?? "Trusted by the world’s best brands"}
        </h2>
      </div>
      <div className="mask-[linear-gradient(to_right,rgba(0,0,0,0)_8%,rgb(0,0,0)_20%,rgb(0,0,0)_80%,rgba(0,0,0,0)_92%)]">
      <div className="w-[95%] mx-auto ">
        <ScrollingRow images={logos} from={0} to={"-100%"} bgColor={bgColor} />
        <ScrollingRow images={logos} from={"-100%"} to={0} bgColor={bgColor} />
      </div>
      </div>
    </section>
  );
};

export default BrandSection;