import BreadCrumb from "@/component/BreadCrumb";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <>
      <BreadCrumb />
      <section className="w-full bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-800">About Us</h2>

            <p className="mt-4 text-gray-600 leading-relaxed">
              We are a passionate team focused on building modern, scalable, and
              user-friendly web applications. Our goal is to deliver
              high-quality digital experiences using the latest technologies
              like React, Next.js, and Tailwind CSS.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether it is a startup idea or a full-scale product, we turn
              concepts into reality with clean design and strong performance.
            </p>

            <Link href="/about/learn">
              <button className="mt-6 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Learn More
              </button>
            </Link>
          </div>

          {/* Right Image / Card */}
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 bg-gray-100 rounded-xl">
                <h3 className="text-2xl font-bold">50+</h3>
                <p className="text-gray-600 text-sm">Projects</p>
              </div>

              <div className="p-4 bg-gray-100 rounded-xl">
                <h3 className="text-2xl font-bold">30+</h3>
                <p className="text-gray-600 text-sm">Clients</p>
              </div>

              <div className="p-4 bg-gray-100 rounded-xl">
                <h3 className="text-2xl font-bold">5+</h3>
                <p className="text-gray-600 text-sm">Years Experience</p>
              </div>

              <div className="p-4 bg-gray-100 rounded-xl">
                <h3 className="text-2xl font-bold">100%</h3>
                <p className="text-gray-600 text-sm">Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default page;
