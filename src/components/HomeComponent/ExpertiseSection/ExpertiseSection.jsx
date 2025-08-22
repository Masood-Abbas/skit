"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { expertiseList } from "../../../api/HomeData";
import HeadingWithDot from "../../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../../buttons/ExploreAndArrowbtn";
import fadeIn from "../../Varient";

const ExpertiseSection = () => {
  return (
    <motion.section
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="bg-black text-white pt-10 pb-1 px-3 w-[95%] 2xl:max-w-[1500px] mx-auto border rounded-lg mb-10"
    >
      <div className="px-2">
        <div className="flex flex-col 2xl:flex-row justify-between items-start mb-12">
        <div className="2xl:w-[40%]">
          <HeadingWithDot title={"Our Experties"} txtcolor={"text-white"} />
          </div> 
          <div className="flex flex-col md:flex-row md:gap-5 2xl:gap-40 justify-between items-start ">
            <h2 className=" var(--font-inter) text-3xl  md:text-3xl 2xl:text-[56px] font-semibold max-w-3xl">
              How we take your business to the next level
            </h2>

            <div className="mt-6 md:mt-0 md:w-[30%] lg:w-[20%] 2xl:w-[40%]">
              <p className="text-white text-lg 2xl:text-[24px] leading-tight  font-medium mb-6">
                Our forte is digital marketing agency services, and we're
                committed to aiding you in advancing your business.
              </p>
              <ExploreAndArrowbtn
                val={1}
                bg="bg-blue-400"
                hoverbg="bg-blue-400"
                textcolor="text-white"
                hovertxtcolor="text-white"
                href="/service"
              />
            </div>
          </div>
        </div>
        <div className="space-y-10 mt-8">
         {expertiseList.map((item, index) => (
  <div key={index}>
    <h3 className="text-[40px] md:text-[56px] font-semibold pb-3 text-[#fffc] transition-transform duration-300 hover:translate-x-6">
      <Link href={item.href}>
        <span className="hover:underline hover:text-white ">{item.title}</span>
      </Link>
    </h3>
    {index !== expertiseList.length - 1 && (
      <hr className="border-[#f9f9f980] mt-2" />
    )}
  </div>
))}
        </div>
      </div>
    </motion.section>
  );
};
export default ExpertiseSection;
