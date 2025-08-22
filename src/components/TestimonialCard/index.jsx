"use client";

import Image from "next/image";

const TestimonialCard = ({ testimonials }) => {
  return (
    <div className="flex flex-wrap w-[80%] sm:w-[60%] md:w-[80%] lg:w-[75%] xl:w-[70%] 2xl:max-w-[1500px] mx-auto justify-center gap-8">
      {testimonials.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col pt-2 w-full  md:w-[42%] 2xl:w-[22%] overflow-hidden shadow-lg"
        >
          {/* Top Logo Section */}
          <div className="relative h-70 xl:h-90 w-full">
            <Image
              src={item.logo}
              alt={item.name}
              fill
              className="object-cover rounded-xl hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Bottom Testimonial Section */}
          <div className="bg-black text-white p-4 flex flex-col space-y-3">
            {/* Avatar + Name */}
            <div className="flex items-center gap-3">
              <img
                src={item.avatar}
                alt={item.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-[14px]">{item.name}</p>
                <p className="text-[14px] ">{item.role}</p>
              </div>
            </div>

            {/* Quote */}
            <p className="text-xs  leading-relaxed">
              “{item.quote}”
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TestimonialCard;
