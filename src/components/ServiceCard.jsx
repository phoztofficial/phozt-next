'use client';
import Link from "next/link";
import React, { useState, useCallback, useMemo, memo } from 'react';
import dynamic from 'next/dynamic';
import { Star, Rocket } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

// Dynamic import prevents loading modal JS during initial main-thread execution
const LeadFormModal = dynamic(() => import('./LeadFormModal'), {
  ssr: false,
});

// Memoized individual card to reduce re-render TBT overhead
const PackageCard = memo(function PackageCard({
  item,
  index,
  onOpenLeadForm,
}) {
  const {
    eventsText,
    durationText,
    priceText,
    ratingValue,
    reviewCount,
    waHref,
  } = useMemo(() => {
const eventsText = (item.eventCount || item.eventsCount)
  ? (item.eventCount || item.eventsCount).toString().toLowerCase().includes('events')
    ? (item.eventCount || item.eventsCount)
    : `${item.eventCount || item.eventsCount} Events`
  : '195+ Events';

const durationText =
  item.duration ||
  item.durationRange ||
  '30-90 Days';

    const priceText = item.startingPrice
      ? item.startingPrice
          .toString()
          .toLowerCase()
          .includes('from')
        ? item.startingPrice
        : `From ${item.startingPrice}`
      : 'From 1.5L';

    const ratingValue =
      item.rating?.value ||
      item.rating ||
      4.9;

    const reviewCount =
      item.reviewCount ||
      item.rating?.reviews ||
      130;

    const waHref = `https://wa.me/919148721299?text=${encodeURIComponent(
      `Hi! I'm interested in the "${
        item.title || 'Event Package'
      }" package. Could you please share more details?`
    )}`;

    return {
      eventsText,
      durationText,
      priceText,
      ratingValue,
      reviewCount,
      waHref,
    };
  }, [item]);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-3 sm:p-6 shadow-sm hover:shadow-lg hover:shadow-blue-300 transition-shadow flex flex-col justify-between">
      <div>
        {/* Header Badge */}
        <div className="flex justify-between items-start gap-2">
          <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gray-100 text-[10px] sm:text-xs font-semibold text-gray-800 uppercase tracking-wide">
            {item.category || 'CORPORATE'}
          </span>

          <div className="flex items-center justify-center w-7 h-7 sm:w-12 sm:h-12 shrink-0">
<Rocket className="w-5 h-5 sm:w-10 sm:h-10 text-blue-800 fill-blue-800 stroke-blue-800 -rotate-12" />
          </div>
        </div>

        {/* Title */}
        <h3 className="mt-1.5 sm:mt-3 text-base sm:text-2xl font-bold tracking-tight text-gray-900 break-words">
          {item.title || 'Corporate Event Management'}
        </h3>

        {/* Description */}
        <p className="mt-1 sm:mt-2 text-xs sm:text-base text-gray-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
          {item.description ||
            'End-to-end planning for corporate meetings, celebrations, conferences, and business events'}
        </p>

        {/* Stats */}
        <div className="mt-2 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2.5">
          <span className="border border-gray-200 rounded-lg px-2 sm:px-3 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700 bg-white">
            {eventsText}
          </span>

          <span className="border border-gray-200 rounded-lg px-2 sm:px-3 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700 bg-white">
            {durationText}
          </span>

          <span className="border border-gray-200 rounded-lg px-2 sm:px-3 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700 bg-white">
            {priceText}
          </span>
        </div>

        <hr className="my-2 sm:my-5 border-gray-100" />

        {/* Included Services */}
        <div>
          <p className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-gray-400 mb-1 sm:mb-2.5">
            INCLUDED SERVICES
          </p>

          <div className="flex flex-wrap gap-1 sm:gap-2">
            {Array.isArray(item.includedServices) &&
            item.includedServices.length > 0 ? (
              item.includedServices.map((service, i) => (
                <span
                  key={i}
                  className="bg-gray-100 rounded-full px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700"
                >
                  {typeof service === 'object'
                    ? service.name || service.title
                    : service}
                </span>
              ))
            ) : (
              ['Photography','Decoration','Catering','AV Systems','Sound & LED']
                .map((service, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 rounded-full px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700"
                  >
                    {service}
                  </span>
                ))
            )}
          </div>
        </div>
                {/* Rating Display */}
        <div className="mt-2 sm:mt-4 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-sm font-bold text-gray-900">
          <Star
            size={13}
            className="fill-black text-black shrink-0 sm:w-4 sm:h-4"
          />
          <span>{ratingValue}</span>
          <span className="text-gray-500 font-normal">
            ({reviewCount} Reviews)
          </span>
        </div>
      </div>

      {/* Bottom Actions */}
      <div>
        <hr className="my-2 sm:my-5 border-gray-100" />

        <div className="flex items-center gap-1.5 sm:gap-3">
<Link
  href={`/event-package/${
    item?.basicInfo?.slugUrl ||
    item?.slugUrl ||
    item?.slug ||
    (item?.title || "package")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  }`}
  className="flex-1 bg-blue-800 hover:bg-gray-800 text-white rounded-lg sm:rounded-xl py-2 sm:py-3.5 text-center text-[11px] sm:text-sm font-semibold transition"
>
  {item.buttonOneText || "Explore Packages"}
</Link>

          <button
            onClick={() => onOpenLeadForm(item)}
            className="flex-1 border border-blue-800 hover:bg-gray-200 bg-white text-black rounded-lg sm:rounded-xl py-2 sm:py-3.5 text-center text-[11px] sm:text-sm font-semibold transition"
          >
            {item.buttonTwoText || 'Get Free Quote'}
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 sm:w-12 sm:h-12 border border-black rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-gray-50 transition shrink-0 bg-blue-800"
            aria-label="Contact on WhatsApp"
          >
            <FaWhatsapp className="w-4 h-4 sm:w-5 sm:h-5 text-white bg-blue-800 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
});
export default function ServicePackages({
  packages = [],
  sectionTitle = "Find the Perfect Event Planning Solution",
  sectionDescription =
    "Whether you're planning a wedding, birthday celebration, corporate conference, or intimate family gathering, discover tailored event planning solutions with verified professionals.",
}) {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const handleOpenLeadForm = useCallback((item) => {
    setSelectedPackage(item);
    setIsLeadFormOpen(true);
  }, []);

  const handleCloseLeadForm = useCallback(() => {
    setIsLeadFormOpen(false);
    setSelectedPackage(null);
  }, []);

  if (!packages?.length) return null;

  return (
    <section className="py-8 sm:py-16 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
          {sectionTitle}
        </h2>

        {sectionDescription && (
          <p className="mt-3 text-sm sm:text-base text-gray-500 max-w-3xl mx-auto leading-relaxed">
            {sectionDescription}
          </p>
        )}
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
        {packages.map((item, index) => (
          <PackageCard
            key={item._id || index}
            item={item}
            index={index}
            onOpenLeadForm={handleOpenLeadForm}
          />
        ))}
      </div>

      {/* Lead Form Modal */}
      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={handleCloseLeadForm}
        packageData={selectedPackage}
      />
    </section>
  );
}