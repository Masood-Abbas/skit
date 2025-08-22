"use client";

import HeadingWithDot from "../../../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";

const HeroSection = ({ webDesignHeroData }) => {
  const { label, heading, paragraphs, buttonText,href } = webDesignHeroData;
  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto py-8">
      <HeadingWithDot
        title={label}
        txtcolor={"text-white"}
        textSize={"text-[16px]"}
      />
      <div className="flex flex-col items-start 2xl:flex-row 2xl:justify-between  gap-5">
        <div className=" 2xl:w-[50%]">
          <h1 className="text-4xl sm:text-5xl lg:text-[66px] font-bold leading-tight ">
            {heading.map((line, index) => (
              <span key={index}>
                {line} <br />
              </span>
            ))}
          </h1>
        </div>
        {paragraphs && (
          <div className=" text-base md:text-md space-y-3 2xl:w-[50%]">
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        )}
      </div>
      <div className="mt-4">
        <ExploreAndArrowbtn
          val={1}
          bg={"bg-blue-400"}
          hoverbg={"bg-blue-400"}
          textcolor={"text-white"}
          hovertxtcolor={"text-white"}
          content={buttonText}
          href={href ?? "/contact"}
        />
      </div>
    </section>
  );
};

export default HeroSection;
