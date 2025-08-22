"use client";
import Image from "next/image";
import { FaPlay } from "react-icons/fa";

const HowWeWork = ({ HowWorkData,height }) => {
  console.log(height)
  const { bgImage, heading, personImage, personName, personRole,} = HowWorkData;

  return (
    <section className="w-[95%] mx-auto mb-10">
      <div className={`relative w-full ${height ?? "h-[400px]"} rounded-2xl overflow-hidden`}>
        <Image
          src={bgImage}
          alt={heading}
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-white text-3xl sm:text-4xl md:text-[52px] font-bold mb-6">
            {heading}
          </h2>
          <div className="flex items-center gap-3 bg-white rounded-full px-4 py-2 shadow-md">
            <div className="w-12 h-12 rounded-full overflow-hidden relative">
              <Image
                src={personImage}
                alt={personName}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center ">
                <FaPlay  size={18} className="text-white" />
              </div>
            </div>
            <div className="text-left">
              <p className="text-base font-semibold ">
                Hear from {personName}
              </p>
              <p className="text-xs text-[#00000099]">{personRole}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowWeWork;
