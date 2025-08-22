import { heroData, HowWorkData } from "../../../api/contact";
import ExploreAndArrowbtn from "../../../components/buttons/ExploreAndArrowbtn";
import HeadingWithDot from "../../../components/DotCollision/HeadingWithDot";
import FaqAccordion from "../../../components/FAQ/faqaccordian";
import HowWeWork from "../../../components/HowWork";

const Contact = () => {
  const { title, heading, description, buttonText } = heroData;

  return (
    <section className="bg-gray-50 text-black py-12">
      <div className="w-[95%] 2xl:max-w-[1500px] mx-auto flex flex-col gap-2 mb-9">
        {/* Heading */}
        <div>
          <HeadingWithDot title={title} textSize={"md:text-[24px]"} mb={"mb-0"} />
          {heading && (
            <h2 className="text-[26px] md:text-[40px] 2xl:text-[56px] font-[600] md:font-medium ">
              {heading}
            </h2>
          )}
        </div>

        {/* Description + Button */}
        <div className="sm:w-[30%] space-y-3">
          <p className="text-[12px] md:text-[13px] 2xl:text-[16px] text-[#1a1e2399] leading-tight">
            {description}
          </p>

          <ExploreAndArrowbtn
            val={1}
            bg="bg-blue-400"
            hoverbg="bg-blue-500"
            textcolor="text-white"
            hovertxtcolor="text-white"
            content={buttonText}
          />
        </div>
      </div>
      {/* how we work */}
      <div className="2xl:max-w-[1500px] mx-auto">
      <HowWeWork HowWorkData={HowWorkData} />
      </div>
      {/* FAQ Section */}

      <FaqAccordion />
    </section>
  );
};

export default Contact;
