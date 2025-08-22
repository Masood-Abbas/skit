// components/Testimonials.js
import SectionIntro from "../../../components/introSection";
import TestimonialCard from "../../../components/TestimonialCard";
import ScrollingText from "../../../components/ServiceComponent/ScrollingText";
import WorkSection from "../../../components/ServiceComponent/(Design)/workComponent/blog/WorkSection";
import BlogSection from "../../../components/blog/BlogSection";
import { Data, testimonials, WorkSectionData } from "../../../api/Testimonials";

export default function Testimonials() {
  return (
    <section className="bg-black text-white py-8 ">
      <div className="mb-12">
        <SectionIntro
          center={"justify-center"}
          data={Data}
          textcolor={"text-white"}
          textSize={"text-[20px]"}
        />
      </div>
      <TestimonialCard testimonials={testimonials} />
      <ScrollingText />
      <div className="mb-12">
        <WorkSection WorkSectionData={WorkSectionData} />
      </div>
      <BlogSection
              text={"Latest Update From Us"}
              bgColor={"bg-gray-50/5"}
              textColor={"text-white"}
              cardBgColor={"bg-[#ffffff0d]"}
              cardTextColor={"text-white"}
              bgBtn={"bg-white"}
              bgBtnHov={"hover:bg-black"}
              textBtn={"text-black"}
              textBtnHov={"text-white"}
              mb="mb-10"
              btnContent={"Read All"}
            />
    </section>
  );
}
