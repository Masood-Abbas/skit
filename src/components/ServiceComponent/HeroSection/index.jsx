import HeadingWithDot from "../../DotCollision/HeadingWithDot";

const HeroSection = () => {
  return (
    <section className="w-[95%] 2xl:max-w-[1500px] border-b border-[#fff3] mx-auto flex flex-col justify-end text-white mb-9 pt-6">
      <HeadingWithDot
        title="Services"
        txtcolor="text-white"
        mb="mb-0"
        textSize="text-[md:16px]"
        mtext={"text-[12px]"}
      />

      <div>
        <h1 className="text-[32px] var(--font-inter)  md:text-[66px] 2xl:text-[90px] font-light leading-tight w-[40%] 2xl:w-[50%]">
          We’re a digital
          <br />
          software agency
          <br />
          with expertise
        </h1>
      </div>

      <div className="flex justify-start md:justify-end mt-3 mb-9">
        <p className="text-[16px] md:text-[24px] 2xl:text-[40px] var(--font-inter) leading-tight md:w-[30%] 2xl:w-[40%] text-left">
          We channel our enthusiasm for excellent aesthetics to audacious
          labels, providing something you can acclaim.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
