import { Icon } from "@iconify/react";

export default function ImpactSection() {
  const stats = [
    {
      icon: <Icon icon="mdi:chart-finance" width="65" height="60" />,
      value: "$3.5M",
      label: "Sales Revenue ",
      label1: "Generated",

    },
    {
      icon: <Icon icon="material-symbols:partner-exchange" width="65" height="60" />,
      value: "75%",
      label: "Reduced ",
      label1: "Acquisition Costs",

    },
    {
      icon: <Icon icon="material-symbols:captive-portal" width="65" height="58" />,
      value: "300X",
      label: "Increased ",
      label1: "Website Traffic",

    },
  ];

  return (
    <section className="impact-section bg-accent  py-20 px-6 md:px-20 text-gray-900">
      {/* Heading */}
      <p
        className="font-semibold text-[22px] leading-[30px] md:text-[36px] md:leading-[46px] max-w-2xl"
      >
    We turn ambition into impact across Google, Meta, ChatGPT, and beyond — growing your visibility, traffic, customers, and revenue.
      </p>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12x">
        {stats.map((stat, index) => (
          <div key={index} className="text-left">
            {/* Icon + Value */}
            <div className="relative flex items-center ">
              {/* Circle Background */}
              <div className="w-[130px] h-[130px] bg-alt rounded-full flex items-center justify-center ">
                <div className="text-gray-800 pe-5">{stat.icon}
                <p
                className="text-[44px] leading-[70px] font-extrabold text-gray-900"
              >
                {stat.value}
              </p></div> 
              </div>

              {/* Value */}
              
            </div>
<hr className=" h-[2px] border-0 bg-black w-full sm:w-3/4  md:w-2/4" />

            {/* Label */}
            <p
              className="md:text-[36px] md:leading-[42px] leading-[30px] text-[26px] font-semibold text-gray-900"
            >
              {stat.label}
            </p>
            <p
              className="md:text-[36px] md:leading-[42px] leading-[30px] text-[26px]  font-semibold text-gray-900"
            >
              {stat.label1}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
