"use client";
import Image from "next/image";

const WorkCard = ({ workData }) => {
  const { image, title, year, studio, tags } = workData;

  return (
    <div className="group  text-white rounded-xl overflow-hidden h-[400px] cursor-pointer">
      {/* Image Section (no hover effect) */}
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={200}
          height={300}
          className="w-full h-64 object-cover rounded-xl"
        />

        
<div className="absolute bottom-3 left-0 w-full 
                flex gap-2 flex-wrap justify-center z-10
                opacity-0 translate-y-3 transition-all duration-500 
                group-hover:opacity-100 group-hover:-translate-y-2">
  {tags?.map((tag, index) => (
    <span
      key={index}
      className="bg-white text-black text-xs px-2 py-1 rounded-full font-medium"
    >
      {tag}
    </span>
  ))}
</div>

      </div>

      {/* Text Section */}
      <div className="py-4 bg-transparent">
        <p className="text-base text-[#b1b1b1] mb-1 py-3">
          {year} • {studio}
        </p>
        <h3 className="text-[26px] leading-snug">{title}</h3>
      </div>
    </div>
  );
};

export default WorkCard;
