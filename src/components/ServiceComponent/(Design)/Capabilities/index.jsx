// components/WebDesignSection.jsx
import { ArrowUpRight, Check } from "lucide-react";
import HeadingWithDot from "../../../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";



export default function CapabilitySection({ webDesignCapabilitiesData }) {
  const { label, paragraphs, buttonText, DesignCapabilities,label2,w80,href } =
    webDesignCapabilitiesData;
  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto py-4 mb-8 ">
      <HeadingWithDot title={label} txtcolor="text-white" textSize="text-[16px]"  />
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-8">
        <div className="md:w-[80%] space-y-2">
          <div className={`text-xl md:text-2xl leading-tight space-y-3 ${w80} mb-4`}> 
            {paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <ExploreAndArrowbtn
            val={1}
            bg="bg-blue-400"
            hoverbg="bg-blue-400"
            textcolor="text-white"
            hovertxtcolor="text-white"
            content={buttonText}
            href={href ?? "/contact"}
          />
        </div>

        {/* Right Capabilities */}
        <div className="md:w-[15%] mt-10 md:mt-0 space-y-4">
          <h4 className="text-xs ">
            {label2}
          </h4>
          <ul className="space-y-2 text-base">
            {DesignCapabilities.map((item, index) => (
              <li key={index} className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white">
                  <Check className="w-3 h-3" />
                </span>
                <span className="text-white">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
