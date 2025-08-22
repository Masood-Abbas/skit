
import { Expertises } from "../../../api/ServiceData";
import BlogSection from "../../../components/blog/BlogSection";
import ExpertiesSection from "../../../components/ServiceComponent/ExpertiesSection";
import HeroSection from "../../../components/ServiceComponent/HeroSection";
import TextSection from "../../../components/ServiceComponent/ScrollingText";

const Services = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection />
      {Expertises.map((section, index) => (
        <ExpertiesSection
          key={index}
          heading={section.heading}
          description={section.description}
          data={section.data}
        />
      ))}
      <TextSection/>
      <BlogSection text={"Latest Update From Us"} bgColor={"bg-gray-50/5"} textColor={"text-white"} cardBgColor={"bg-[#ffffff0d]"} cardTextColor={"text-white"} bgBtn={"bg-white"} bgBtnHov={"hover:bg-black"} textBtn={"text-black"} textBtnHov={"text-white"} mb="mb-0" />
    </div>
  );
};

export default Services;
