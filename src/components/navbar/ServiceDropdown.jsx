'use client';
import Image from 'next/image';
import Link from 'next/link';

const ServiceDropdown = ({ subLinks, textColor, dropdownColor,rightbgcolor,hoverDrop }) => (
  <div className={`w-[600px] ${dropdownColor ?? "bg-white"} shadow-lg rounded-xl p-6 flex gap-2  `}>
    
    {/* Left side */}
    <div className="w-[60%] space-y-1 ">
      {subLinks.map((item, i) => (
        <Link key={i} href={item.href} className="block group">
          <div className={`cursor-pointer rounded-md p-2 transition-colors ${hoverDrop}`}>
            <p className={`font-semibold text-base ${textColor ?? "text-black"}`}>{item.title}</p>
            <p className={`${textColor ?? "text-[#0009]"} text-sm`}>{item.desc}</p>
          </div>
        </Link>
      ))}
    </div>

    {/* Right side */}
     <Link href="/services" className="w-[40%]">
    <div className={`${rightbgcolor ?? "bg-[#FAFAFA66]"} rounded-lg flex flex-col p-4 ${hoverDrop} transition-colors cursor-pointer h-full`}>
      <h4 className="font-semibold text-base">View all Services</h4>
      <p className={`text-sm ${textColor ?? "text-[#0009]"} mb-4 w-[80%]`}>
        We don’t stop there, check out all the services we offer at Sky IT
      </p>
      <div className="relative flex-1 w-full rounded-md overflow-hidden">
        <Image
          src="/Images/navimage.jpg"
          alt="Team"
          fill
          className="object-cover"
        />
      </div>
    </div>
  </Link>
  </div>
);

export default ServiceDropdown;
