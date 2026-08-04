'use client';

import React from 'react';
import Image from 'next/image';
import { Star, MessageSquare } from 'lucide-react';

const DEFAULT_ICON = '/images/default-service-icon.svg';

export default function EventSubServices({
  title = 'Find the Perfect Event Planning Solution',
  description = '',
  services = [],
  packages = [],
}) {
  const cards = Array.isArray(services) && services.length > 0
    ? services
    : Array.isArray(packages)
    ? packages
    : [];

  if (cards.length === 0) return null;

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {title}
          </h2>

          {description && (
            <p className="mt-4 text-base leading-7 text-gray-500">
              {description}
            </p>
          )}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cards.map((card, index) => (
            <div
              key={card._id || `${card.title}-${index}`}
              className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div>

                {/* Top */}
                <div className="flex items-start justify-between">

                  <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-700">
                    {card.category || 'Corporate'}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center">

                    {card.icon ? (
                      <Image
                        src={card.icon}
                        alt={card.title || 'Service'}
                        width={48}
                        height={48}
                        className="object-contain"
                        unoptimized
                      />
                    ) : (
                      <Image
                        src={DEFAULT_ICON}
                        alt="Service"
                        width={40}
                        height={40}
                      />
                    )}

                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-5 text-3xl font-bold text-gray-900">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {card.description}
                </p>

                {/* Stats */}
                <div className="mt-5 flex flex-wrap gap-3">

                  <span className="rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-600">
                    {card.eventsCount || '195+ Events'}
                  </span>

                  <span className="rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-600">
                    {card.durationRange || '30-90 Days'}
                  </span>

                  <span className="rounded-md border border-gray-200 px-3 py-1 text-xs text-gray-600">
                    {card.startingPrice || 'From ₹2.5L'}
                  </span>

                </div>

                {/* Included Services */}

                <div className="mt-6 border-t pt-5">

                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                    Included Services
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {(card.includedServices || [])
                      .slice(0, 4)
                      .map((service, idx) => (
                        <span
                          key={idx}
                          className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                        >
                          {service}
                        </span>
                      ))}

                    {(card.includedServices || []).length > 4 && (
                      <span className="text-xs font-semibold text-gray-800">
                        +{card.includedServices.length - 4} More
                      </span>
                    )}

                  </div>

                </div>

                {/* Rating */}

                <div className="mt-5 flex items-center gap-2">

                  <Star
                    size={14}
                    className="fill-black text-black"
                  />

                  <span className="text-sm font-semibold">
                    {card.rating || 4.9}
                  </span>

                  <span className="text-sm text-gray-400">
                    ({card.reviewCount || 230} Reviews)
                  </span>

                </div>

              </div>

              {/* Buttons */}

              <div className="mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row">

                <button className="flex-1 rounded-xl bg-black py-3 text-sm font-semibold text-white hover:bg-gray-800">
                  Explore Packages
                </button>

                <button className="flex-1 rounded-xl border border-gray-300 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50">
                  Get Free Quote
                </button>

                <button className="flex h-12 w-full items-center justify-center rounded-xl border border-gray-300 hover:bg-gray-50 sm:w-12">
                  <MessageSquare size={18} />
                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}