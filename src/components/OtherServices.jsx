'use client';

import React from 'react';
import Image from 'next/image';

const OTHER_SERVICES = [
  {
    id: 'videography',
    name: 'Videography',
    image: '/photo.png',
  },

  {
    id: 'dj-players',
    name: 'DJ Players',
    image: '/dj-player.png',
  },

  {
    id: 'magician',
    name: 'Magician',
    image: '/magician.png',
  },

  {
    id: 'mc-anchor',
    name: 'MC/ Anchor',
    image: '/anchor.png',
  },

  {
    id: 'continental',
    name: 'Continental',
    image: '/continental.png',
  },

  {
    id: 'plan-hub',
    name: 'Plan-Hub',
    image: '/planhub.png',
  },

  {
    id: 'stall-decoration',
    name: 'Stall Decoration',
    image: '/stall-decoration.png',
  },

  {
    id: 'virtual-events',
    name: 'Virtual Events',
    image: '/photo.png',
  },

  {
    id: 'resort-collab',
    name: 'Resort Collab',
    image: '/resort-collab.png',
  },

  {
    id: 'horse',
    name: 'Horse',
    image: '/horse.png',
  },

  {
    id: 'band-nadaswaram',
    name: 'Band & Nadaswara',
    image: '/band.png',
  },
];

export default function OtherServices() {
  return (
    <section className="bg-gray-100 py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 sm:mb-10 text-left">
          Explore Our Other Services
        </h2>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {OTHER_SERVICES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col items-center justify-center p-6 sm:p-8 md:p-10 min-h-[180px] sm:min-h-[220px] md:min-h-[240px] bg-white border border-gray-300 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-blue-300 transition-all duration-300 text-center cursor-pointer"
            >
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-contain"
                />
              </div>

              <span className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 group-hover:text-black">
                {service.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}