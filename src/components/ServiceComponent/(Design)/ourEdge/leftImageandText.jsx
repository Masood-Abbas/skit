import EdgeImage from "./EdgeImage";
import TextEdge from "./textEdge";


const  LeftImageText=({ data })=> {
  return (
    <section className=" text-white w-[95%] 2xl:max-w-[1500px] mx-auto mt-19">
      <div className="flex flex-col md:flex-row items-center justify-between gap-5">
        <EdgeImage imageSrc={data.imageSrc}  imageheight={data.imageheight}  lgImageHeight={data.lgImageHeight} altText="Laptop Mockup" />
        <TextEdge
          heading={data.heading}
          subheading={data.subheading}
          description={data.description}
          bullets={data.bullets}
          btnText={data.btnText}
        />
      </div>
    </section>
  );
}
export default  LeftImageText