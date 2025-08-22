import EdgeImage from "./EdgeImage";
import TextEdge from "./textEdge";

const RightImageText = ({ data,width }) => {
  return (
    <section className="text-white w-[95%] 2xl:max-w-[1500px] mx-auto mt-[60px] mb-9">
      <div className="flex flex-col md:flex-row items-center justify-between gap-5">
        
        {/* Image on mobile only (above text) */}
        <EdgeImage
          imageSrc={data.imageSrc}
          imageheight={data.imageheight}
          lgImageHeight={data.lgImageHeight}
          altText="Laptop Mockup"
          className="md:hidden "
        />

        {/* Text always visible */}
        <TextEdge
          width={width}
          heading={data.heading}
          subheading={data.subheading}
          description={data.description}
          {...(data.bullets && { bullets: data.bullets })}
          btnText={data.btnText}
        />

        {/* Image on desktop only (after text) */}
        <EdgeImage
          imageSrc={data.imageSrc}
          imageheight={data.imageheight}
          lgImageHeight={data.lgImageHeight}
          altText="Laptop Mockup"
          className="hidden md:block"
        />
      </div>
    </section>
  );
};

export default RightImageText;
