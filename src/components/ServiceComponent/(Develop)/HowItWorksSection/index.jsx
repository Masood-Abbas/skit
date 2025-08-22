import { ArrowRight, Check,  } from "lucide-react";
import HeadingWithDot from "../../../DotCollision/HeadingWithDot";

const HowItWorksSection = ({ data }) => {
  const { intro, title, description, reportNote, scope } = data;

  return (
    <section className="bg-[#1A1A1A] text-white w-[95%] 2xl:max-w-[1500px] mx-auto p-4 rounded-xl mb-10">
      {/* Intro Section */}
      <div className="mt-8 mb-12 ">
      <HeadingWithDot title={intro} txtcolor={"text-white"} sdot={"bg-white"} />
        <h2 className="text-4xl font-bold">{title}</h2>
        {description.map((para, idx) => (
          <p key={idx} className="mt-2 text-md ">
            {para}
          </p>
        ))}
        <p className="mt-2 text-md">{reportNote}</p>
      </div>

      {/* Scope Cards Loop */}
      <div className="space-y-3">
        {scope.map((item, index) => (
          <div
            key={index}
            className="w-[95%] mx-auto  py-6 rounded-2xl"
          >
            <div className="flex items-start gap-6 sm:gap-8">
              {/* Arrow Icon */}
              <div className="flex-shrink-0 mt-1  pt-8">
                <span className="flex items-center justify-center w-7 h-7 rounded-full border boder-white hover:bg-blue-500 hover:border-transparent text-white">
                <ArrowRight   className="w-5 h-5" />
              </span>
              </div>

              {/* Content Block */}
              <div className="flex-1 bg-[#212121] p-8 rounded-xl text-gray-300 ">
                <h3  className="text-3xl  mb-4 transition-transform duration-300 hover:translate-x-4">{item.title}</h3>
                <p className="text-sm  mb-6">{item.description}</p>

                <div>
                  <h4 className="text-xl mb-4">
                    {item.deliverableTitle}
                  </h4>
                  <ul className="space-y-2 text-sm text-white">
                    {item.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-center gap-2 ">
                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white">
                <Check className="w-3 h-3" />
              </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;
