import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";
import HeadingWithDot from "../../../DotCollision/HeadingWithDot";
import { Check } from "lucide-react";

const TextEdge = ({ heading, subheading, description, bullets, btnText,width }) => {
  return (
    <div className="w-full lg:w-1/2 space-y-6">
     {heading && (<HeadingWithDot
        title={heading}
        txtcolor="text-white"
        textSize="text-[19px]"
        width={width}
        fontweight="font-normal"
      />)}
      <h2 className="text-xl lg:text-2xl mb-2">{subheading}</h2>
      {description && description.map((para, idx) => (
        <p key={idx} className=" mb-2 text-base">
          {para}
        </p>
      ))}
      {bullets?.length > 0 && (
        <ul className="space-y-2 text-white text-xs">
          {bullets.map((item, idx) => (
            <li key={idx} className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white">
                <Check className="w-3 h-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}
      {btnText && (<ExploreAndArrowbtn
        val={1}
        bg="bg-blue-400"
        hoverbg="bg-blue-400"
        textcolor="text-white"
        hovertxtcolor="text-white"
        content={btnText}
        href="/contact"
      />)}
    </div>
  );
};
export default TextEdge;
