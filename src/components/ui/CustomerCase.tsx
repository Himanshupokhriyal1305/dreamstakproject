
const clients = [
  {
    src: './images/CustomerCase.png',
    title: "Client - A description words",
    subtitle: "Loremipsum",
  },
  {
    src: './images/CustomerCase1.png',
    title: "Client - A description words",
    subtitle: "Loremipsum",
  },
  {
    src: './images/CustomerCase3.png',
    title: "Client - A description words",
    subtitle: "Loremipsum",
  },
];

const CustomerCase = () => {
  return (
    <section className="py-16 px-6 md:px-20">
      {/* Heading */}
      {/* <h2
        className="text-4xl md:text-5xl font-bold mb-10"
        style={{ fontFamily: "'Abril Fatface', serif" }}
      >
        Our Clients
      </h2> */}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {clients.map((client, index) => (
          <div
            key={index}
            className="relative group overflow-hidden rounded-md shadow-lg"
          >
            {/* Image */}
            <img
              src={client.src}
              alt={client.title}
              className="w-full object-cover transform group-hover:scale-105 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute font-default inset-0 bg-black/50 group-hover:bg-black/60 transition-all duration-500 flex items-end">
              <div className="p-6 text-white">
                <p className="text-[21px] font-default ">{client.title}</p>
                <p className="text-sm opacity-90">{client.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerCase;
