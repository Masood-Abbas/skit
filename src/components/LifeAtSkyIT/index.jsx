"use client";

import Image from "next/image";
import HeadingWithDot from "../DotCollision/HeadingWithDot";

const LifeAtSkySection = ({ data }) => {
  const { label, title, paragraphs, testimonial } = data;

  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto py-12 space-y-3">
    <div className="flex flex-col 2xl:flex-row justify-between items-start gap-3">
    <div className="2xl:w-[20%]">
      <HeadingWithDot
        title={label}
        txtcolor={"text-black"}
        textSize={"text-[24px]"}
        mb={"mb-0"}
      />
      </div>
      <h2 className="text-3xl md:text-[45px] font-semibold 2xl:font-normal mb-4">{title}</h2>
      <div className="space-y-4 2xl:w-[40%] mb-12 ">
        {paragraphs.map((para, idx) => (
          <p key={idx} className="text-[#1a1e2399] text-[13px]">
            {para}
          </p>
        ))}
      </div>
      </div>
      {testimonial && (
        <div className="bg-[#181A1B] text-white rounded-2xl p-6 flex flex-col md:flex-row items-stretch gap-6 shadow-lg">
          <div className="w-full md:hidden">
            <div className="relative h-[500px] w-full">
              <Image
                src={testimonial.image}
                alt="testimonial"
                fill
                className="rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-2 justify-between">
            <div className="flex ">
              {testimonial.avatars.map((url, i) => (
                <div key={i} className="w-10 h-10 relative">
                  <Image
                    src={url}
                    alt="team"
                    fill
                    className="rounded-full object-cover border-2 border-white"
                  />
                </div>
              ))}
            </div>

            <div>
              <div className="relative mt-4 flex items-start md:w-[30%]">
                <h3 className="text-white text-5xl ">"</h3>
                <p className="text-[26px] leading-tight ml-3">
                  {testimonial.quote}
                </p>
              </div>

              <div className="mt-4 ml-2">
                <p className=" text-sm">{testimonial.author}</p>
                <p className="text-sm ">{testimonial.role}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/3 hidden md:block">
            <div className="relative h-[500px] w-full">
              <Image
                src={testimonial.image}
                alt="testimonial"
                fill
                className="rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default LifeAtSkySection;
