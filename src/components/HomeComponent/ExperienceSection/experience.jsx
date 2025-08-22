"use client";
import { motion } from "framer-motion";
import ExperienceCardGrid from "./ExperienceCardGrid";
import { cardsData } from "../../../api/HomeData";
import fadeIn from "../../Varient";
import HeadingWithDot from "../../DotCollision/HeadingWithDot";

const Experience = () => {
  return (
    <motion.section
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="w-[95%] 2xl:max-w-[1500px] mx-auto mb-10 "
    >
      <div className="mb-2">
        <HeadingWithDot title={"Work Experience"} textSize={"text-[24px]"} />
        <h2 className="text-[26px] md:text-[45px] 2xl:text-[40px] font-bold mb-6 text-black">
          Discover our Journey
        </h2>
      </div>

      <ExperienceCardGrid cards={cardsData} />
    </motion.section>
  );
};
export default Experience;
