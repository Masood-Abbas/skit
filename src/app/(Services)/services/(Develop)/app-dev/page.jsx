"use client";

import BlogSection from "../../../../../components/blog/BlogSection.jsx";
import FaqAccordion from "../../../../../components/FAQ/faqaccordian.jsx";
import CapabilitySection from "../../../../../components/ServiceComponent/(Design)/Capabilities/index.jsx";
import ImageSection from "../../../../../components/ServiceComponent/(Design)/imageComponent/index.jsx";
import LeftImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/leftImageandText.jsx";
import ServicesCard from "../../../../../components/ServiceComponent/(Design)/ServicesCard/index.jsx";
import HeroSection from "../../../../../components/ServiceComponent/(Design)/SubHeroComponent/index.jsx";
import WorkSection from "../../../../../components/ServiceComponent/(Design)/workComponent/blog/WorkSection.jsx";
import TechSection from "../../../../../components/ServiceComponent/(Develop)/TechSection/index.jsx";
import ScrollingText from "../../../../../components/ServiceComponent/ScrollingText/index.jsx";
import TestimonialSection from "../../../../../components/testimonial/TestimonialSection.jsx";
import {
  DesignCapabilitiesData,
  DesignHeroData,
  FirstEdgeData,
  imageData,
  softwareServicesCardData,
  techData,
  techData2,
  WorkSectionData,
  TechnologyFlexData
} from "../../../../../api/ServiceData/(Develop)/app-dev/index.js";
import TechnologyFlexSection from "../../../../../components/ServiceComponent/(Design)/TechnologyFlexComponent.jsx/index.jsx";

const AppDev = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <WorkSection WorkSectionData={WorkSectionData} />
      <TechnologyFlexSection TechnologyFlexData={TechnologyFlexData} />
      <LeftImageText data={FirstEdgeData} />
      <TechSection techData={techData} dot="true" />
      <TechSection techData={techData2} dot="true" />
      <ScrollingText />

      <ServicesCard ServicesCardData={softwareServicesCardData} />
      <TestimonialSection bgColor={"bg-white/5"} textColor={"text-white"} />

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

      <FaqAccordion
        bgColor={"bg-white/5"}
        textColor={"text-white"}
        sqbg={"bg-[#333]"}
        sqtextColor={"text-white"}
      />
    </div>
  );
};

export default AppDev;
