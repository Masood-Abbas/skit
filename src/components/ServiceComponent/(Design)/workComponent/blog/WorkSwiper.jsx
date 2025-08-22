"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useState } from "react";
import WorkCard from "./WorkCard";
import "../../../../../app/(Services)/services/style.css"

const WorkSwiper = ({workCardsData}) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const handleSlideChange = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <div className="relative ">
      {!isBeginning && (
  <div
    className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"
  />
)}
{!isEnd && (
  <div
    className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"
  />
)}

      <Swiper
        spaceBetween={15}
        slidesPerView={1}
        navigation
        breakpoints={{
          1024: { slidesPerView: 4 },
          768: { slidesPerView: 2 },
        }}
        modules={[Navigation]}
        onSlideChange={handleSlideChange}
        className="absolute z-20 "
      >
        {workCardsData.map((workData, i) => (
          <SwiperSlide key={i}>
            <WorkCard workData={workData} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default WorkSwiper;
