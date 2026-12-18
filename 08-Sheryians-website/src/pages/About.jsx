const About = () => {
  return (
    <section className="min-h-screen bg-[#111] px-[6%] py-20 text-white">
      <p className="mb-6 text-sm tracking-[3px] text-gray-400">ABOUT US</p>

      <h1 className="max-w-5xl text-5xl font-medium leading-tight md:text-7xl">
        We build creative digital experiences that help ideas become reality.
      </h1>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="mb-5 text-2xl font-semibold">Who We Are</h2>

          <p className="max-w-md leading-7 text-gray-400">
            We are a creative digital team focused on building modern, beautiful, and meaningful
            digital experiences.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-2xl font-semibold">What We Do</h2>

          <p className="max-w-md leading-7 text-gray-400">
            From creative design to modern web development, we transform ideas into digital products
            that people enjoy using.
          </p>
        </div>
      </div>

      <div className="mt-20 border-t border-gray-700 pt-10">
        <p className="text-3xl md:text-5xl">Design. Development. Creativity.</p>
      </div>
    </section>
  );
};

export default About;
