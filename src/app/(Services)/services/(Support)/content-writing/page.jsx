"use client";

import BlogSection from "../../../../../components/blog/BlogSection.jsx";
import FaqAccordion from "../../../../../components/FAQ/faqaccordian.jsx";
import CapabilitySection from "../../../../../components/ServiceComponent/(Design)/Capabilities/index.jsx";
import ImageSection from "../../../../../components/ServiceComponent/(Design)/imageComponent/index.jsx";
import LeftImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/leftImageandText.jsx";
import ServicesCard from "../../../../../components/ServiceComponent/(Design)/ServicesCard/index.jsx";
import HeroSection from "../../../../../components/ServiceComponent/(Design)/SubHeroComponent/index.jsx";
import ScrollingText from "../../../../../components/ServiceComponent/ScrollingText/index.jsx";
import TestimonialSection from "../../../../../components/testimonial/TestimonialSection.jsx";

import TechnologyFlexSection from "../../../../../components/ServiceComponent/(Design)/TechnologyFlexComponent.jsx/index.jsx";
import OfferServices from "../../../../../components/ServiceComponent/OfferServices/index.jsx";
import {
  DesignCapabilitiesData,
  DesignHeroData,
  FirstEdgeData,
  imageData,
  softwareServicesCardData,
  TechnologyFlexData,
  OfferServicesData
} from "../../../../../api/ServiceData/(Support)/content-writing/index.js";

const ContentWriting = () => {
  return (
    <div className="bg-black text-white">

      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <LeftImageText data={FirstEdgeData} />
      <ScrollingText />
      <TechnologyFlexSection TechnologyFlexData={TechnologyFlexData} />
      <ServicesCard ServicesCardData={softwareServicesCardData} />
      <OfferServices OfferServicesData={OfferServicesData} />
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

export default ContentWriting;
