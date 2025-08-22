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
import RightImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/RightImageAndText.jsx";
import {
  DesignCapabilitiesData,
  DesignHeroData,
  FirstEdgeData,
  FourthEdgeData,
  imageData,
  OfferServicesData,
  PhysiaclDesignServicesCardData,
  SecondEdgeData,
  ThirdEdgeData,
  WorkSectionData,
} from "../../../../../api/ServiceData/(Design)/PhysicalDesign/index.js";
import OfferServices from "../../../../../components/ServiceComponent/OfferServices/index.jsx";


const PhysicalDesign = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <WorkSection WorkSectionData={WorkSectionData} />
      <LeftImageText data={FirstEdgeData} />
      <RightImageText data={SecondEdgeData} />
      <LeftImageText data={ThirdEdgeData} />
      <RightImageText data={FourthEdgeData} />
      <ScrollingText />
      <OfferServices OfferServicesData={OfferServicesData} />
      <ServicesCard ServicesCardData={PhysiaclDesignServicesCardData} />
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

export default PhysicalDesign;
