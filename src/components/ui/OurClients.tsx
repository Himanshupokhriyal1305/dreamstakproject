
export default function OurClients() {
  const clients = [
    { src: '/images/OurClient.png', alt: "Rishihood University" },
    { src: '/images/OurClient1.png', alt: "Ashoka University" },
    { src: '/images/OurClient2.png', alt: "Konnect Agro" },
    { src: '/images/OurClient3.png', alt: "Vauna Lall Makeup Academy" },
  ];

  return (
    <section className="OurClients bg-[#f9f7f3] py-16 px-6 md:px-20">
      {/* Heading */}
      <h2
        className="text-[48px] md:text-[56px] font-bold leading-[64px] mb-10 text-black"
        style={{ fontFamily: "'Abril Fatface', serif" }}
      >
        Our Clients
      </h2>

      {/* Client Logos */}
      <div className="flex  items-center justify-start gap-2 md:gap-16">
        {clients.map((client, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-18 md:w-40 lg:w-60 hover:opacity-80 transition"
          >
            <img
              src={client.src}
              alt={client.alt}
              className="w-full h-auto object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
