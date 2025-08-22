"use client";
import { useRef } from "react";
import { imageRollingData, imageRollingData2, jobsData, lifeAtSkyData, RollingCardData, RollingImage } from "../../../api/careers";
import FaqAccordion from "../../../components/FAQ/faqaccordian";
import JobList from "../../../components/jobList";
import LifeAtSkySection from "../../../components/LifeAtSkyIT";
import RollingCards from "../../../components/RollingCards/RollingCardsSection";
import RollingImages from "../../../components/RollingImages/RollingImageSection";



const careers = () => {
   const openPositionsRef = useRef(null);

  const scrollToOpenPositions = () => {
    openPositionsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="bg-[#f9f9f9] text-black ">
    <RollingImages RollingData={imageRollingData}  RollingImage={RollingImage} scrollToOpenPositions={scrollToOpenPositions}/>
    <RollingCards RollingCardData={RollingCardData}/>
    <LifeAtSkySection data={lifeAtSkyData} />
    <JobList jobs={jobsData} imageRollingData2={imageRollingData2} ref={openPositionsRef}/>
    <FaqAccordion/>
    </section>
  );
}
export default careers;