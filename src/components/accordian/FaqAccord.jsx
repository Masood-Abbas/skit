"use client";

import { useState, useEffect } from "react";
import { Plus, Minus } from "lucide-react";

const FaqAccord = ({ data, value, width, bgcolor, txtcolor,sqbg,sqtextColor, }) => {
  const [openIndex, setOpenIndex] = useState(null);
  useEffect(() => {
    setOpenIndex(value);
  }, [value]);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={`space-y-4 ${width ?? "w-full"} mx-auto`}>
      {data.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`rounded-xl overflow-hidden  ${
              isOpen ? `shadow-md ${bgcolor}` : `${sqbg ??"bg-white"}`
            }`}
          >
            <button
              onClick={() => toggle(index)}
              className={`w-full flex justify-between gap-2 items-center p-6 f text-lg ${
                isOpen ? txtcolor : `${sqtextColor ?? "text-black"}`
              }`}
            >
              <h2 className="text-xl md:text-[26px] text-left w-[80%]  ">{item.title}</h2>
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-black" />
                ) : (
                  <Plus className="w-4 h-4 text-black" />
                )}
              </span>
            </button>

            {isOpen && (
              <div
                className={`px-6 pb-6 mt-8 text-lg md:text-[20px] leading-relaxed ${
                  isOpen ? txtcolor : "text-black"
                }`}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default FaqAccord;
