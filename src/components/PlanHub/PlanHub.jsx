import React, { memo } from "react";
import { Crown } from "lucide-react";
import BookSteps from "./BookSteps";
import FeatureItem from "./FeatureItem";

import { FEATURES } from "./data";

const PlanHub = () => {
  return (
    <section className="bg-white py-6 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1360px] mx-auto">
        <BookSteps />

        {/* Outer Container Card */}
        <div className="mt-8 sm:mt-16 md:mt-24 lg:mt-25 border border-gray-200 sm:border-gray-300 rounded-xl sm:rounded-3xl p-3.5 sm:p-8 md:p-10 lg:p-14 flex justify-center shadow-sm">
          <div className="w-full max-w-8xl">
            
            {/* HEADER BADGE */}
            <div className="inline-flex items-center gap-1.5 sm:gap-3 bg-black px-3 sm:px-6 py-1.5 sm:py-3 rounded-lg sm:rounded-xl mb-3 sm:mb-8 shadow-md">
              <Crown
                className="w-3.5 h-3.5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-white flex-shrink-0"
                strokeWidth={2.2}
              />

              <h2 className="text-xs sm:text-lg lg:text-xl font-bold text-white tracking-wide">
                Popular Searches
              </h2>
            </div>

            {/* MAIN TITLE */}
            <h1 className="text-lg sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900 tracking-tight">
              Plan-Hub — Your Event, Completely Managed
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-1.5 sm:mt-6 text-xs sm:text-base md:text-lg lg:text-xl leading-snug sm:leading-relaxed text-gray-600 max-w-4xl line-clamp-3 sm:line-clamp-none">
              Planning an event doesn't have to be stressful. Share your
              requirements with us, and our dedicated team will connect you
              with trusted professionals for photography, videography,
              decoration, catering, entertainment, and more—all through one
              seamless platform.
            </p>

            {/* FEATURES LIST */}
            <div className="mt-3.5 sm:mt-10 md:mt-12 lg:mt-14 space-y-2.5 sm:space-y-6 md:space-y-8">
              {FEATURES.map((item) => (
                <FeatureItem key={item.id} {...item} />
              ))}
            </div>

            {/* ACTION BUTTON */}
            <div className="mt-3.5 sm:mt-10 md:mt-12">
              <button 
                type="button"
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 sm:px-8 py-2.5 sm:py-4 border border-gray-400 sm:border-gray-500 rounded-lg sm:rounded-xl text-sm sm:text-lg lg:text-xl font-semibold text-gray-900 bg-white hover:bg-gray-50 hover:border-black active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
              >
                Connect With Our Team
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default memo(PlanHub);