"use client";


import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";
import HeadingWithDot from "../DotCollision/HeadingWithDot";
import ScrollingRow from "./ScrollingRowCards";
export const benefitsCards = [
  {
    title: "Flexible Work Scheduling",
    description:
      "We focus on adaptable hours for balancing productivity and work life."
  },
  {
    title: "Networking Meetups",
    description:
      "Our seminars and meetups cultivate professional connections for growth."
  },
  {
    title: "Wellness Programs",
    description:
      "These aid in nurturing employee health, vitality, and a thriving culture."
  },
  {
    title: "Skill Development Opportunities",
    description:
      "Such opportunities fuel continuous growth, empowering individuals for future success."
  }
];

const RollingCards = ({RollingCardData}) => {
  const {label, text, btnText, benefitsCards} = RollingCardData;

  return (
    <section className="bg-[#f5f5f5] py-5">
    <div className=" w-[95%] 2xl:max-w-[1500px] mx-auto">
      <div className="mb-6">
        <HeadingWithDot
          title={label}
          textSize={"text-[24px]"}
        />
        <div className="flex justify-between items-center flex-wrap ">
        <h3
          className={`text-2xl md:text-[45px] font-bold mb-6 text-black`}
        >
          {text}
        </h3>
        <ExploreAndArrowbtn
          val={1}
          bg="bg-blue-500"
          hoverbg="bg-blue-500"
          textcolor="text-white"
          hovertxtcolor="text-white"
          content={btnText}
          href="/why-us"
        />
        </div>
      </div>

      <div className="relative my-10 overflow-hidden">

        <ScrollingRow cards={benefitsCards} from={0} to={"-100%"} />
      </div>
      </div>
    </section>
  );
};

export default RollingCards;
