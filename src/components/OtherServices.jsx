'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { memo } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

// Section is hidden on photography, makeup and decoration pages
const HIDDEN_ON = /photography|make-?up|decoration/i;

const OTHER_SERVICES = [
  { id: 'videography', name: 'Videography', image: '/photo.png' },
  { id: 'dj-players', name: 'DJ Players', image: '/Dj player.png' },
  { id: 'magician', name: 'Magician', image: '/magician.png' },
  { id: 'mc-anchor', name: 'MC / Anchor', image: '/anchor.png' },
  { id: 'continental', name: 'Continental', image: '/continental.png' },
  { id: 'plan-hub', name: 'Plan-Hub', image: '/planhub.png' },
  { id: 'stall-decoration', name: 'Stall Decoration', image: '/stalldec.png' },
  { id: 'virtual-events', name: 'Virtual Events', image: '/virtual.png' },
  { id: 'resort-collab', name: 'Resort Collab', image: '/resortcolab.png' },
  { id: 'horse', name: 'Horse', image: '/horse.png' },
  { id: 'band-nadaswaram', name: 'Band & Nadaswara', image: '/band.png' },
];

function OtherServices() {
  const pathname = usePathname();

  if (HIDDEN_ON.test(pathname)) return null;

  return (
    <section className="bg-gray-100 py-6 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-lg sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3.5 sm:mb-10 text-center sm:text-left">
          Explore Our Other Services
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
          {OTHER_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col items-center justify-center p-3 sm:p-8 md:p-10 min-h-[104px] sm:min-h-[220px] md:min-h-[240px] bg-white border border-gray-200 hover:border-blue-300 rounded-xl sm:rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div className="relative w-7 h-7 sm:w-16 sm:h-16 mb-1.5 sm:mb-6">
                <Image
                  src={resolveImageUrl(service.image)}
                  alt={`${service.name} icon`}
                  fill
                  sizes="(max-width: 640px) 28px, 64px"
                  className="object-contain transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              <span className="text-xs sm:text-xl md:text-2xl font-bold text-gray-900 text-center group-hover:text-blue-600 transition-colors">
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(OtherServices);