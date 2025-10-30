import images from "../../../public/images/AllImages";

export default function Navbar() {
  const navbarItems = ["Impact", "About", "Services", "Customer Case", "Contact"];

  return (
    <nav className="w-full flex justify-between items-center py-4 px-10 ">
      {/* Left Logo */}
      <img
        src={images.hero1}
        alt="Dermastack Banner"
        className="w-40 md:w-56 h-auto"
      />

      {/* Right Navbar Items */}
      <ul className="flex flex-wrap justify-end gap-6 md:gap-10 font-semibold text-lg">
        {navbarItems.map((item, index) => (
          <ol
            key={index}
            className="relative group cursor-pointer no-underline text-gray-800 transition-all duration-300"
          >
            {/* Text */}
            <span className="group-hover:text-[#E3A6A1]">{item}</span>

            {/* Red underline effect */}
            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-[#E3A6A1] transition-all duration-300 group-hover:w-full"></span>
          </ol>
        ))}
      </ul>
    </nav>
  );
}
