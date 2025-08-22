"use client";

import { motion } from "framer-motion";
import fadein from "../Varient";
import HeadingWithDot from "../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";
import DataAccordion from "../accordian/DataAccordion";

const DataAccordions = ({
  AccordionData,
  accordTextColor,
  textColor,
  dotColor,
  btnBg,
  btnColor,
  showDot,
  bgColor,
}) => {
  const { subtitle, title, description, buttonText, faq } = AccordionData;

  return (
    <motion.section
      variants={fadein("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="w-[95%] 2xl:w-[1500px] mx-auto py-12"
    >
      <div className="flex flex-col 2xl:flex-row justify-between 2xl:gap-9">
        
        {/* Left side - Text */}
        <div className="2xl:w-[40%] text-left">
          <HeadingWithDot
            title={subtitle}
            txtcolor={textColor}
            textSize={"text-[24px]"}
            dot={showDot ? "true" : "false"}
          />

          <h2 className={`text-3xl md:text-[45px] mt-3 ${textColor}`}>
            {title}
          </h2>

          <div className="mt-5 space-y-3">
            {description?.map((para, index) => (
              <p key={index} className="text-[14px] text-[#0009]">
                {para}
              </p>
            ))}
          </div>

          <div className="mt-6">
            <ExploreAndArrowbtn
              val={1}
              bg={btnBg}
              hoverbg={btnBg}
              textcolor={btnColor}
              hovertxtcolor={btnColor}
              content={buttonText}
              href="/faqs"
            />
          </div>
        </div>

        {/* Right side - Accordion */}
        <div className="mt-8 2xl:mt-0 2xl:w-[55%] space-y-4">
          <DataAccordion
            data={faq}
            bgcolor={bgColor ?? "bg-[#3399ff]"}
            txtcolor={accordTextColor ?? "text-white"}
            sqbg="bg-white"
            sqtextColor="text-black"
          />
        </div>

      </div>
    </motion.section>
  );
};

export default DataAccordions;
