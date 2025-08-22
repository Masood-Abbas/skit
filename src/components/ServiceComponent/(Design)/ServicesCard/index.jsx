import Image from "next/image";
import Link from "next/link";

const ServicesCard = ({ ServicesCardData }) => {
  return (
    <div className="bg-black text-white py-10 w-[95%] 2xl:max-w-[1500px] mx-auto">
      <div className="flex flex-col md:flex-row gap-6">
        {ServicesCardData.map((service, index) => (
          <Link
            href={service.link}
            key={service.id}
            className={`rounded-xl  ${
              index === 0 ? "md:w-[40%]" : "md:w-[60%]"
            } w-full block`}
          >
            <div className="relative h-70 md:h-95 w-full rounded-lg overflow-hidden">
              <Image
                src={service.image}
                alt={service.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
            <h2 className="text-2xl font-semibold mt-4">{service.title}</h2>
            <p className="text-md mt-2">{service.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ServicesCard;
