"use client";

import { motion } from "framer-motion";
import fadein from "../../Varient";
import Primarybtn from "../../buttons/Primarybtn";
import ExploreAndArrowbtn from "../../buttons/ExploreAndArrowbtn";
import HeroHeadingSlider from "./HeroHeadingSlider";
import { fixedSubtext } from "../../../api/HomeData";

const HeroSection = () => {
  return (
    <motion.section
      variants={fadein("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="w-full flex items-center justify-center text-center py-6 relative mb-12 bg-gradient-to-b from-[#ebebeb] to-[#fafafa]"
    >
      <div className="w-full md:w-full lg:w-[90%] 2xl:max-w-[1500px]">
        <p className="text-[10px] bg-[#ffffff8c] text-gray-700 inline-block px-3 py-1 rounded-full mb-4 border border-[#c7c7c7]">
          137+ Satisfied Partners
        </p>
        <HeroHeadingSlider />
        <p className="text-[#1a1e2399] font-semibold w-[100%] sm:w-[70%] md:w-[60%] lg:w-[47%] mx-auto px-2 sm:px-0 mt-4 text-[10px] sm:text-[14px] md:text-[18px]">
          {fixedSubtext}
        </p>
        <div className="flex justify-center items-center gap-4 mt-8">
          <Primarybtn
            text={"Let's Talk"}
            bg={"bg-black"}
            hoverbg={"bg-[#3399FF]"}
            textcolor={"text-white"}
            hovertxtcolor={"text-white"}
            href={"/contact"}
          />
          <ExploreAndArrowbtn
            val={0}
            bg={"bg-white"}
            hoverbg={"bg-white"}
            textcolor={"text-black"}
            hovertxtcolor={"text-black"}
            border={"border border-black"}
            href={"/why-us"}
          />
        </div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
