"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import ExploreAndArrowbtn from "../../../buttons/ExploreAndArrowbtn";



const InfoBusinessSection = ({infoCardsData}) => {
  const { cards, images, btnText, title, description } = infoCardsData;

  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto text-white py-12">
      {/* Heading */}
      <div className="mb-8 w-full md:w-[45%]">
        <h2 className="text-2xl font-semibold mb-2">{title}</h2>
        <p className="text-sm text-gray-300">{description}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-center justify-between">
    
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-[#1a1a1a] rounded-xl p-6 flex flex-col gap-3 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full hover:bg-blue-400 border border-white hover:border-transparent flex items-center justify-center transition-all">
                  <ArrowRight size={16} />
                </div>
                <h3 className="text-xl font-semibold transition-transform duration-300 hover:translate-x-4">
                  {card.title}
                </h3>
              </div>
              <p className="text-sm text-gray-300">{card.description}</p>
            </div>
          ))}

          {btnText && (
            <ExploreAndArrowbtn
              val={1}
              bg="bg-blue-400"
              hoverbg="bg-blue-400"
              textcolor="text-white"
              hovertxtcolor="text-white"
              content={btnText}
            />
          )}
        </div>

        {/* Right Column: Side-by-side tilted images with same height */}
        <div className="flex w-full lg:w-1/2 justify-center gap-12">
          {images.map((img, index) => (
            <div
              key={index}
              style={{
                transform: `rotate(${img.rotate}deg)`,
              }}
              className="transition-transform duration-300 hover:scale-105"
            >
              <div className={"h-[195px] w-[135px] md:h-[370px] md:w-[250px] overflow-hidden rounded-2xl shadow-2xl"}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoBusinessSection;
