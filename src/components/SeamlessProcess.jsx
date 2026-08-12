"use client";

import React from "react";
import {
  MessageCircle,
  MapPin,
  Users,
  CalendarCheck,
} from "lucide-react";

const processes = [
  {
    id: 1,
    icon: MessageCircle,
    title: "Describe your job",
    description:
      "Answer a few quick questions about what you need. Takes under 2 minutes.",
  },
  {
    id: 2,
    icon: MapPin,
    title: "Get matched with pros",
    description:
      "Receive up to 5 quotes from verified local professionals within hours.",
  },
  {
    id: 3,
    icon: Users,
    title: "Hire with confidence",
    description:
      "Compare profiles, ratings, and prices. Book the right person for you.",
  },
  {
    id: 4,
    icon: CalendarCheck,
    title: "Celebrate Your Event",
    description:
      "Enjoy your event while our professionals handle the event.",
  },
];

const SeamlessProcess = ({ serviceType = "Service" }) => {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight text-center max-w-4xl mx-auto">
          Our Seamless Process for Exceptional {serviceType} Planning
        </h2>

        {/* Steps */}
        {/* Mobile: 1 column | Desktop: 4 columns */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-4 gap-y-12 lg:gap-x-2">

          {processes.map((process, index) => {
            const Icon = process.icon;

            return (
              <div
                key={process.id}
                className="relative flex flex-col items-center text-center px-2"
              >

                {/* Dashed connector - desktop only */}
                {index < processes.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] border-t-2 border-dashed border-gray-300"
                    aria-hidden="true"
                  />
                )}

                {/* Icon */}
                <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-blue-800 border border-black flex items-center justify-center">
                  <Icon
                    className="w-7 h-7 text-white"
                    strokeWidth={1.75}
                  />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-base sm:text-lg font-semibold text-gray-900">
                  {process.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm text-gray-500 leading-relaxed max-w-[240px]">
                  {process.description}
                </p>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default SeamlessProcess;