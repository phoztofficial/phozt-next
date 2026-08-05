'use client';

import React, { memo, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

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
  const router = useRouter();

  const handleServiceClick = useCallback((serviceId) => {
    // Navigate to service route or invoke target handler
    router.push(`/services/${serviceId}`);
  }, [router]);

  return (
    <section className="bg-gray-100 py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-10 text-center sm:text-left">
          Explore Our Other Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {OTHER_SERVICES.map((service) => (
            <div
              key={service.id}
              role="button"
              tabIndex={0}
              onClick={() => handleServiceClick(service.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleServiceClick(service.id);
                }
              }}
              aria-label={`View ${service.name} service`}
              className="group flex flex-col items-center justify-center p-6 sm:p-8 md:p-10 min-h-[180px] sm:min-h-[220px] md:min-h-[240px] bg-white border border-gray-200 hover:border-blue-200 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6">
                <Image
                  src={service.image}
                  alt={`${service.name} icon`}
                  fill
                  sizes="(max-width: 640px) 48px, 64px"
                  className="object-contain transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 text-center group-hover:text-blue-600 transition-colors">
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