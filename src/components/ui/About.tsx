const ScrollToSale = () => {
  return (
    <section className="about relative w-full bg-[#E9D9C5] overflow-hidden">
      {/* Background Image Section */}
      <div className="relative">
        <img
          src="/images/about1.png"
          alt="Circular Pattern"
          className="w-full h-[220px] sm:h-[300px] md:h-[550px] object-cover"
        />

        {/* Thin Top Pink Line */}
        <div className="absolute top-0 left-0 w-full h-[0px] bg-pink-400"></div>

        {/* Beige Overlay Text Card */}
        <div className="absolute bottom-0 left-0 bg-alt w-[50%] sm:w-[50%] md:w-[55%] lg:w-[48%] px-4 sm:px-8 md:px-10 py-4 md:py-6">
          <p className="text-[22px] leading-[32px] sm:text-[32px] sm:leading-[45px] md:text-[40px] md:leading-[55px] lg:text-[64px] lg:leading-[80px] font-bold">
            Your Partner From <br /> Scroll to Sale.
          </p>
        </div>
      </div>

      {/* Bottom Content Section */}
      <div className="bg-[#E9D9C5] text-[#1C1C1C] py-12 sm:py-16 md:py-20 px-5 sm:px-10 md:px-20">
        <div className="grid  md:grid-cols-12 items-center gap-10 md:gap-16">
          {/* Left Image */}
          <div className="flex col-span-4 justify-center md:justify-center">
            <img
              src="/images/about2.png"
              alt="Flow Diagram"
              className="w-60 sm:w-[350px] md:w-[500px] h-auto object-contain"
            />
          </div>

          {/* Right Paragraph */}
          <div className="flex justify-center col-span-8 md:justify-center">
          <p className=" text-[24px] leading-[26px] md:text-[44px] md:leading-[52px] w-2xl ">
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
