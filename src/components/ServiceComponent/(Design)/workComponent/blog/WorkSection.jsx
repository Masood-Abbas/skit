"use client";

import { motion } from "framer-motion";
import fadeIn from "../../../../Varient";
import HeadingWithDot from "../../../../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../../../../buttons/ExploreAndArrowbtn";
import WorkSwiper from "./WorkSwiper";

const WorkSection = ({ WorkSectionData }) => {
  const {label,label2,workCardsData,btnText} = WorkSectionData;
  return (
    <motion.section
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative py-6 2xl:max-w-[1500px] w-[95%] mx-auto rounded-xl  overflow-hidden`}
    >
        <HeadingWithDot
          title={label}
          txtcolor={"text-white"}
          textSize="text-[19px]"
          mb="mb-0"
        />
      <div className=" flex justify-between flex-wrap mb-8">
        <h3 className={`text-2xl md:text-[52px]  mb-6 "}`}>
          {label2}
        </h3>
        <ExploreAndArrowbtn
          val={1}
          bg="bg-blue-400"
          hoverbg="bg-blue-400"
          textcolor="text-white"
          hovertxtcolor="text-white"
          content={btnText}
        />
      </div>

      {/* Swiper */}
      <WorkSwiper workCardsData={workCardsData} />
    </motion.section>
  );
};

export default WorkSection;
