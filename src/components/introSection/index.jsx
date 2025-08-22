// components/SectionIntro.js
import HeadingWithDot from "../DotCollision/HeadingWithDot";
import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";

const SectionIntro = ({ data, center,textcolor,scrollToOpenPositions,textSize }) => {
  const { label, title, subtext, buttonText } = data;
  return (
    <div className={`flex ${center} `}>
      <div className="text-center">
        {/* Label with dot */}
        <HeadingWithDot title={label} center={center} textSize={textSize ?? "text-[24px]"} txtcolor={textcolor} />

        {/* Title with line breaks */}
        <h2 className="text-3xl md:text-[45px] 2xl:text-[56px] font-medium mt-3 leading-tight">
          {title.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </h2>

        {/* Subtext + Button */}
        {buttonText && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="text-xs text-[#0009]">{subtext}</span>
            <ExploreAndArrowbtn
              content={buttonText}
              bg={"bg-blue-500"}
              hoverbg={"bg-blue-500"}
              textcolor={"text-white"}
              hovertxtcolor={"text-white"}
              val={1}
              scrollToOpenPositions={scrollToOpenPositions}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SectionIntro;
