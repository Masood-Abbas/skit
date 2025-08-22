"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionIntro from "../introSection";
import React, { forwardRef } from "react";


const JobList = forwardRef(({ jobs, imageRollingData2 }, ref) => {
  return (
      <div ref={ref} className="space-y-4 w-[95%] 2xl:max-w-[1500px] mx-auto py-10">
      <div className="mb-7">
      <SectionIntro center={"justify-center"} data={imageRollingData2}/>
      </div>
        {jobs.map((job, idx) => {
          const isOpen = job.status === "open";

        return (
          <div
            key={idx}
            className={`flex items-center justify-between p-6 rounded-xl shadow-sm md:gap-10
              ${isOpen ? "bg-blue-100 hover:-translate-y-1 hover:bg-[#007FFF52] " : "bg-gray-100 text-gray-400"} transition-transform duration-300`}
          >
            {/* Status */}
           
              <p
                className={`px-3 py-1 text-[14px] rounded-full ${
                  isOpen ? "bg-blue-500 text-white" : "bg-gray-300 text-gray-600"
                }`}
              >
                {isOpen ? "Open" : "Job Filled"}
              </p>

            {/* Title with Link */}
            <p
              className={` text-[14px] md:text-[19px] font-medium ${
                isOpen ? "text-black" : "text-gray-400"
              }`}
            >
              {isOpen ? (
                <Link href={`/contact`} className="hover:underline">
                  {job.title}
                </Link>
              ) : (
                job.title
              )}
            </p>

            {/* Type */}
            <p className="text-[13px] md:text-[19px]">{job.type}</p>

            {/* Arrow (static, no link anymore) */}
            <p>
              <span
                className={`px-4 py-2 flex items-center justify-center rounded-full ${
                  isOpen
                    ? "bg-black text-white"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                <ArrowRight size={18} />
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
});

export default JobList;
