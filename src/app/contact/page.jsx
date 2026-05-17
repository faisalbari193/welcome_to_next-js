import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="text-center py-10">
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-heading md:text-5xl lg:text-6xl">
        We invest in the world’s potential
      </h1>
      <p className="mb-6 text-lg font-normal text-body lg:text-xl sm:px-16 xl:px-48">
        Here at Flowbite we focus on markets where technology, innovation, and
        capital can unlock long-term value and drive economic growth.
      </p>
      <div className="flex items-center justify-center gap-x-4">
        <Link
        href="#"
        className="inline-flex items-center rounded text-black bg-brand box-border border  hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-base px-5 py-3 focus:outline-none">
        Learn more
      </Link>
      <Link
        href="/"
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
        Home
      </Link>
      </div>
    </div>
  );
};

export default page;
