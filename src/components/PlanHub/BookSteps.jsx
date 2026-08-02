import React from "react";
import { BOOK_STEPS } from "./data";
import { ArrowRight } from "lucide-react";

const BookSteps = () => {
  return (
    <section className="w-full py-8 sm:py-10 lg:py-14">
      {/* Header */}
      <div className="text-center mb-10 sm:mb-14 lg:mb-16 px-4">
        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
          Book Your Event in 4 Simple Steps
        </h2>

        <p className="mt-4 sm:mt-5 max-w-3xl mx-auto text-sm sm:text-base lg:text-lg leading-6 sm:leading-7 text-gray-500">
          From finding trusted professionals to coordinating your event,
          Phozt makes planning simple and stress-free.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-12">
        {BOOK_STEPS.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.id} className="relative">
              {/* Arrow (Desktop Only) */}
              {index !== BOOK_STEPS.length - 1 && (
                <div className="hidden xl:flex absolute top-1/2 -right-8 2xl:-right-10 -translate-y-1/2 z-20">
                  <ArrowRight
                    className="w-7 h-7 text-gray-300"
                    strokeWidth={2}
                  />
                </div>
              )}

              {/* Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center min-h-[220px] sm:min-h-[240px] transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* Icon */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gray-200 flex items-center justify-center">
                  <Icon
                    className="w-7 h-7 sm:w-8 sm:h-8 text-black"
                    strokeWidth={1.8}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg sm:text-xl font-bold text-gray-900">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm sm:text-base leading-6 text-gray-500">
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