'use client';

import React from 'react';

const processes = [
  {
    id: 1,
    step: '01',
    title: 'Introductory Meeting',
    description:
      'We consult clients to understand their style and needs, ensuring a perfectly tailored, memorable, and seamless event experience from start to finish.',
  },
  {
    id: 2,
    step: '02',
    title: 'Venue Selection',
    description:
      'Leveraging our insider knowledge of venues, we offer a diverse selection tailored to your needs, ensuring your event is a resounding success.',
  },
  {
    id: 3,
    step: '03',
    title: 'Vendor Coordination',
    description:
      'We handle vendor management and all logistics directly, making the entire process smooth and stress-free so your event turns out perfectly every time.',
  },
  {
    id: 4,
    step: '04',
    title: 'Event Day Coordination',
    description:
      'We offer event day management to close communication gaps and handle any last-minute needs quickly, ensuring everything runs smoothly no matter what.',
  },
];

const SeamlessProcess = ({ serviceType = 'Service' }) => {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight text-center max-w-4xl mx-auto">
          Our Seamless Process for Exceptional {serviceType} Planning
        </h2>

        {/* Steps row */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6">

          {processes.map((process, index) => (
            <div key={process.id} className="relative flex flex-col items-center text-center px-2">

              {/* Dashed connector to next step (desktop only, not on last item) */}
              {index < processes.length - 1 && (
                <div
                  className="hidden lg:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] border-t-2 border-dashed border-gray-300"
                  aria-hidden="true"
                />
              )}

              {/* Number circle */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-700">
                  {process.step}
                </span>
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
          ))}

        </div>

      </div>
    </section>
  );
};

export default SeamlessProcess;