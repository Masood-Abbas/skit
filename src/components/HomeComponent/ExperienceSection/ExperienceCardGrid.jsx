"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { Plus } from "lucide-react";


const ExperienceCardGrid = ({ cards }) => {
  return (
    <section>
    {/*   less than 1500 */}
    <div className="grid grid-cols-1 md:grid-cols-2 2xl:hidden gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`flex flex-col md:flex-row ${
            index % 2 !== 0 ? "md:flex-row-reverse" : ""
          } gap-6 col-span-1 md:col-span-2`}
        >
          {/* Image Card */}
          <div className="w-full md:w-1/2 h-[300px] md:h-[400px] relative rounded-xl overflow-hidden">
            <Image
              src={card.image}
              alt={card.title || "Card Image"}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Text Card */}
          <div className="w-full md:w-1/2 bg-blue-100 rounded-xl p-8 flex flex-col justify-between h-[300px] md:h-[400px]">
            <div>
              <p className="text-black text-xl text-[22px]  mb-2">{card.subtitle}</p>
              <h2 className="text-4xl font-bold mb-4 text-[32px] text-black">{card.title}</h2>
            </div>
            <div className="text-black mt-auto">
              <p className="text-[72px] md:text-[96px] font-bold flex items-center">
                {card.years}
                {card.rating ? (
                  <sup className="ml-2">
                    <FaStar className="text-yellow-400 w-10 h-10" />
                  </sup>
                ) : (
                  <span className="ml-2">
                    <Plus className="w-15 h-15 font-extrabold text-black" />
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
    {/* greater than 1500 */}
    <section className="hidden 2xl:grid 2xl:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-2 col-span-1 md:col-span-2 gap-6"
        >
          {/* Image Card */}
          <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden">
            <Image
              src={card.image}
              alt={card.title || "Card Image"}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Text Card */}
          <div className="bg-blue-100 rounded-xl p-8 flex flex-col justify-between h-[300px] md:h-[400px]">
            <div>
              <p className="text-black text-xl mb-2">{card.subtitle}</p>
              <h2 className="text-4xl font-bold mb-4 text-black">
                {card.title}
              </h2>
            </div>
            <div className="text-black mt-auto">
              <p className="text-6xl font-bold flex items-center">
                {card.years}
                {card.rating ? (
                  <sup className="ml-2">
                    <FaStar className="text-yellow-400 w-5 h-5" />
                  </sup>
                ) : (
                  <span className="ml-2">
                    <Plus className="w-9 h-9 font-extrabold text-black" />
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      ))}
    </section>
    </section>
  );
};

export default ExperienceCardGrid;
