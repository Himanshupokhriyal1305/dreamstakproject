import { Icon } from "@iconify/react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white text-default py-12 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* LEFT SECTION */}
        <div>
          <p className="text-lg md:text-3xl leading-relaxed font-medium">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry’s standard dummy text
            ever since.
          </p>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col space-y-6">
          {/* Subscribe */}
          <div>
            <p className="font-medium text-lg text-default ">Subscribe Us</p>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full md:w-80 px-4 py-2 mt-2 rounded text-black focus:outline-none font-medium text-lg text-default bg-white"
            />
          </div>

          {/* Social Icons */}
          <div>
            <p className="font-medium text-lg text-default mt-2">Follow Us</p>
            <div className="flex gap-4 text-2xl">
              <a
                href="#"
                className="bg-white text-black rounded-full p-2 hover:bg-[#E3A6A1] transition"
              >
                <Icon
                  icon="flowbite:facebook-solid"
                  width="30"
                  height="30"
                />{" "}
              </a>
              <a
                href="#"
                className="bg-white text-black rounded-full p-2 hover:bg-[#E3A6A1] transition"
              >
                <Icon
                  icon="flowbite:linkedin-solid"
                  width="30"
                  height="30"
                />{" "}
              </a>
              <a
                href="#"
                className="bg-white text-black rounded-full p-2 hover:bg-[#E3A6A1] transition"
              >
<Icon icon="streamline-logos:x-twitter-logo-solid" width="30" height="30" />              </a>
              <a
                href="#"
                className="bg-white text-black rounded-full p-2 hover:bg-[#E3A6A1] transition"
              >
                <Icon
                  icon="basil:instagram-outline"
                  width="30"
                  height="30"
                />{" "}
              </a>
              <a
                href="#"
                className="bg-white text-black rounded-full p-2 hover:bg-[#E3A6A1] transition"
              >
                <Icon icon="basil:youtube-solid" width="30" height="30" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* LOGO + TEXT */}
      <div className="mt-16 flex flex-col items-center text-center">
        <img
          src='./images/hero_logo.png'
          alt="Dermastack Banner"
          className="invert brightness-0 saturate-0  "
        />
        <p className=" mt-5">Digital Marketing Agency</p>
                <p className=" mt-12">© 2025 All Rights Reserved by Dreamstack</p>

      </div>
    </footer>
  );
}
