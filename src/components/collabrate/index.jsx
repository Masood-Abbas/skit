"use client";

import Primarybtn from "../buttons/Primarybtn";
import HeadingWithDot from "../DotCollision/HeadingWithDot";



const Collabrate = ({ data, wfull,fontweight,textsize,fontweightheading }) => {
  const { title, heading, description, buttonText, } = data;
  return (
    <div className="w-[95%] 2xl:max-w-[1500px] flex flex-col 2xl:flex-row items-start  2xl:gap-20 mx-auto flex flex-col gap-3 pt-8 mb-9">
      {/* Heading */}
      <div className="2xl:w-[30%]">
        <HeadingWithDot title={title} textSize={"md:text-[24px]"} mtext={"text-[20px]"} />
      </div>
      <div>
        {heading && (
          <h2 className={ `text-[26px] ${textsize ?? "md:text-[40px]"} 2xl:text-[32px]  leading-tight`}>
            {heading}
          </h2>
        )}

      {/* Description + Button */}
      <div className={`${wfull ?? "sm:w-[60%]"}  space-y-3`}>
        <p className="text-[12px] md:text-[13px] 2xl:text-[16px] text-[#0009]">
          {description}
        </p>

        {buttonText && (
          <div className="mt-7">
          <Primarybtn
            bg="bg-black"
            hoverbg="bg-[#3399ff]"
            textcolor="text-white"
            hovertxtcolor="text-white"
            text={buttonText}
          />
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default Collabrate;
