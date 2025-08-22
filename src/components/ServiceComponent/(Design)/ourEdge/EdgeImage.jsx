import Image from "next/image";

const EdgeImage = ({ imageSrc, imageheight = "h-[460px]", altText = "Hero Image",lgImageHeight ,className="" }) => {
  return (
    <div className={`relative w-full lg:w-1/2 flex justify-center ${className}`}>
      <div
        className={`relative w-full h-[300px] ${imageheight} ${lgImageHeight} shadow-2xl rounded-xl overflow-hidden`}
      >
        <Image
          src={imageSrc}
          alt={altText}
          fill
          className="object-cover rounded-xl"
        />
      </div>
    </div>
  );
};
export default EdgeImage;