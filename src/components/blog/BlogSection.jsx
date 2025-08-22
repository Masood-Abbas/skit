"use client";
import { motion } from "framer-motion";
import fadein from "../Varient";
import HeadingWithDot from "../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";
import BlogSwiper from "./BlogSwiper";
import "../../app/(Home)/style.css";
import { blogData } from "../../api/BlogData";

const BlogSection = ({
  text,
  bgColor,
  textColor,
  cardBgColor,
  bgBtn,
  bgBtnHov,
  textBtn,
  textBtnHov,
  btnContent,
  btncolor,
  bgbtn,
  mb,
}) => {
  return (
    <motion.div
      variants={fadein("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className={`relative p-6 ${
        bgColor ?? "bg-[#f9f9f9]"
      } w-[95%] 2xl:max-w-[1500px] mx-auto rounded-xl ${mb ?? "mb-10"} overflow-hidden`}
    >
      <div className="flex flex-col 2xl:flex-row gap-8">
        <div className="w-full 2xl:w-[30%]">
          <div className="mb-6">
            <HeadingWithDot
              title={"Latest Blog"}
              txtcolor={textColor}
              fontSize="text-[19px]"
              mb="mb-0"
            />
            <h3
              className={`text-[26px] md:text-[32px] 2xl:text-[38px] font-semibold mb-6 ${
                textColor ?? "text-black"
              }`}
            >
              {text}
            </h3>
          </div>
          <div className="mb-6">
            <ExploreAndArrowbtn
              val={1}
              bg={bgbtn ?? "bg-white"}
              hoverbg={bgbtn ?? "bg-blue-400"}
              textcolor={btncolor ?? "text-black"}
              hovertxtcolor={bgbtn ?? "text-white"}
              content={btnContent}
            />
          </div>
        </div>
        <div className="w-full 2xl:w-[70%]">
          <BlogSwiper
            blogData={blogData}
            bgColor={bgColor}
            textColor={textColor}
            cardBgColor={cardBgColor}
            bgBtn={bgBtn}
            bgBtnHov={bgBtnHov}
            textBtn={textBtn}
            textBtnHov={textBtnHov}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default BlogSection;
