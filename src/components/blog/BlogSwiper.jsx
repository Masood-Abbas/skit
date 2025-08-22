"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useState } from "react";
import BlogCard from "./BlogCard";

const BlogSwiper = ({
  blogData,
  bgColor,
  textColor,
  cardBgColor,
  bgBtn,
  bgBtnHov,
  textBtn,
  textBtnHov,
}) => {
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateEdges = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  const getMask = () => {
    if (isBeginning && isEnd) {
      return "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 100%)";
    }
    if (isBeginning) {
      return "linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)";
    }
    if (isEnd) {
      return "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 100%)";
    }
    return "linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)";
  };

  return (
    <div className="relative">
      {/* Mask only on swiper slides */}
      <div
        style={{
          WebkitMaskImage: getMask(),
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskSize: "100% 100%",
          maskImage: getMask(),
          maskRepeat: "no-repeat",
          maskSize: "100% 100%",
        }}
      >
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          speed={800}
          breakpoints={{
            1500: { slidesPerView: 3, slidesPerGroup: 3 },
            1024: { slidesPerView: 4, slidesPerGroup: 4 },
            768: { slidesPerView: 3, slidesPerGroup: 3 },
            0: { slidesPerView: 1, slidesPerGroup: 1 }, 
          }}
          modules={[Navigation]}
          onSwiper={(swiper) => {
            updateEdges(swiper);
            swiper.on("slideChange", () => updateEdges(swiper)); 
          }}
        >
          {blogData.map((blog, i) => (
            <SwiperSlide key={i}>
              <BlogCard
                blog={blog}
                cardBgColor={cardBgColor}
                textColor={textColor}
                bgBtn={bgBtn}
                bgBtnHov={bgBtnHov}
                textBtn={textBtn}
                textBtnHov={textBtnHov}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom navigation outside the mask */}
      <div className="custom-prev swiper-button-prev"></div>
      <div className="custom-next swiper-button-next"></div>
    </div>
  );
};

export default BlogSwiper;
