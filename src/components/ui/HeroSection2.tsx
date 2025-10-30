export default function ImpactSection() {
  const stats = [
    {
      icon: "💰",
      label:
        "Today’s users know exactly how to navigate the digital noise — finding what they want and skipping what they don’t.",
    },
    {
      icon: "📉",

      label:
        "We position your brand where it matters most, turning fleeting attention into meaningful interaction.",
    },
  ];

  return (
    <section className="bg-[#FAF9F7] py-20 px-6 md:px-20 text-gray-900">
      {/* Heading */}
      <h2 className="font-semibold text-[28px] md:text-[36px] leading-[46px] max-w-4xl">
        Content is
      </h2>
      <h2 className="font-semibold text-[28px] md:text-[36px] leading-[46px] max-w-4xl">
        Everywhere,
      </h2>
      <h2 className="font-semibold text-[28px] md:text-[36px] leading-[46px] max-w-4xl">
        but Attention is Scarce.
      </h2>

      {/* Stats */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {stats.map((stat, index) => (
          <div key={index} className="text-left">
            {/* Icon + Value */}
            <div className="relative flex items-center gap-3 mb-2">
              {/* Circle Background */}
              <div className="w-31 h-31 bg-[#EBDACD] rounded-full flex items-center justify-center text-xl">
                <p className="text-gray-800">{stat.icon}</p>
              </div>
            </div>

            <p
              className="text-[28px] leading-[26px] font-semibold text-gray-900"
              style={{ fontFamily: "'Abril Display', serif" }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
