import HeadingWithDot from "../../DotCollision/HeadingWithDot";

const OfferServices = ({ OfferServicesData }) => {
  const { heading, label, offeringData } = OfferServicesData;
  return (
    <div className="bg-black text-white my-15 w-[95%] 2xl:max-w-[1500px] mx-auto ">
      <HeadingWithDot
        title={heading}
        txtcolor="text-white"
        sdot={"bg-blue-100"}
      />
      <h3 className=" text-xl md:text-4xl font-bold my-4">{label}</h3>
      <div className="flex flex-wrap gap-6 justify-center w-[90%] mx-auto my-9">
        {offeringData.map((service) => (
          <div
            key={service.id}
            className="flex items-center justify-center border border-white/5 w-full sm:w-[45%] lg:w-[30%] 2xl:w-[23%] h-[220px] bg-[#1f1f1f] rounded-lg text-center text-2xl md:text-3xl font-medium hover:bg-[#2a2a2a] transition-all duration-300"
          >
            <div className="text-center leading-tight">
              {service.title.map((line, i) => (
                <span key={i}>
                  {line}
                  {i !== service.title.length - 1 && <br />}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OfferServices;
