
import Image from "next/image";



const ImageSection = ({imageData}) => {
 const {imageUrl, imageAlt} = imageData
  return (
      <div className={`relative w-full h-[200px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px]`}>
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover"
        />
      </div>
  );
};

export default ImageSection;
