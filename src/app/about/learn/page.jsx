/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <>
      <div>
        <Link
          href="/about"
          className="inline-flex items-center text-sm font-medium text-body hover:text-fg-brand">
          <svg
            className="w-4 h-4 me-1.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            fill="none"
            viewBox="0 0 24 24">
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"
            />
          </svg>
         Back
        </Link>
      </div>
      <section className="bg-gray-100 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
              Learn More
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Build Modern Websites <br /> With Tailwind CSS
            </h2>

            <p className="text-gray-600 text-lg mb-8">
              Tailwind CSS helps you build fully responsive and modern UI faster
              with utility-first classes. Create beautiful layouts without
              writing custom CSS.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white px-8 py-3 rounded-full font-semibold shadow-lg">
              Learn More
            </button>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
              alt="coding"
              className="rounded-3xl shadow-2xl w-full h-100 object-cover"
            />

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
              <h4 className="text-2xl font-bold text-gray-900">10K+</h4>
              <p className="text-gray-500">Developers Using Tailwind</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
