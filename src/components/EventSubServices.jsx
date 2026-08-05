'use client';

import React from 'react';
import Image from 'next/image';
import { Star, MessageSquare } from 'lucide-react';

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

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {services.map((service, index) => (

            <div
              key={service._id || index}
              className="rounded-3xl border border-gray-200 bg-white shadow-sm hover:shadow-xl hover:shadow-blue-300 transition-all duration-300 p-8 flex flex-col justify-between"
            >

              <div>

                {/* Top */}
                <div className="flex justify-between items-start">

                  <span className="px-3 py-1 rounded-full bg-gray-100 text-xs font-bold uppercase">
                    {service.category || 'Event'}
                  </span>

                  <div className="relative w-14 h-14">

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
                        'Service'
                      }
                      fill
                      className="object-contain"
                      unoptimized
                    />

                  </div>

                </div>

                {/* Title */}
                <h3 className="mt-6 text-3xl font-bold text-black">

                  {service.title ||
                    service.subServiceName ||
                    service.name}

                </h3>

                {/* Description */}
                <p className="mt-4 text-gray-500 leading-7">

                  {service.description ||
                    service.subServiceDescription ||
                    'Professional event service provided by Phozt.'}

                </p>

                {/* Stats */}
                <div className="mt-6 flex flex-wrap gap-3">

                  <span className="border rounded-lg px-3 py-2 text-sm font-medium">

                    {service.stats?.events ||
                      service.eventsCount ||
                      '150+ Events'}

                  </span>

                  <span className="border rounded-lg px-3 py-2 text-sm font-medium">

                    {service.stats?.duration ||
                      service.durationRange ||
                      '30-90 Days'}

                  </span>

                  <span className="border rounded-lg px-3 py-2 text-sm font-medium">

                    {service.stats?.price ||
                      service.price ||
                      service.startingPrice ||
                      'Custom Pricing'}

                  </span>

                </div>

                {/* Included Services */}
                <div className="mt-8 border-t border-gray-200 pt-6">

                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">
                    Included Services
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {(service.includedServices || []).length > 0 ? (

                      service.includedServices.map((item, i) => (

                        <span
                          key={i}
                          className="bg-gray-100 rounded-full px-3 py-1 text-sm"
                        >
                          {item}
                        </span>

                      ))

                    ) : (

                      <>
                        <span className="bg-gray-100 rounded-full px-3 py-1 text-sm">
                          Consultation
                        </span>

                        <span className="bg-gray-100 rounded-full px-3 py-1 text-sm">
                          Planning
                        </span>

                        <span className="bg-gray-100 rounded-full px-3 py-1 text-sm">
                          Execution
                        </span>
                      </>

                    )}

                  </div>

                </div>

                {/* Rating */}
                <div className="mt-6 flex items-center gap-2">

                  <Star
                    size={16}
                    className="fill-yellow-500 text-yellow-500"
                  />

                  <span className="font-semibold">

                    {service.rating?.value ||
                      service.ratingValue ||
                      4.9}

                  </span>

                  <span className="text-gray-500">

                    (
                    {service.rating?.reviews ||
                      service.reviewCount ||
                      120}
                    {' '}Reviews)

                  </span>

                </div>

              </div>
                            {/* Buttons */}
              <div className="mt-8 border-t border-gray-200 pt-6 flex flex-col sm:flex-row gap-3">

                <button className="flex-1 bg-black text-white rounded-xl py-3 font-semibold hover:bg-gray-800 transition">

                  {service.buttons?.packageText ||
                    service.buttonTitle ||
                    'Explore Packages'}

                </button>

                <button className="flex-1 border border-gray-300 rounded-xl py-3 font-semibold text-black hover:bg-gray-100 transition">

                  {service.buttons?.quoteText ||
                    service.quoteButtonTitle ||
                    'Get Free Quote'}

                </button>

                <button className="w-full sm:w-12 h-12 border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-100 transition">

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