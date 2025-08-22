"use client";

import HeroSection from "../../../../../components/ServiceComponent/(Design)/SubHeroComponent/index.jsx";
import ImageSection from "../../../../../components/ServiceComponent/(Design)/imageComponent";
import CapabilitySection from "../../../../../components/ServiceComponent/(Design)/Capabilities";

import ScrollingText from "../../../../../components/ServiceComponent/ScrollingText/index.jsx";
import WorkSection from "../../../../../components/ServiceComponent/(Design)/workComponent/blog/WorkSection.jsx";
import LeftImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/leftImageandText.jsx";
import RightImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/RightImageAndText.jsx";
import BrandSection from "../../../../../components/brand/brand.jsx";
import TestimonialSection from "../../../../../components/testimonial/TestimonialSection.jsx";
import BlogSection from "../../../../../components/blog/BlogSection.jsx";
import FaqAccordion from "../../../../../components/FAQ/faqaccordian.jsx";
import { DesignCapabilitiesData, DesignHeroData, eCommereceServicesCardData, FirstEdgeData, imageData, SecondEdgeData, ThirdEdgeData, WorkSectionData } from "../../../../../api/ServiceData/(Design)/eCommerec/index.js";
import ServicesCard from "../../../../../components/ServiceComponent/(Design)/ServicesCard/index.jsx";





const eCommerec = () => {
   
  return (
    <div className="bg-black text-white">
      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <WorkSection WorkSectionData={WorkSectionData} />
      <LeftImageText data={FirstEdgeData} />
      <ScrollingText />
      <ServicesCard ServicesCardData={eCommereceServicesCardData}/>
      <RightImageText data={SecondEdgeData} />
      <LeftImageText data={ThirdEdgeData} />
     <BrandSection
        flexStart={"justify-start"}
        textColor={"text-white"}
        heading={"Tools we employ for our custom-designed online stores."}
        bgColor={"bg-white/5"}
        font={"md:text-5xl"}
        dot={"false"}
        mb={"mb-12"}
        w70={"md:w-[70%]"}
        padding={"py-12 px-3"}
        mheading={"mb-12"}
        width={"2xl:max-w-[1500px]"}
      />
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

export default eCommerec;
