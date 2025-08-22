"use client";



import { aboutData, accordianData } from "../../api/HomeData";
import AboutSection from "../../components/about/aboutsection";
import Accordion from "../../components/accordian/accordian";
import BlogSection from "../../components/blog/BlogSection";
import BrandSection from "../../components/brand/brand";
import Experience from "../../components/HomeComponent/ExperienceSection/experience";
import ExpertiseSection from "../../components/HomeComponent/ExpertiseSection/ExpertiseSection";
import FaqAccordion from "../../components/FAQ/faqaccordian";
import HeroSection from "../../components/HomeComponent/hero/hero";

import ProjectsSection from "../../components/projectcard/ProjectsSection";
import TestimonialSection from "../../components/testimonial/TestimonialSection";




const home = () => {
  const initialvalue = 1;
  return (
    <>
      <div className="bg-[#f9f9f9] ">
        <HeroSection />
        <Accordion data={accordianData} value={initialvalue} />
        <BrandSection />
        <AboutSection
          title={aboutData.title}
          description={aboutData.description}
          buttonText={aboutData.buttonText}
        />
        <ProjectsSection />
        <ExpertiseSection />
        <TestimonialSection dots={"true"} btnbg={"bg-black"} btnTextColor={"text-white"} btnhoverbg={"hover:bg-white"} hoverbtnTextColor={"hover:text-black"} />
        <Experience />
        <div className="bg-[#ededed] py-8 mt-8">
        <BlogSection bgbtn={"bg-[#3399ff]"} btncolor={"text-white"} text={"Keep Abreast of Current Happenings"} btnContent={"Read all"}    />
        </div>
        <FaqAccordion dots={"true"} bgbtn={"bg-[#3399ff]"} btncolor={"text-white"} btnContent={"Read more"} />
      </div>
    </>
  );
};

export default home;
