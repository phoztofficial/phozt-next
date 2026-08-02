import React from "react";
import { Crown } from "lucide-react";
import BookSteps from "./BookSteps";
import FeatureItem from "./FeatureItem";
import StatCard from "./StatCard";

import { FEATURES, STATS } from "./data";

const PlanHub = () => {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
      <div className="max-w-[1360px] mx-auto">
        <BookSteps />

        <div className="mt-16 sm:mt-24 lg:mt-40 border border-gray-300 rounded-3xl p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* LEFT */}
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 bg-black px-4 sm:px-6 py-3 rounded-xl mb-6 sm:mb-8">
                <Crown
                  className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white"
                  strokeWidth={2.2}
                />

                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-white">
                  Popular Searches
                </h2>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-black">
                Plan-Hub — Your Event, Completely Managed
              </h1>

              <p className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl leading-7 lg:leading-8 text-gray-600">
                Planning an event doesn't have to be stressful. Share your
                requirements with us, and our dedicated team will connect you
                with trusted professionals for photography, videography,
                decoration, catering, entertainment, and more—all through one
                seamless platform.
              </p>

              <div className="mt-10 sm:mt-12 lg:mt-14 space-y-6 sm:space-y-8">
                {FEATURES.map((item) => (
                  <FeatureItem key={item.id} {...item} />
                ))}
              </div>

              <button className="mt-10 sm:mt-12 w-full sm:w-auto px-8 py-4 border border-gray-500 rounded-xl text-base sm:text-lg lg:text-xl font-semibold text-black bg-white hover:bg-gray-100 transition-all duration-300">
                Connect With Our Team
              </button>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-4">
              <div className="mt-10 lg:mt-20 space-y-6 sm:space-y-8">
                {STATS.map((item) => (
                  <StatCard key={item.id} {...item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlanHub;