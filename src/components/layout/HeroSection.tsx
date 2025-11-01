
export default function HeroSection() {
  const navItems = ["About", "Impact", "Services", "Customer Case", "Contact"];

  return <section className="hero-section text-center py-5 bg-accent">
      <div className="container mx-auto px-md">
        <img src= "/images/hero_logo.png"
          alt="Dermastack Banner"
          className="mx-auto rounded max-mw-[372px] max-mw-[1024px]"
          height={180}
          width={1226}
        />

        <nav className="w-full mt-md">
          <ul
            className="flex flex-wrap justify-center gap-sm lg:gap-md font-bold 

 "
          >
            {navItems.map((item, index) => (
              <a
                key={index}
                className="font-alt text-[12px] lg:text-[20px] leading-[48px] text-black hover:text-alt1 "
              >
                {item}
              </a>
            ))}
          </ul>
        </nav>

        <div className="text-center mt-10 text-secondary text-[44px] leading-[55px] md:text-[80px]  md:leading-[100px]">
          <span className="block">Making</span>
          <span className="block">Digital Dreams</span>
          <span className="block">Come True</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-center py-16 px-6 lg:px-20 gap-6">
          <div className="flex justify-center lg:justify-end items-center lg:col-span-7">
            <div className="flex justify-center items-center w-30 h-30 rounded-full bg-[#e9b4b4] text-white font-semibold text-2xl">
              Scroll
            </div>
          </div>

          <div className="flex justify-center lg:justify-end items-center lg:col-span-5">
            <button className="border-2 border-gray-800 px-6 py-5  text-gray-900 font-semibold hover:bg-gray-900 text-xl hover:text-white transition-all duration-300 flex items-center gap-2">
              Get in Touch
              <span className="text-xl">↓</span>
            </button>
          </div>
        </div>

     
      </div>
    </section>;
  
}
