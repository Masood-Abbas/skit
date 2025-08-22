"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import ArrowButton from "../buttons/ArrowBtn";




const Accordion = ({data,value}) => {

  const [openIndex, setOpenIndex] = useState(value); 

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 w-[95%] 2xl:max-w-[1500px] mx-auto px-0 md:px-4">
      {data.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className={`rounded-xl overflow-hidden transition-all duration-300 ${
              item.bgColor|| "bg-white "
            } ${isOpen ? "shadow-md" : ""}`}
          >
            <button
              onClick={() => toggle(index)}
              className={`w-full flex justify-between items-center p-6 font-semibold text-lg ${
                item.textColor || "text-black"
              }  focus:outline-none border-0`}
            >
              <h2 className="text-[18px] font-semibold md:text-[26px] ">{item.title}</h2>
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
                className={`mt-8 px-6 pb-6 text-[14px] leading-relaxed ${
                  item.textColor || "text-[#000000eb]"
                }`}
              >
                {item.content}
                <div className="mt-4">
                  <ArrowButton bg={item.bgColor} hoverbg={"bg-cyan-500"} color={item.color??"text-white"} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
