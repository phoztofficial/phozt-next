import React from "react";
import { Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Jost({ subsets: ["latin"] });

const STEPS = [
  {
    title: "Share your details",
    description: "Event type, date, venue and what you need.",
  },
  {
    title: "Get a quotation",
    description: "Coverage, team and deliverables, clearly listed.",
  },
  {
    title: "Confirm your date",
    description: "Availability and booking terms agreed in writing.",
  },
  {
    title: "Celebrate, then receive",
    description: "Your photos and films, delivered on the agreed schedule.",
  },
];

const BookSteps = () => {
  return (
    <section
      className={`${sans.className} ml-[calc(50%-50vw)] w-screen bg-[#F5EDE0] px-5 py-12 sm:px-8 lg:pb-16 lg:pt-12`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#B07A22] sm:text-[13px]">
          How it works
        </p>

        <h2
          className={`${serif.className} mt-3 text-4xl font-medium leading-tight text-[#14100C] sm:text-5xl lg:text-[64px]`}
        >
          Booking in <em className="text-[#B07A22]">four steps</em>
        </h2>

        {/* Steps */}
        <ol className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-7">
          {STEPS.map((step, index) => (
            <li key={step.title} className="border-t border-[#B07A22] pt-6 lg:pt-7">
              <span
                className={`${serif.className} block text-3xl font-medium italic leading-none text-[#B07A22]`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3
                className={`${serif.className} mt-4 text-[26px] font-semibold leading-tight text-[#14100C]`}
              >
                {step.title}
              </h3>

              <p className="mt-2 text-[15px] font-light leading-7 text-[#5C544A]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default BookSteps;