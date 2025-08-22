"use client";

import { Check } from "lucide-react";
import ScrollingRow from "../../../brand/ScrollingRow";
import HeadingWithDot from "../../../DotCollision/HeadingWithDot";

const TechSection = ({ techData,dot }) => {
  const  { title, description, capabilities, techImages, } =techData

  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto my-15 bg-[#1A1A1A] text-white rounded-xl p-5">
      <div className="mb-10">
        <HeadingWithDot
          title={title}
          sdot={"bg-white"}
          txtcolor={"text-white"}
          dot={dot ?? "false"}
        />
        <p className="text-md md:text-lg">{description}</p>
      </div>

      <div className="w-[95%] mx-auto mb-10 mask-x-from-80% mask-x-to-90%">
        <ScrollingRow
          images={techImages}
          from={0}
          to="-100%"
          bgColor={"bg-[#2A2A2A]"}
        />
      </div>

      {capabilities && (
        <ul className="space-y-3 my-10">
          {capabilities.map((capability, index) => (
            <li key={index} className="flex items-center gap-4">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white">
                <Check className="w-3 h-3" />
              </span>
              {capability}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default TechSection;
