'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const DEFAULT_ICON = '/photo.png';

// Black & White WhatsApp SVG Icon
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={`fill-current ${className}`} viewBox="0 0 24 24">
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.842-1.001z" />
  </svg>
);

export default function EventSubServices({
  title = 'Our Services',
  description = '',
  services = [],
}) {
  if (!Array.isArray(services) || services.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-10 sm:py-14 lg:py-16 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            {title}
          </h2>
          {description && (
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-500 leading-6">
              {description}
            </p>
          )}
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 lg:gap-8">
          {services.map((service, index) => {
            // Safe extraction for rating value and review count
            const ratingValue =
              typeof service.rating === 'object'
                ? service.rating?.value
                : service.rating;

            const reviewCount =
              typeof service.rating === 'object'
                ? service.rating?.reviews
                : service.reviewCount;

            const whatsappNumber = service.whatsapp || service.whatsappNumber;

            return (
              <div
                key={service._id || index}
                className="rounded-2xl sm:rounded-3xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300 p-5 sm:p-6 lg:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* TOP */}
                  <div className="flex justify-between items-start gap-4">
                    <span className="px-3 py-1.5 rounded-full bg-gray-100 text-[10px] sm:text-xs font-bold uppercase whitespace-nowrap">
                      {service.category || 'Event'}
                    </span>

                    {/* ICON */}
                    <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 relative shrink-0">
                      <Image
                        src={
                          service.icon ||
                          service.subServiceImage ||
                          DEFAULT_ICON
                        }
                        alt={
                          service.title ||
                          service.subServiceName ||
                          'Service'
                        }
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-5 sm:mt-6 text-xl sm:text-2xl lg:text-3xl font-bold text-black leading-tight break-words">
                    {service.title || service.subServiceName || service.name}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-500 leading-6 sm:leading-7">
                    {service.description ||
                      service.subServiceDescription ||
                      'Professional event service provided by Phozt.'}
                  </p>

                  {/* STATS */}
                  <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 sm:gap-3">
                    <span className="border border-gray-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm">
                      {service.stats?.events || service.eventsCount || '150+ Events'}
                    </span>
                    <span className="border border-gray-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm">
                      {service.stats?.duration || service.durationRange || '30-90 Days'}
                    </span>
                    <span className="border border-gray-300 rounded-lg px-3 py-1.5 text-xs sm:text-sm">
                      {service.stats?.price || service.price || service.startingPrice || 'Custom Pricing'}
                    </span>
                  </div>

                  {/* INCLUDED SERVICES */}
                  <div className="mt-6 sm:mt-8 border-t border-gray-100 pt-5 sm:pt-6">
                    <p className="text-[10px] sm:text-xs uppercase text-gray-400 mb-3 font-semibold">
                      Included Services
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.includedServices?.length > 0 ? (
                        service.includedServices.map((item, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 rounded-full px-3 py-1.5 text-xs sm:text-sm"
                          >
                            {item}
                          </span>
                        ))
                      ) : (
                        <span className="bg-gray-100 rounded-full px-3 py-1.5 text-xs">
                          Consultation
                        </span>
                      )}
                    </div>
                  </div>

                  {/* RATING (FIXED) */}
                  <div className="mt-5 flex items-center gap-2 text-sm sm:text-base">
                    <Star size={16} className="fill-yellow-500 text-yellow-500" />
                    <span className="font-semibold">
                      {ratingValue ?? 4.9}
                    </span>
                    <span className="text-gray-500">
                      ({reviewCount ?? 120} Reviews)
                    </span>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="mt-6 sm:mt-8 border-t border-gray-100 pt-5 flex flex-col sm:flex-row gap-3">
                  <button className="flex-1 bg-black text-white rounded-xl py-3 text-sm sm:text-base font-semibold">
                    {service.buttons?.packageText || 'Explore Packages'}
                  </button>

                  <button className="flex-1 border border-black text-black rounded-xl py-3 text-sm sm:text-base font-semibold">
                    {service.buttons?.quoteText || 'Get Free Quote'}
                  </button>

                  {whatsappNumber ? (
                    <a
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-12 h-12 border border-gray-300 rounded-xl flex items-center justify-center text-black hover:bg-gray-100 transition"
                      title="Chat on WhatsApp"
                    >
                      <WhatsAppIcon className="w-5 h-5 text-black" />
                    </a>
                  ) : (
                    <button className="w-full sm:w-12 h-12 border border-gray-300 rounded-xl flex items-center justify-center text-black hover:bg-gray-100 transition">
                      <WhatsAppIcon className="w-5 h-5 text-black" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}