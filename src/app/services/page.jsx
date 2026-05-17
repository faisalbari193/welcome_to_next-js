import BreadCrumb from "@/component/BreadCrumb";
import React from "react";

const services = [
  {
    title: "Web Development",
    desc: "We build fast, responsive and scalable web applications using modern technologies.",
    icon: "💻",
  },
  {
    title: "UI/UX Design",
    desc: "Clean and modern designs focused on user experience and conversion.",
    icon: "🎨",
  },
  {
    title: "SEO Optimization",
    desc: "Improve your website ranking and grow organic traffic effectively.",
    icon: "📈",
  },
  {
    title: "Support & Maintenance",
    desc: "24/7 support and continuous maintenance for your applications.",
    icon: "🛠️",
  },
];

const Services = () => {
  return (
    <>
      <BreadCrumb />
      <section className="w-full py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Our Services
            </h2>
            <p className="text-gray-500 mt-2">
              We provide high quality services to grow your business
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
                <div className="text-4xl mb-4">{service.icon}</div>

                <h3 className="text-lg font-semibold text-gray-800">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm mt-2">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
