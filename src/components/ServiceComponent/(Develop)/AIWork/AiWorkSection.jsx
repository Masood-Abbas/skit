"use client";

import { motion } from "framer-motion";
import HeadingWithDot from "../../../DotCollision/HeadingWithDot";
import fadeIn from "../../../Varient";
import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";

const AiWorkSection = ({ WorkSectionData, col, wfull }) => {
  const { label, label2, workCardsData, btnText, descriptiondata } =
    WorkSectionData;
  const screenSize = "sm:w-[46%] lg:w-[22%]";
  return (
    <motion.section
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      className="relative p-2 md:p-6 bg-white/5 w-[95%] 2xl:max-w-[1500px] mx-auto rounded-xl overflow-hidde my-10"
    >
      <div className="mb-6">
        <HeadingWithDot
          title={label}
          sdot="bg-blue-300"
          txtcolor="text-white"
        />
      </div>

      <div
        className={`flex ${col ?? "flex-row"} justify-between flex-wrap mb-8`}
      >
        <h3 className="text-2xl md:text-4xl font-bold mb-6">{label2}</h3>
        {btnText && (
          <ExploreAndArrowbtn
            val={1}
            bg="bg-blue-400"
            hoverbg="bg-blue-400"
            textcolor="text-white"
            hovertxtcolor="text-white"
            content={btnText}
          />
        )}
        {descriptiondata && (descriptiondata.map((desc, index) => (
          <p key={index} className="my-3">
            {desc}
          </p>
        )))}
      </div>
      <div className="flex flex-wrap justify-between gap-y-10">
        {workCardsData.map((card) => (
          <div
            key={card.number}
            className={`w-full ${wfull ?? screenSize}  space-y-4 p-4`}
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-lg font-bold">
              {card.number}
            </div>
            <div>
              {card.title.map((elem, index) => {
                return (
                  <h3 key={index} className="text-2xl md:text-4xl font-semibold">
                    {elem}
                  </h3>
                );
              })}
              {card.description.map((desc, index) => (
                <p key={index} className="my-3">
                  {desc}
                </p>
              ))}
            </div>
            {/* Steps Flow */}
            <div
              className="flex-1 relative flex flex-col items-center space-y-10
    after:content-[''] after:absolute after:top-0 after:bottom-0
    after:left-1/2 after:-translate-x-1/2 after:w-px
    after:border-l after:border-dashed after:bg-[#474747]"
            >
              {card.steps &&
                card.steps.map((step, idx) => {
                  if (step.type === "box") {
                    const Icon = step.icon;
                    return (
                      <div
                        key={idx}
                        className={` bg-sky-500 px-5 py-4  rounded-lg shadow-lg w-full sm:w-[50%]  md:w-[30%] mx-auto  flex items-center space-x-3 relative z-10 text-white`}
                        style={{
                          boxShadow:
                            "rgba(0, 0, 0, 0.25) -0.856598px 0.621454px 0px -0.625px, rgba(0, 0, 0, 0.24) -2.03029px 1.47295px 0px -1.25px, rgba(0, 0, 0, 0.23) -3.70346px 2.68682px 0px -1.875px, rgba(0, 0, 0, 0.22) -6.15699px 4.46684px 0px -2.5px, rgba(0, 0, 0, 0.2) -9.94304px 7.21358px 0px -3.125px, rgba(0, 0, 0, 0.17) -16.2758px 11.8079px 0px -3.75px, rgba(0, 0, 0, 0.114) -28.0258px 20.3324px 0px -4.375px, rgba(0, 0, 0, 0) -51px 37px 0px -5px",
                        }}
                      >
                        <div className="flex items-center justify-center space-x-2 mb-1  ">
                          <Icon size={32} />
                        </div>
                        <div className=" px-2 border-l border-blue-100">
                          <h2 className="font-bold text-lg md:text-2xl">
                            {step.title}
                          </h2>
                          {step.message&&<p className="text-sm">{step.message}</p>}
                        </div>
                      </div>
                    );
                  }

                  if (step.type === "wait") {
                    const Icon = step.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center space-x-2 px-3 text-gray-300 bg-[#141414] z-10"
                      >
                        {Icon && (
                          <div className="w-12 h-12 flex items-center justify-center   ">
                            <Icon
                              size={32}
                              className="text-white pr-3 border-r border-gray-100/40"
                            />
                          </div>
                        )}

                        <span className="text-md text-white">
                          {step.message}
                        </span>
                      </div>
                    );
                  }
                })}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default AiWorkSection;
