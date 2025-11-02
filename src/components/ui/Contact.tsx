// ❌ Remove this line if it's at the top
// import React from "react";

const Contact = () => {
  return (
    <section className="bg-[#EAD7C3] flex items-center justify-center px-6 md:px-10 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 w-full max-w-6xl">
        {/* 🟠 Left Side */}
        <div className="lg:col-span-4 flex flex-col">
          <p className="text-5xl md:text-6xl leading-[60px] font-semibold font-default text-black">
            Contact <br /> Us
          </p>
        </div>

        {/* 🟢 Right Side (Form) */}
        <div className="lg:col-span-8">
          <form className="space-y-4 font-light font-default">
            {/* Email */}
            <div>
              <label className="block text-2xl md:text-3xl text-black mb-1">
                Email<span className="text-red-600">*</span>
              </label>
              <input
                type="email"
                placeholder="mail@mail.com"
                className="w-full bg-transparent border-b border-black text-gray-700 placeholder:text-gray-500 focus:outline-none py-1"
              />
            </div>

            {/* Name */}
            <div>
              <label className="block text-2xl md:text-3xl text-black mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-transparent border-b border-black text-gray-700 placeholder:text-gray-500 focus:outline-none py-1"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-2xl md:text-3xl text-black mb-1">
                Message
              </label>
              <textarea
                rows={1}
                placeholder="I want to contact Dreamstack about..."
                className="w-full bg-transparent border-b border-black text-gray-700 placeholder:text-gray-500 focus:outline-none py-1 resize-none"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="bg-black text-white px-10 py-3 text-2xl md:text-3xl font-semibold rounded-md hover:bg-gray-800 transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
