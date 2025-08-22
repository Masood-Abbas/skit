import { AccordionData, heroData, HowWorkData, imageData, projectData,heroData2 } from "../../../api/why-us";
import Collabrate from "../../../components/collabrate";
import DataAccordions from "../../../components/FAQ/DataAccordions";
import HowWeWork from "../../../components/HowWork";
import ProjectsDelivered from "../../../components/ProjectsDelivered";
import ImageSection from "../../../components/ServiceComponent/(Design)/imageComponent";
import WhoWeare from "../../../components/WhoAreWE";

const WhyUs = () => {
  return (
    <section className="bg-[#f9f9f9] text-black ">
      <WhoWeare
       data={heroData}
        wfull={"sm:w-full"}
        fontweightheading={"font-semibold"}
      />
      {/* image */}
      <ImageSection imageData={imageData} />
      {/* collabrate */}
      <Collabrate
       data={heroData2}
       textsize={"md:text-[26px]"}
       fontweight={"font-normal"}
        wfull={"sm:w-full"}
      />
      <div className="2xl:max-w-[1500px] mx-auto flex flex-col 2xl:flex-row item-center 2xl:gap-2">
      <div className="2xl:w-[40%]">
      <ProjectsDelivered projects={projectData.projects}
        text={projectData.text}
        bgImage={projectData.bgImage}
        users={projectData.users}/>
        </div>
      <div className="2xl:w-[60%]">
      <HowWeWork HowWorkData={HowWorkData} height={"h-[300px]"} />
      </div>
      </div>
      {/* FAQ Section */}

      <DataAccordions AccordionData={AccordionData}  textColor = "text-black"
      accordTextColor= {"text-white"}
  dotColor = {"bg-blue-400"}
  btnBg = {"bg-[#3399ff]"}
  btnColor = {"text-white"}
  showDot = {"true"}
  bgColor = {"bg-black"} />
    </section>
  );
};

export default WhyUs;
