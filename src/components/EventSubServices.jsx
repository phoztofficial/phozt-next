'use client';

import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

const DEFAULT_ICON = '/photo.png';

export default function EventSubServices({
  title = 'Our Services',
  description = '',
  services = [],
}) {
  if (!Array.isArray(services) || services.length === 0) {
    return null;
  }

  return (
    <section className="w-full bg-white py-16 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            {title}
          </h2>

          {description && (
            <p className="mt-4 text-gray-500">
              {description}
            </p>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {services.map((service, index) => {
            const rawEvents = service.stats?.events || service.eventsCount || '195+';
            const eventsText = rawEvents.toString().toLowerCase().includes('events') 
              ? rawEvents 
              : `${rawEvents} Events`;

            const rawPrice = service.stats?.price || service.price || service.startingPrice || '1.5L';
            const priceText = rawPrice.toString().toLowerCase().includes('from') 
              ? rawPrice 
              : `From ${rawPrice}`;

            const durationText = service.stats?.duration || service.durationRange || '30-90 Days';

            return (
              <div
                key={service._id || index}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>

                  {/* Header Badge & Service Icon */}
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-semibold text-gray-800 uppercase tracking-wide">
                      {service.category || 'CORPORATE'}
                    </span>

                    <div className="relative w-12 h-12">
                      <Image
                        src={
                          service.icon ||
                          service.image ||
                          service.subServiceImage ||
                          DEFAULT_ICON
                        }
                        alt={
                          service.title ||
                          service.subServiceName ||
                          'Service Icon'
                        }
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
                    {service.title ||
                      service.subServiceName ||
                      service.name ||
                      'Corporate Event Management'}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-base text-gray-600 leading-relaxed">
                    {service.description ||
                      service.subServiceDescription ||
                      'End-to-end planning for corporate meetings, celebrations, conferences, and business events'}
                  </p>

                  {/* Stat Pills */}
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                      {eventsText}
                    </span>

                    <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                      {durationText}
                    </span>

                    <span className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 bg-white">
                      {priceText}
                    </span>
                  </div>

                  <hr className="my-5 border-gray-100" />

                  {/* Included Services Section */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                      INCLUDED SERVICES
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {(service.includedServices || []).length > 0 ? (
                        service.includedServices.map((item, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 rounded-full px-3.5 py-1.5 text-sm font-medium text-gray-700"
                          >
                            {typeof item === 'object' ? item.name || item.title : item}
                          </span>
                        ))
                      ) : (
                        ['Photography', 'Decoration', 'Catering', 'AV Systems', 'Sound & LED'].map((item, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 rounded-full px-3.5 py-1.5 text-sm font-medium text-gray-700"
                          >
                            {item}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Rating Display */}
                  <div className="mt-4 flex items-center gap-1.5 text-sm font-bold text-gray-900">
                    <Star
                      size={16}
                      className="fill-black text-black"
                    />

                    <span>
                      {service.rating?.value ||
                        service.ratingValue ||
                        4.9}
                    </span>

                    <span className="text-gray-500 font-normal">
                      (
                      {service.rating?.reviews ||
                        service.reviewCount ||
                        130}
                      {' '}Reviews)
                    </span>
                  </div>

                </div>

                {/* Bottom Action Bar */}
                <div>
                  <hr className="my-5 border-gray-100" />

                  <div className="flex items-center gap-3">
                    <button className="flex-1 bg-black hover:bg-gray-800 text-white rounded-xl py-3.5 text-center text-sm font-semibold transition">
                      {service.buttons?.packageText ||
                        service.buttonTitle ||
                        'Explore Packages'}
                    </button>

                    <button className="flex-1 border border-black hover:bg-gray-50 bg-white text-black rounded-xl py-3.5 text-center text-sm font-semibold transition">
                      {service.buttons?.quoteText ||
                        service.quoteButtonTitle ||
                        'Get Free Quote'}
                    </button>

                    <a
                      href={`https://wa.me/${service.phone || service.whatsapp || '1234567890'}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 border border-black rounded-xl flex items-center justify-center hover:bg-gray-50 transition shrink-0"
                      aria-label="Contact on WhatsApp"
                    >
                      <svg
                        className="w-5 h-5 text-black fill-current"
                        viewBox="0 0 24 24"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                      </svg>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}