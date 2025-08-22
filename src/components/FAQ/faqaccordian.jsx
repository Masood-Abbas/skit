"use client";

import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";
import fadein from "../Varient";
import { motion } from "framer-motion";
import HeadingWithDot from "../DotCollision/HeadingWithDot";
import FaqAccord from "../accordian/FaqAccord";
import { faqs } from "../../api/FaqData";

const FaqAccordion = ({
  textColor,
  bgColor,
  sqbg,
  sqtextColor,
  bgbtn,
  btncolor,
  btnContent,
  dots,
}) => {
  const initialvalue = 0;

  return (
    <motion.section
      variants={fadein("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={` ${bgColor ?? "bg-[#f9f9f9]"} rounded-xl `}
    >
      <div className=" py-10 w-[95%] 2xl:max-w-[1500px] mx-auto">
        <div className="flex flex-col 2xl:flex-row justify-between 2xl:gap-9 ">
          <div className="2xl:w-[40%]">
            <div className="mb-6">
              <HeadingWithDot
                title={"FAQs"}
                txtcolor={textColor}
                textSize="text-[24px]"
                dot={dots ?? "false"}
              />
              <h3
                className={`text-2xl md:text-[40px] var(--font-inter) font-semibold mb-6 ${textColor ?? "text-black"}`}
              >
                Find Answer You Needs
              </h3>
            </div>

            <div className="mb-6">
              <ExploreAndArrowbtn
                val={1}
                bg={bgbtn ?? "bg-[#3399ff]"}
                hoverbg={bgbtn ?? "bg-[#3399ff]"}
                textcolor={btncolor ?? "text-white"}
                hovertxtcolor={btncolor ?? "text-white"}
                content={btnContent}
                href={"/faqs"}
              />
            </div>
          </div>
          <div className="space-y-4">
            <FaqAccord
              data={faqs}
              value={initialvalue}
              bgcolor={bgColor ?? "bg-[#3399ff]"}
              txtcolor={textColor ?? "text-white"}
              sqbg={sqbg}
              sqtextColor={sqtextColor}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};
export default FaqAccordion;
