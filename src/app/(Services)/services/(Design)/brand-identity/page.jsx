"use client";

import HeroSection from "../../../../../components/ServiceComponent/(Design)/SubHeroComponent/index.jsx";
import ImageSection from "../../../../../components/ServiceComponent/(Design)/imageComponent";
import CapabilitySection from "../../../../../components/ServiceComponent/(Design)/Capabilities";
import TechnologyFlexSection from "../../../../../components/ServiceComponent/(Design)/TechnologyFlexComponent.jsx/index.jsx";
import ScrollingText from "../../../../../components/ServiceComponent/ScrollingText/index.jsx";
import WorkSection from "../../../../../components/ServiceComponent/(Design)/workComponent/blog/WorkSection.jsx";
import LeftImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/leftImageandText.jsx";
import RightImageText from "../../../../../components/ServiceComponent/(Design)/ourEdge/RightImageAndText.jsx";
import BrandSection from "../../../../../components/brand/brand.jsx";
import TestimonialSection from "../../../../../components/testimonial/TestimonialSection.jsx";
import BlogSection from "../../../../../components/blog/BlogSection.jsx";
import FaqAccordion from "../../../../../components/FAQ/faqaccordian.jsx";
import {
  DesignCapabilitiesData,
  DesignHeroData,
  FirstEdgeData,
  imageData,
  SecondEdgeData,
  TechnologyFlexData,
  WorkSectionData,
} from "../../../../../api/ServiceData/(Design)/BrandIdentity/index.js";

const BrandIdentity = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection webDesignHeroData={DesignHeroData} />
      <ImageSection imageData={imageData} />
      <CapabilitySection webDesignCapabilitiesData={DesignCapabilitiesData} />
      <WorkSection WorkSectionData={WorkSectionData} />
      <LeftImageText data={FirstEdgeData} />
      <ScrollingText />
      <RightImageText data={SecondEdgeData} width="md:w-[30%]" />
      <TechnologyFlexSection
        TechnologyFlexData={TechnologyFlexData}
        width="md:w-[50%]"
      />
      <BrandSection
        flexStart={"justify-start"}
        textColor={"text-white"}
        heading={"Super clients we've partnered up recently."}
        bgColor={"bg-white/5"}
        font={"md:text-5xl"}
        dot={"false"}
        mb={"mb-12"}
        w70={"md:w-[70%]"}
        padding={"py-12 px-3"}
        mheading={"mb-12"}
        width={"2xl:max-w-[1500px]"}
      />
      <TestimonialSection
        bgColor={"bg-white/5"}
        textColor={"text-white"}
        btnbg={"bg-white"}
        btnTextColor={"text-black"}
        btnhoverbg={"hover:bg-black"}
        hoverbtnTextColor={"hover:text-white"}
      />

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

export default BrandIdentity;
