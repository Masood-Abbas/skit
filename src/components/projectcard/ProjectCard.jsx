"use client";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ data }) {
  const { imageSrc, label, link } = data; 

  return (
    <Link href={link ?? "#"} passHref>
      <div
        className={`cursor-pointer flex flex-col items-center justify-center border border-[#e2e8f0] bg-white rounded-lg py-10 px-6 2xl:py-15 w-full  transition duration-300 ease-in-out hover:shadow-[1px_0px_35px_6px_rgba(0,_0,_0,_0.1)]`}
      >
        <div className="mb-4">
          <Image
            src={imageSrc}
            alt={label}
            width={100}
            height={100}
            className="object-contain text-black"
          />
        </div>

        <p className="text-sm font-semibold 2xl:w-[80%] text-black text-center">{label}</p>
      </div>
    </Link>
  );
}
