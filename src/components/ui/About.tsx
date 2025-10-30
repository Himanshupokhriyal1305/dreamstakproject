
const ScrollToSale = () => {
  return (
    <section className="relative w-full bg-[#E9D9C5] overflow-hidden">
      {/* Background Image Section */}
      <div className="relative">
        <img
          src='/images/about1.png'
          alt="Circular Pattern"
          className="w-full h-[220px] sm:h-[300px] md:h-[420px] object-cover"
        />

        {/* Thin Top Pink Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-pink-400"></div>

        {/* Beige Overlay Text Card */}
        <div className="absolute bottom-0 left-0 bg-[#E9D9C5] w-[65%] sm:w-[70%] md:w-[55%] lg:w-[45%] px-6 sm:px-10 md:px-12 py-6 md:py-6 ">
          <h2
            className="text-2xl sm:text-3xl md:text-5xl font-bold leading-snug text-[#1C1C1C]"
            style={{ fontFamily: "'Abril Fatface', serif" }}
          >
            Your Partner From <br /> Scroll to Sale.
          </h2>
        </div>
      </div>

      {/* Bottom Content Section */}
      <div className="bg-[#E9D9C5] text-[#1C1C1C] py-12 sm:py-16 md:py-20 px-5 sm:px-10 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-16">
          {/* Left Image */}
          <div className="flex justify-center md:justify-end">
            <img
              src='/images/about2.png'
              alt="Flow Diagram"
              className="w-60 sm:w-72 md:w-[420px] h-auto object-contain"
            />
          </div>

          {/* Right Paragraph */}
          <div className="flex justify-center md:justify-start">
            <p className="text-base sm:text-lg md:text-2xl font-medium leading-relaxed  text-[#1C1C1C]">
              We map the user journey and orchestrate every digital touchpoint,
              blending content and platform at each step to create experiences
              that convert.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollToSale;
