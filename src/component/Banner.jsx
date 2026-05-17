import React from "react";

const Banner = () => {
  return (
    <div className="w-full h-[300px] md:h-[450px] relative mt-16">
      {/* Background Image */}
      <img
        src="https://i.postimg.cc/HLgxT7L7/3813030.jpg"
        alt="banner"
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-2xl md:text-5xl font-bold">
          Welcome to Our Website
        </h1>

        <p className="mt-3 text-sm md:text-lg max-w-xl">
          Build modern, fast and responsive web applications using React &
          Tailwind CSS
        </p>

        <button className="mt-5 px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Banner;
