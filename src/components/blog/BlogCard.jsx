"use client";
import Dot from "../DotCollision/dot";
import ArrowSecondBtn from "../buttons/ArrowSecondBtn";

const BlogCard = ({
  blog,
  textColor,
  cardBgColor,
  bgBtn,
  bgBtnHov,
  textBtn,
  textBtnHov,
}) => {
  return (
    <div
      className={`${cardBgColor ?? "bg-white"} rounded-xl shadow-sm p-5 h-full flex flex-col justify-between min-h-[350px]`}
    >
      <div className="flex justify-between items-center text-sm text-gray-400">
        <Dot secenddot={bgBtn ?? "bg-black"} />
        <span>{blog.date}</span>
      </div>

      <h3
        className={`text-[24px] font-medium mt-2 ${textColor ?? "text-[#010205]"} leading-tight`}
      >
        {blog.title}
      </h3>

      <div className="flex items-end justify-between mt-auto pt-4">
        <p
          className={`${textColor ?? "text-[#6d6d6d]"} text-base font-semibold leading-tight max-w-[80%]`}
        >
          {blog.description}
        </p>
        <ArrowSecondBtn
          bg={bgBtn ?? "bg-black"}
          hoverbg={bgBtnHov ?? "hover:bg-white"}
          textcolor={textBtn ?? "text-white"}
          hoverTextColor={textBtnHov ?? "text-black"} 
          width={"w-15"}
          height={"h-9"}
        />
      </div>
    </div>
  );
};

export default BlogCard;
