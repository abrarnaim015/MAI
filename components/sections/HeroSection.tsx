export function HeroSection() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-[#093389] text-white mx-5 rounded-lg"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl mt-36">
          <h1
            id="hero-heading"
            className="text-4xl font-bold leading-tight mb-4 lg:text-5xl"
          >
            We Are Ready to Help You
          </h1>
          <p className="text-lg text-blue-100 leading-relaxed">
            Aenean et augue leo. Sed pretium, odio a efficitur convallis, elit
            massa ullamcorper mi, sed dictum magna tellus eget magna
          </p>
        </div>
      </div>
    </section>
  );
}
