'use client';
import { motion } from "framer-motion";
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import fadein from '../Varient';

import HeadingWithDot from "../DotCollision/HeadingWithDot";
import { testimonials } from "../../api/HomeData";



const  TestimonialSection=({textColor,bgColor,dots,btnTextColor,btnbg,hoverbtnTextColor,btnhoverbg})=> {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <motion.section
    variants={fadein("down", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
     className={`${bgColor??"bg-white"} ${textColor??"text-black"} rounded-2xl p-8 w-[95%] 2xl:max-w-[1500px] mx-auto shadow mb-10`}>
      {/* Heading */}
      <div className="mb-6">
      <HeadingWithDot title={"Testimonials"}  dot={dots ?? "false"} txtcolor={textColor}/>
      <h2 className="text-xl md:text-4xl font-bold mb-6">Few Words by Our Clients</h2>
      </div>

      <p className="text-2xl 2xl:text-[33px] font-medium mb-8 min-h-[160px] transition-opacity duration-300 ease-in-out">
        {t.text}
      </p>

      <div className="flex flex-wrap justify-between items-center mt-8">
        <div className="flex items-center gap-4">
          <img
            src={t.image}
            alt={t.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-sm">{t.name}</p>
            <p className="text-sm text-gray-500">{t.title}</p>
          </div>
        </div>
        <div className="flex justify-between   md:justify-end gap-4 mt-4 md:mt-0 w-full md:w-auto items-center">
          <button
            onClick={prev}
            className={`w-15 h-9 rounded-[20px] border border-gray-500 ${btnbg} ${btnTextColor} ${hoverbtnTextColor} ${btnhoverbg} flex items-center justify-center  transition `}
          >
            <ArrowLeft size={18} />
          </button>

          <div className={`text-sm ${textColor??"text-black"} tracking-wider font-medium`}>
            {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
          </div>

          <button
            onClick={next}
            className={`w-15 h-9 rounded-full border border-gray-500 ${btnbg} ${btnTextColor} ${hoverbtnTextColor} ${btnhoverbg} flex items-center justify-center  transition`}
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </motion.section>
  );
}
export default  TestimonialSection