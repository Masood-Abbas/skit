import Primarybtn from "../buttons/Primarybtn";
import HeadingWithDot from "../DotCollision/HeadingWithDot";

const AboutSection = ({ title, description, buttonText }) => {
  return (
    <section className="flex flex-col md:flex-row items-start gap-2 md:gap-17 2xl:gap-40 w-[95%] 2xl:max-w-[1500px] mx-auto mb-4">
      <HeadingWithDot title={title} textSize={"text-[24px]"}  fontweight={"font-normal"}/>
      <div className="flex-1">
        <p className="text-xl md:text-[26px] 2xl:text-[32px] leading-tight 2xl:font-semibold  text-black  mb-8">
          {description}
        </p>
        <Primarybtn
          text={buttonText}
          bg={"bg-black"}
          textcolor={"text-white"}
          hovertxtcolor={"text-white"}
          href={"/why-us"}
        />
      </div>
    </section>
  );
};
export default AboutSection;
