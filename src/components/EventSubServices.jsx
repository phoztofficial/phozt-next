'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, X } from 'lucide-react';
import Link from "next/link";

const DEFAULT_ICON = '/photo.png';

export default function EventSubServices({
  title = 'Our Services',
  description = '',
  services = [],
}) {
  const [activeCardIndex, setActiveCardIndex] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleOpenForm = (index, e) => {
    e.stopPropagation();
    setActiveCardIndex(index);
    setFormData({ name: '', phone: '', message: '' });
  };

  const handleCloseForm = (e) => {
    if (e) e.stopPropagation();
    setActiveCardIndex(null);
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (service, e) => {
    e.preventDefault();
    e.stopPropagation();
    setSubmitting(true);

    console.log('Submitted lead for:', service.title || service.subServiceName, formData);

    setTimeout(() => {
      setSubmitting(false);
      setActiveCardIndex(null);
      alert('Thank you! We will get back to you shortly.');
    }, 600);
  };

  if (!Array.isArray(services) || services.length === 0) {
    return null;
  }

  const activeService = activeCardIndex !== null ? services[activeCardIndex] : null;
  const activeServiceLabel = activeService
    ? activeService.title || activeService.subServiceName || activeService.name || 'this service'
    : '';

  return (
    <section className="w-full bg-white py-10 md:py-16 text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            {title}
          </h2>

          {description ? (
            <p className="mt-3 text-sm sm:text-base text-gray-500">
              {description}
            </p>
          ) : null}
        </div>

        {/* Outer Grid Wrapper (Relative Container) */}
        <div className="relative">

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const cardId = (service._id || 'service') + '-' + index;

              const rawEvents = service.stats?.events || service.eventsCount || '195+';
              const eventsText = rawEvents.toString().toLowerCase().includes('events')
                ? rawEvents
                : rawEvents + ' Events';

              const rawPrice = service.stats?.price || service.price || service.startingPrice || '1.5L';
              const priceText = rawPrice.toString().toLowerCase().includes('from')
                ? rawPrice
                : 'From ' + rawPrice;

              const durationText = service.stats?.duration || service.durationRange || '30-90 Days';

              const whatsappNumber = service.phone || service.whatsapp || '1234567890';
              const whatsappHref = 'https://wa.me/' + whatsappNumber;

              const serviceLabel =
                service.title || service.subServiceName || service.name || 'this service';

              return (
                <div
                  key={cardId}
                  className="min-h-[480px] sm:min-h-[520px] rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="flex-1 flex flex-col">

                    {/* Header Badge & Service Icon */}
                    <div className="flex justify-between items-start">
                      <span className="px-2.5 py-1 rounded-full bg-gray-100 text-[11px] sm:text-xs font-semibold text-gray-800 uppercase tracking-wide">
                        {service.category || 'CORPORATE'}
                      </span>

                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0">
                        <Image
                          src={resolveImageUrl(
                            service.icon ||
                            service.image ||
                            service.subServiceImage ||
                            DEFAULT_ICON
                          )}
                          alt={serviceLabel}
                          fill
                          className="object-contain"
                          unoptimized
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="mt-2 sm:mt-3 text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                      {serviceLabel}
                    </h3>

                    {/* Description */}
                    <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {service.description ||
                        service.subServiceDescription ||
                        'End-to-end planning for corporate meetings, celebrations, conferences, and business events'}
                    </p>

                    {/* Stat Pills */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="border border-gray-200 rounded-lg px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium text-gray-700 bg-white">
                        {eventsText}
                      </span>

                      <span className="border border-gray-200 rounded-lg px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium text-gray-700 bg-white">
                        {durationText}
                      </span>

                      <span className="border border-gray-200 rounded-lg px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-medium text-gray-700 bg-white">
                        {priceText}
                      </span>
                    </div>

                    <hr className="my-4 sm:my-5 border-gray-100" />

                    {/* Included Services Section */}
                    <div className="flex-1">
                      <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                        INCLUDED SERVICES
                      </p>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {(service.includedServices || []).length > 0 ? (
                          service.includedServices.map((item, i) => (
                            <span
                              key={i}
                              className="bg-gray-100 rounded-full px-3 py-1 text-xs sm:text-sm font-medium text-gray-700"
                            >
                              {typeof item === 'object' ? item.name || item.title : item}
                            </span>
                          ))
                        ) : (
                          ['Photography', 'Decoration', 'Catering', 'AV Systems', 'Sound & LED'].map((item, i) => (
                            <span
                              key={i}
                              className="bg-gray-100 rounded-full px-3 py-1 text-xs sm:text-sm font-medium text-gray-700"
                            >
                              {item}
                            </span>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Rating Display */}
                    <div className="mt-4 flex items-center gap-1.5 text-xs sm:text-sm font-bold text-gray-900">
                      <Star size={16} className="fill-black text-black shrink-0" />
                      <span>{service.rating?.value || service.ratingValue || 4.9}</span>
                      <span className="text-gray-500 font-normal">
                        ({service.rating?.reviews || service.reviewCount || 130} Reviews)
                      </span>
                    </div>

                  </div>

                  {/* Bottom Action Buttons */}
                  <div className="mt-auto">
                    <hr className="my-4 sm:my-5 border-gray-100" />

                    <div className="flex items-center gap-2 sm:gap-3">
                      {/* FIX: added /event-package/ prefix, and prioritized
                          service.basicInfo?.slugUrl — the field your admin
                          form actually saves the slug into. Without the
                          prefix this was routing to the top-level [slugUrl]
                          catch-all page instead of the subservice detail page. */}
                      <Link
                        href={`/event-package/${
                          service.basicInfo?.slugUrl ||
                          service.slugUrl ||
                          service.slug ||
                          service.subServiceSlug ||
                          ""
                        }`}
                        className="flex-1 bg-black hover:bg-gray-800 text-white rounded-xl py-3 sm:py-3.5 text-center text-xs sm:text-sm font-semibold transition"
                      >
                        {service.buttons?.packageText ||
                          service.buttonTitle ||
                          "Explore Packages"}
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => handleOpenForm(index, e)}
                        className="flex-1 border border-black hover:bg-gray-50 bg-white text-black rounded-xl py-3 sm:py-3.5 text-center text-xs sm:text-sm font-semibold transition"
                      >
                        {service.buttons?.quoteText || service.quoteButtonTitle || 'Get Free Quote'}
                      </button>

                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 sm:w-12 sm:h-12 border border-blue-800 rounded-xl flex items-center justify-center hover:bg-gray-50 transition shrink-0"
                        aria-label="Contact on WhatsApp"
                      >
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-black fill-current" viewBox="0 0 24 24">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 
            FULL GRID OVERLAY FORM:
            Positioned absolutely over the ENTIRE grid area (`absolute inset-0 z-50`).
          */}
          {activeService && (
            <div
              className="absolute inset-0 z-50 rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border-2 border-black flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                {/* Form Header */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Requesting Quote For
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-0.5">
                      {activeServiceLabel}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseForm}
                    className="text-gray-400 hover:text-black p-2 transition rounded-xl hover:bg-gray-100"
                    aria-label="Close form"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Form Fields */}
                <form
                  id="full-grid-lead-form"
                  onSubmit={(e) => handleSubmit(activeService, e)}
                  className="mt-6 space-y-5 max-w-2xl mx-auto"
                >
                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      autoFocus
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange('name')}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm sm:text-base bg-white focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange('phone')}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm sm:text-base bg-white focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                      Event Details / Requirements (Optional)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about event date, guest count, or special requests..."
                      value={formData.message}
                      onChange={handleChange('message')}
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm sm:text-base bg-white resize-none focus:outline-none focus:ring-2 focus:ring-black"
                    />
                  </div>
                </form>
              </div>

              {/* Form Action Buttons */}
              <div className="flex gap-4 pt-6 border-t border-gray-100 max-w-2xl mx-auto w-full">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 border border-gray-300 hover:bg-gray-50 bg-white text-gray-700 rounded-xl py-3.5 text-sm sm:text-base font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="full-grid-lead-form"
                  disabled={submitting}
                  className="flex-1 bg-black hover:bg-gray-800 disabled:opacity-50 text-white rounded-xl py-3.5 text-sm sm:text-base font-semibold transition"
                >
                  {submitting ? 'Submitting...' : 'Submit Quote Request'}
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
