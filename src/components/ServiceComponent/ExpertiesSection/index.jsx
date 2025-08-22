import Link from "next/link";

const ExpertiesSection = ({ heading, description, data }) => {
  return (
    <section className="w-[95%] 2xl:max-w-[1500px] mx-auto bg-black text-white space-y-8 mb-6">
      <h2 className="text-[70px] md:text-[160px] 2xl:text-[240px]  font-light 2xl:mb-20">{heading}</h2>
      <div className="flex flex-col 2xl:flex-row 2xl:gap-20">
      <div className="2xl:w-[45%]">
      <p className="text-[24px] md:text-[38px] 2xl:text-[40px] var(--font-inter)">{description}</p>
      </div>
      <div className="pt-8 2xl:w-[45%] space-y-6">
        {data.map((service) => (
          <Link
            key={service.id}
            href={service.href || "#"}
            className="group block border-b border-#fff3 pb-5 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <span className="text-[12px] text-white md:text-[16px]">{service.id}</span>
              <p className="text-[12px] md:text-[32px] 2xl:text-[28px] transition-transform duration-300 group-hover:translate-x-5 hover:text-blue-400 hover:underline">
                {service.title}
              </p>
            </div>
          </Link>
        ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiesSection;
