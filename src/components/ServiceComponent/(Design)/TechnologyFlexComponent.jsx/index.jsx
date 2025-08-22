"use client";

import HeadingWithDot from "../../../DotCollision/HeadingWithDot";


const TechnologyFlexSection = ({TechnologyFlexData,width}) => {
  const {label,heading,services}=TechnologyFlexData
  return (
    <section className="pt-20 pb-10 my-10 ">
    <div className="w-[95%] 2xl:max-w-[1500px] mx-auto bg-white/5 p-5 rounded-lg" >
      <HeadingWithDot title={label} txtcolor={"text-white"} textSize={"text-[20px]"} />
      <h2 className={`text-3xl sm:text-4xl md:text-[44px]   mb-16 ${width}`}>
        {heading}
      </h2>

      {/* Services Flexbox */}
      <div className="flex justify-between flex-wrap gap-x-12 gap-y-12">
        {services.map((service, index) => (
          <div
            key={index}
            className="flex  w-[100%]  md:w-[31%] 2xl:w-[30%] gap-5"
          >
            <div className="w-[100%] border-b border-[#fafafa1a] pb-9">
              <div className="flex item-start gap-4 mb-4">
                <div className="w-[30px] h-9 bg-blue-500 rounded-md mt-1" />
                <h3 className="text-[32px] text-[#fffc] h-9   transition-transform duration-300 hover:translate-x-2">
                  {service.title}
                </h3>
              </div>

              {/* Text */}
              <div>
                <p className="text-[19px] text-[#fffc] leading-tight transition-transform duration-300 hover:translate-x-2">{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default TechnologyFlexSection;
