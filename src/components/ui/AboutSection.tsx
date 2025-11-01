import { Icon } from "@iconify/react";

const AboutSection = () => {
  return (
    <section className="bg-[#faf8f5] text-black pt-16 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-12   items-center gap-10 ">
        {/* LEFT CONTENT - 8 columns */}
        <div className="md:col-span-8 space-y-10">
          {/* Heading */}
          <p className="text-3xl sm:text-4xl md:text-[44px] font-extrabold md:leading-[50px]">
            Content is <br /> Everywhere,
            <br />
            but Attention is Scarce.
          </p>

          {/* Point 1 */}
          <div className="grid grid-cols-12 items-start gap-4">
            <div className="col-span-2 flex justify-end">
              <Icon
                icon="material-symbols:highlight-mouse-cursor-rounded"
                width="50"
                height="50"
                className="flex-shrink-0"
              />
            </div>

            <div className="col-span-10 pt-10">
              <p className="text-[18px] md:text-[43px] font-medium leading-[30px] md:leading-[50px] w-3/4">
                Today’s users know exactly how to navigate the digital noise —
                finding what they want and skipping what they don’t.
              </p>
            </div>
          </div>

          {/* Point 2 */}
          <div className="grid grid-cols-12 gap-8 items-start">
             {/* RIGHT SIDE - 6 columns (Heading or Title) */}
            <div className="col-span-12 md:col-span-4">
             
            </div>
            {/* LEFT SIDE - 6 columns (Icon + Text) */}
            <div className="col-span-12 md:col-span-8">
              <div className="grid grid-cols-12 items-start gap-4">
                {/* ICON */}
                <div className="col-span-2 flex justify-end">
                  <Icon
                    icon="dinkie-icons:hourglass-with-flowing-sand"
                    width="50"
                    height="50"
                    className="flex-shrink-0"
                  />
                </div>

                {/* TEXT */}
                <div className="col-span-10 pt-10">
                  <p className="text-[18px] md:text-[36px] font-medium leading-[30px] md:leading-[44px]">
                    We position your brand where it matters most, turning
                    fleeting attention into meaningful interaction.
                  </p>
                </div>
              </div>
            </div>

           
          </div>
        </div>

        {/* RIGHT IMAGE - 4 columns */}
        <div className="md:col-span-4 relative  absolute flex justify-center">
          <img
            src="/images/about.png"
            alt="Path Illustration"
            className="max-w-full  h-auto "
          />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
