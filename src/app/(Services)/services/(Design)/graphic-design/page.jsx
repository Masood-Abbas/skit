"use client";

import HeroSection from "../../../../../components/ServiceComponent/(Design)/SubHeroComponent/index.jsx";
import ImageSection from "../../../../../components/ServiceComponent/(Design)/imageComponent";
import CapabilitySection from "../../../../../components/ServiceComponent/(Design)/Capabilities";
import ScrollingText from "../../../../../components/ServiceComponent/ScrollingText/index.jsx";
import WorkSection from "../../../../../components/ServiceComponent/(Design)/workComponent/blog/WorkSection.jsx";
import LeftImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/leftImageandText.jsx";
import TestimonialSection from "../../../../../components/testimonial/TestimonialSection.jsx";
import BlogSection from "../../../../../components/blog/BlogSection.jsx";
import FaqAccordion from "../../../../../components/FAQ/faqaccordian.jsx";
import ServicesCard from "../../../../../components/ServiceComponent/(Design)/ServicesCard/index.jsx";
import OfferServices from "../../../../../components/ServiceComponent/OfferServices/index.jsx";
import {
  DesignCapabilitiesData,
  DesignHeroData,
  FirstEdgeData,
  graphicServicesCardData,
  imageData,
  OfferServicesData,
  WorkSectionData,
} from "../../../../../api/ServiceData/(Design)/GraphicDesign/index.js";


const GraphicDesign = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <WorkSection WorkSectionData={WorkSectionData} />
      <LeftImageText data={FirstEdgeData} />
      <OfferServices OfferServicesData={OfferServicesData} />
      <ScrollingText />
      <ServicesCard ServicesCardData={graphicServicesCardData} />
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

export default GraphicDesign;
