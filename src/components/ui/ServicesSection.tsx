
const ServicesSection = () => {
  return (
    <section className="services-section bg-accent ">
      {/* Top Section */}
      <div className="px-6 md:px-20 pt-12 md:pt-20">
        <p className="font-default text-[44px] leading-[50px]  md:text-[80px] md:leading-[80px] ">
          Make Your <br />
          Digital Dreams <br />
          Come True.
        </p>
      </div>

      {/* Middle Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 md:px-20 py-12 md:py-20">
        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src= '/images/services.png'
            alt="DreamStack Banner"
            className="w-[400px]  md:w-[600px] h-auto object-contain"
          />
        </div>

        {/* Right Text */}
        <div className="flex justify-center md:justify-start">
          <p className=" text-[24px] leading-[26px] md:text-[38px] md:leading-[44px] w-2xl ">
            Proven across categories, our team brings ideas to life with intent
            and impact. If you have a dream, we’ll help build it — the bigger,
            the better!
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bg-secondary px-6 md:px-20 py-10 md:py-16 ">
        <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 text-center md:text-left">
          {/* Icon (4 columns on md and up) */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <img
              src='/images/services1.png'
              alt="DreamStack Icon"
              className="w-16 sm:w-20 md:w-24 h-auto"
            />
          </div>

          {/* Text (8 columns on md and up) */}
          <div className=" md:col-span-8 flex flex-col justify-center items-center md:items-start">
            <p className="text-[30px] leading-[46px] md:text-[78px] md:leading-[90px] text-alt ">
              Build Your DreamStack
            </p>
            <p className="text-alt text-[16px] leading-[24px] md:text-[32px] md:leading-[40px] ">
              We fulfill aspirations for people and brands on digital. Whether
              it’s conversations, clicks, or conversions — we’ve got you
              covered.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
