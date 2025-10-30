import { useState } from "react";

const serviceCategories = {
  "Digital Discovery": [
    {
      id: 1,
      title: "Keyword & topic strategy aligned with business goals",
      img: "/images/services2.png",
    },
    {
      id: 2,
      title: "On-page & technical SEO enhancements",
      img: "/images/services3.png",
    },
    {
      id: 3,
      title: "AI Assistant visibility (ChatGPT, Gemini, Perplexity, etc.)",
      img: "/images/services4.png",
    },
    {
      id: 4,
      title: "Digital Discovery optimisation for ranking & readability",
      img: "/images/services5.png",
    },
    {
      id: 5,
      title: "Digital PR & backlinks from credible domains",
      img: "/images/services6.png",
    },
  ],

  "Digital Discovery Marketing": [
    {
      id: 1,
      title: "PPC campaigns that convert",
      img: "/images/services2.png",
    },
    {
      id: 2,
      title: "Meta & Google Ads optimization",
      img: "/images/services3.png",
    },
    {
      id: 3,
      title: "Digital Discovery reporting dashboards",
      img: "/images/services4.png",
    },
    {
      id: 4,
      title: "Ad creatives & copy testing",
      img: "/images/services5.png",
    },
    { id: 5, title: "ROI & conversion tracking", img: "/images/services6.png" },
  ],

  "Digital Discovery & CRM": [
    {
      id: 1,
      title: "Customer segmentation strategy",
      img: "/images/services2.png",
    },
    { id: 2, title: "CRM automation workflows", img: "/images/services3.png" },
    {
      id: 3,
      title: "Data dashboarding & insights",
      img: "/images/services4.png",
    },
    {
      id: 4,
      title: "Attribution & data modeling",
      img: "/images/services5.png",
    },
    {
      id: 5,
      title: "Customer retention Digital Discovery",
      img: "/images/services6.png",
    },
  ],

  "Web & UX": [
    {
      id: 1,
      title: "Modern UI/UX design strategy",
      img: "/images/services2.png",
    },
    {
      id: 2,
      title: "Responsive website development",
      img: "/images/services3.png",
    },
    {
      id: 3,
      title: "User testing & optimization",
      img: "/images/services4.png",
    },
    {
      id: 4,
      title: "Figma prototypes & mockups",
      img: "/images/services5.png",
    },
    {
      id: 5,
      title: "Accessibility & speed improvement",
      img: "/images/services6.png",
    },
  ],

  "Digital Discovery & Creative": [
    {
      id: 1,
      title: "Brand storytelling & Digital Discovery calendars",
      img: "/images/services2.png",
    },
    {
      id: 2,
      title: "Video & visual campaign design",
      img: "/images/services3.png",
    },
    {
      id: 3,
      title: "Copywriting for engagement",
      img: "/images/services4.png",
    },
    {
      id: 4,
      title: "Blog & social Digital Discovery strategy",
      img: "/images/services5.png",
    },
    {
      id: 5,
      title: "Creative direction & shoots",
      img: "/images/services6.png",
    },
  ],
};

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("Digital Discovery");
  const currentServices = serviceCategories[activeCategory];

  return (
    <section className="bg-[#E9D9C5] text-[#333] py-16 px-6 md:px-16 transition-all duration-500">
      <h2
        className="text-4xl md:text-5xl text-center font-bold mb-4 font-default"
      >
        {activeCategory === "Digital Discovery"
          ? "Get Found First"
          : activeCategory}
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 ">
        {/* 🟠 Left Sidebar */}
        <div>
          <h3 className="uppercase text-sm tracking-widest mb-14 font-semibold text-gray-700">
            Services
          </h3>
          <ul className="space-y-3 text-lg">
            {Object.keys(serviceCategories).map((category) => (
              <li
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer transition-all duration-200 ${
                  activeCategory === category
                    ? "font-bold underline underline-offset-4 text-black"
                    : "text-gray-700 hover:text-black"
                }`}
              >
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* 🟢 Right Content */}
        <div className="lg:col-span-3 transition-all duration-300">
          <div className="bg-white text-center flex justify-center">
            <p className="text-[19px]  w-5xl  py-4">
              {activeCategory === "Digital Discovery"
                ? "Whether it’s SEO, YouTube or AI, people are doing the searching — and we know exactly what they’re looking for! Our Digital Discovery services ensure you’re one of the top brands visible when customers begin their search journey."
                : `Explore our ${activeCategory} services designed to help your brand perform better and grow consistently across channels.`}
            </p>
          </div>
          {/* 🧩 Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 mt-3">
            {currentServices.map((item) => (
              <div
                key={item.id}
                className="bg-white  overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.03] transition-transform duration-300"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[300px] object-cover"
                />
                <div className="bg-[#333] text-white px-4 pt-4 h-[100px] flex flex-col justify-between">
                  <span className="text-sm font-semibold opacity-70">
                    {item.id < 10 ? `0${item.id}` : item.id}.
                  </span>
                  <p className="text-sm leading-snug w-3/4">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
