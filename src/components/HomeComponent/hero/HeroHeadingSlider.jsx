"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { slides } from "../../../api/HomeData";

const HeroHeadingSlider = () => (
  <Swiper
    modules={[Autoplay]}
    autoplay={{ delay: 4000, disableOnInteraction: false }}
    loop
    className="h-auto"
  >
    {slides.map((slide) => (
      <SwiperSlide key={slide.id}>
        <h1 className="text-[32px]  md:text-[54px] 2xl:text-[80px] leading-none font-bold text-black cursor-pointer p-0 md:py-3 mask-[linear-gradient(to_right,rgba(0,0,0,0)_0%,rgb(0,0,0)_50%,rgb(0,0,0)_50%,rgba(0,0,0,0)_100%)] lg:p-6 mx-auto ">
          {slide.title}
        </h1>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default HeroHeadingSlider;
