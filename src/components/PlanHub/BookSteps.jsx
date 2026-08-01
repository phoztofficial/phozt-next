import React from "react";
import { BOOK_STEPS } from "./data";
import { ArrowRight } from "lucide-react";

const BookSteps = () => {
  return (
    <section className="mt-4 w-full p-6 ">
      {/* Header */}
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-2xl sm:text-2xl lg:text-5xl font-bold text-gray-900 tracking-tight">
          Book Your Event in 4 Simple Steps
        </h2>

        <p className="mt-5 max-w-3xl mx-auto text-base sm:text-lg leading-7 text-gray-500 px-4">
          From finding trusted professionals to coordinating your event,
          Phozt makes planning simple and stress-free.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
        {BOOK_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.id} className="relative">
              {/* Arrow */}
              {index !== BOOK_STEPS.length - 1 && (
                <div className="hidden xl:flex absolute top-1/2 -right-10 -translate-y-1/2 items-center z-10">
                  <ArrowRight
                    className="w-7 h-7 text-gray-300"
                    strokeWidth={2}
                  />
                </div>
              )}

              {/* Card */}
              <div
                className="bg-white border border-gray-200 rounded-2xl p-6 min-h-[260px] w-full flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ">
                {/* Number */}
                <span className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center font-bold text-black">
                  {step.id}
                </span>

                {/* Icon */}
                <div className="mt-5 w-14 h-14 rounded-lg bg-gray-200 flex items-center justify-center">
                  <Icon
                    className="w-7 h-7 text-black"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-6 text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BookSteps;