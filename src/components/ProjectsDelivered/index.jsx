"use client";
import Image from "next/image";
import { Plus } from "lucide-react";

const ProjectsDelivered = ({ projects, text, bgImage, users }) => {
  return (
    <section className="w-[95%] mx-auto mb-10">
      <div className="relative w-full h-[300px] rounded-xl overflow-hidden">
        <Image
          src={bgImage}
          alt="Projects Delivered"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col justify-between px-3 pb-5 ">
          {/*  (400+ and text) */}
          <div>
            <h2 className="text-[#f9f9f9] text-[64px] ">
              {projects} <sup className="text-[#39f] text-[42px]">+</sup>
            </h2>
            <p className="text-[#f9f9f9] text-lg ">{text}</p>
          </div>

          {/* Bottom Section (Profile Images) */}
          <div className="flex items-center gap-2">
            {users?.map((user, index) => (
              <Image
                key={index}
                src={user.image}
                alt={user.name || `User ${index + 1}`}
                width={40}
                height={40}
                className="rounded-full "
              />
            ))}

            {/* Plus Icon */}
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center ">
              <Plus className="text-white" size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsDelivered;
