"use client";

import { logos } from "../../api/HomeData";
import SectionIntro from "../introSection";
import ScrollingRow from "./ScrollingRowImages";

const RollingImages = ({RollingImage,RollingData,scrollToOpenPositions }) => {
  
  return (
    <section className="pt-5">
      <SectionIntro center={"justify-center"} data={RollingData} scrollToOpenPositions={scrollToOpenPositions} />
      <div className="relative my-10 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-white to-transparent z-10" />
        <ScrollingRow images={RollingImage} from={0} to={"-100%"} />
      </div>
    </section>
  );
};

export default RollingImages;
