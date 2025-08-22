"use client";


import { faqs } from "../../../api/Faqs";
import HeadingWithDot from "../../../components/DotCollision/HeadingWithDot";
import FaqAccord from "../../../components/accordian/FaqAccord";
import ExploreAndArrowbtn from "../../../components/buttons/ExploreAndArrowbtn";

const FaqAccordion = () => {
  const initialvalue = 0;

  return (
    <section className={` bg-[#f9f9f9] `}>
      <div className=" py-10 w-[95%] mx-auto  rounded-xl">
        <div className="mb-6">
          <HeadingWithDot title={"FAQs"} textSize={"text-[24px]"} />
          <h3 className={`text-[26px] md:text-[45px] font-semibold mb-6  text-black w-[80%] md:w-[30%] leading-tight`}>
            The answers to your questions.
          </h3>
        </div>

        <div className="mb-6">
          <ExploreAndArrowbtn
            val={1}
            href="/contact"
            bg={"bg-[#3399ff]"}
            hoverbg={"bg-[#3399ff]"}
            textcolor={"text-white"}
            hovertxtcolor={"text-white"}
            content={"Get in touch Now"}
            
          />
        </div>

        <div className="space-y-8">
          {faqs.map((section, idx) => (
            <div key={idx} className="space-y-2">
              {/* Heading */}
              <h2 className="text-[45px] font-semibold text-black mt-10">{section.heading}</h2>

              {/* Accordions */}
              <FaqAccord
                data={section.faq}
                value={initialvalue}
                bgcolor={"bg-[#3399ff]"}
                txtcolor={"text-[#ffffffeb]"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default FaqAccordion;
