const Hero = () => {
  return (
    <section className="h-full py-40  px-[6%]  text-white flex items-center">
      <div className="w-full">
        <p className="mb-8 text-xs tracking-[3px] text-gray-400">CREATIVE DIGITAL EXPERIENCE</p>

        <h1 className="text-[12vw] leading-10 tracking-[0.2rem] font-normal">
          We create digital
          <br />
          experiences that matter.
        </h1>

        <div className="mt-12 flex items-end justify-between">
          <p className="text-sm leading-6  text-gray-400">
            Design. Development.
            <br />
            Creative Solutions.
          </p>

          <button className="rounded-full border border-gray-600 px-6 py-3 text-sm transition-all duration-300 hover:bg-white hover:text-black">
            Explore Work ↗
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
