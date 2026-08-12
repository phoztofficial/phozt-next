 // src/components/ServicePackages.jsx
"use client";

import Link from "next/link";
import React, {
  useState,
  useCallback,
  useMemo,
  memo,
} from "react";
import dynamic from "next/dynamic";
import { Star, Rocket } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useCity } from "@/context/CityContext";

// Dynamic import prevents loading modal JS during initial main-thread execution
const LeadFormModal = dynamic(
  () => import("./LeadFormModal"),
  {
    ssr: false,
  }
);

/* =========================================================
   HELPERS
========================================================= */

/**
 * Get the exact slug that belongs to this package/sub-service,
 * for the CURRENT visitor's selected city.
 *
 * Priority:
 *
 * 1. A per-city override in item.cityLinks that matches the
 *    visitor's selectedCity (set from the admin's "City-Specific
 *    Links" list on the Service Card)
 * 2. Base slug (linkedSlugUrl / basicInfo.slugUrl / etc), with
 *    the visitor's city automatically appended
 *    e.g. "corporate-event-management" + "bangalore"
 *      -> "corporate-event-management-bangalore"
 * 3. Base slug alone, when no real city is selected yet.
 *
 * IMPORTANT:
 * The preferred value should be the slug created in the
 * Admin Panel for the Sub-Service.
 */
function getPackageSlug(item = {}, selectedCity = null) {
  /* -----------------------------------------------------
     Is this an actual, resolved city selection — not the
     generic "All Cities" / "Your City" placeholder state?
  ----------------------------------------------------- */

  const isRealCitySelection =
    selectedCity &&
    !selectedCity.isGeneric &&
    selectedCity.cityName !== "All Cities" &&
    selectedCity.cityName !== "Your City";

  /* -----------------------------------------------------
     STEP 1: CITY-SPECIFIC OVERRIDE

     Only applies when the visitor has a real selected city
     AND the package has an explicit cityLinks entry for it
     (admin-configured exact slug — takes full priority).
  ----------------------------------------------------- */

  if (
    isRealCitySelection &&
    selectedCity._id &&
    Array.isArray(item?.cityLinks) &&
    item.cityLinks.length > 0
  ) {
    const cityMatch = item.cityLinks.find(
      (link) =>
        link?.cityId &&
        String(link.cityId) === String(selectedCity._id)
    );

    if (
      cityMatch?.slugUrl &&
      typeof cityMatch.slugUrl === "string" &&
      cityMatch.slugUrl.trim() !== ""
    ) {
      return cityMatch.slugUrl
        .trim()
        .replace(/^\/+|\/+$/g, "");
    }
  }

  /* -----------------------------------------------------
     STEP 2: BASE SLUG FALLBACK CHAIN
  ----------------------------------------------------- */

  const possibleSlugs = [
    item?.linkedSlugUrl,

    item?.subService?.basicInfo?.slugUrl,
    item?.subService?.slugUrl,
    item?.subService?.slug,

    item?.basicInfo?.slugUrl,

    item?.slugUrl,
    item?.slug,

    item?.subServiceSlugUrl,
  ];

  const validSlug = possibleSlugs.find(
    (slug) =>
      typeof slug === "string" &&
      slug.trim() !== "" &&
      slug !== "undefined" &&
      slug !== "null"
  );

  let baseSlug = validSlug
    ? validSlug.trim().replace(/^\/+|\/+$/g, "")
    : null;

  /*
   * Last fallback only — derive from title.
   * Allows older cards that do not yet have linkedSlugUrl
   * to continue working.
   */
  if (!baseSlug && item?.title) {
    baseSlug = item.title
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  if (!baseSlug) return "";

  /* -----------------------------------------------------
     STEP 3: AUTO-APPEND CITY

     No admin override was found — if the visitor has a
     real city selected, append it to the base slug so the
     URL still reflects their city.
  ----------------------------------------------------- */

  if (isRealCitySelection && selectedCity.cityName) {
    const citySlugPart = selectedCity.cityName
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-");

    if (
      citySlugPart &&
      !baseSlug.endsWith(`-${citySlugPart}`)
    ) {
      return `${baseSlug}-${citySlugPart}`;
    }
  }

  return baseSlug;
}

/* =========================================================
   PACKAGE CARD
========================================================= */

const PackageCard = memo(function PackageCard({
  item,
  index,
  onOpenLeadForm,
  selectedCity,
}) {
  const {
    eventsText,
    durationText,
    priceText,
    ratingValue,
    reviewCount,
    waHref,
    packageSlug,
  } = useMemo(() => {
    /* -----------------------------------------------------
       EVENTS
    ----------------------------------------------------- */

    const eventValue =
      item?.eventCount ||
      item?.eventsCount;

    const eventsText = eventValue
      ? eventValue
          .toString()
          .toLowerCase()
          .includes("events")
        ? eventValue
        : `${eventValue} Events`
      : "195+ Events";

    /* -----------------------------------------------------
       DURATION
    ----------------------------------------------------- */

    const durationText =
      item?.duration ||
      item?.durationRange ||
      "30-90 Days";

    /* -----------------------------------------------------
       PRICE
    ----------------------------------------------------- */

    const priceValue =
      item?.startingPrice;

    const priceText = priceValue
      ? priceValue
          .toString()
          .toLowerCase()
          .includes("from")
        ? priceValue
        : `From ${priceValue}`
      : "From 1.5L";

    /* -----------------------------------------------------
       RATING
    ----------------------------------------------------- */

    const ratingValue =
      item?.rating?.value ||
      item?.rating ||
      4.9;

    /* -----------------------------------------------------
       REVIEWS
    ----------------------------------------------------- */

    const reviewCount =
      item?.reviewCount ||
      item?.rating?.reviews ||
      130;

    /* -----------------------------------------------------
       WHATSAPP
    ----------------------------------------------------- */

    const waHref =
      `https://wa.me/919148721299?text=${encodeURIComponent(
        `Hi! I'm interested in the "${
          item?.title || "Event Package"
        }" package. Could you please share more details?`
      )}`;

    /* -----------------------------------------------------
       PACKAGE DETAIL SLUG

       Resolved per the visitor's selected city — see
       getPackageSlug() for the city-first priority order.
    ----------------------------------------------------- */

    const packageSlug =
      getPackageSlug(item, selectedCity);

    return {
      eventsText,
      durationText,
      priceText,
      ratingValue,
      reviewCount,
      waHref,
      packageSlug,
    };
  }, [item, selectedCity]);

  /* =======================================================
     PACKAGE DETAIL URL
  ======================================================= */

  const packageDetailHref = packageSlug
    ? `/${packageSlug}`
    : "#";

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-start justify-between gap-3">

        {/* Category */}

        <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-gray-700">
          {item?.category || "CORPORATE"}
        </span>

        {/* Rocket */}

        <div className="flex items-center justify-center w-7 h-7 sm:w-12 sm:h-12 shrink-0">
          <Rocket
            className="text-blue-800 w-6 h-6 sm:w-10 sm:h-10"
            strokeWidth={2.5}
          />
        </div>

      </div>

      {/* =====================================================
          TITLE
      ===================================================== */}

      <h3 className="mt-1.5 sm:mt-3 text-base sm:text-2xl font-bold tracking-tight text-gray-900 break-words">
        {item?.title ||
          "Corporate Event Management"}
      </h3>

      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      <p className="mt-1 sm:mt-2 text-xs sm:text-base text-gray-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
        {item?.description ||
          "End-to-end planning for corporate meetings, celebrations, conferences, and business events"}
      </p>

      {/* =====================================================
          STATS
      ===================================================== */}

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

      {/* =====================================================
          INCLUDED SERVICES
      ===================================================== */}

      <div>

        <p className="text-[9px] sm:text-xs font-bold uppercase tracking-wider text-gray-400 mb-1 sm:mb-2.5">
          INCLUDED SERVICES
        </p>

        <div className="flex flex-wrap gap-1 sm:gap-2">

          {Array.isArray(
            item?.includedServices
          ) &&
          item.includedServices.length > 0 ? (

            item.includedServices.map(
              (service, i) => (
                <span
                  key={i}
                  className="bg-gray-100 rounded-full px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700"
                >
                  {typeof service ===
                  "object"
                    ? service?.name ||
                      service?.title ||
                      ""
                    : service}
                </span>
              )
            )

          ) : (

            [
              "Photography",
              "Decoration",
              "Catering",
              "AV Systems",
              "Sound & LED",
            ].map(
              (service, i) => (
                <span
                  key={i}
                  className="bg-gray-100 rounded-full px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[10px] sm:text-sm font-medium text-gray-700"
                >
                  {service}
                </span>
              )
            )

          )}

        </div>

      </div>

      {/* =====================================================
          RATING
      ===================================================== */}

      <div className="mt-2 sm:mt-4 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-sm font-bold text-gray-900">

        <Star
          size={13}
          className="fill-black text-black shrink-0 sm:w-4 sm:h-4"
        />

        <span>
          {ratingValue}
        </span>

        <span className="text-gray-500 font-normal">
          ({reviewCount} Reviews)
        </span>

      </div>

      {/* =====================================================
          BOTTOM ACTIONS
      ===================================================== */}

      <div>

        <hr className="my-2 sm:my-5 border-gray-100" />

        <div className="flex items-center gap-1.5 sm:gap-3">

          {/* =================================================
              EXPLORE PACKAGES

              IMPORTANT:
              This opens:

              /[slugUrl]

              Example:

              Wedding Photography (Bangalore selected)
              -> /wedding-photography-bangalore

              Corporate Event Management (Bangalore selected)
              -> /corporate-event-management-bangalore

              The slug is resolved per the visitor's selected
              city first (item.cityLinks override), falling
              back to base slug + auto-appended city. See
              getPackageSlug().
          ================================================= */}

          <Link
            href={packageDetailHref}
            onClick={(event) => {
              /*
               * If there is no slug, prevent navigation
               * instead of sending the user to a broken "#"
               * URL.
               */
              if (!packageSlug) {
                event.preventDefault();

                console.warn(
                  "No Package Detail slug found for card:",
                  item
                );
              }
            }}
            className="flex-1 bg-blue-800 hover:bg-gray-800 text-white rounded-lg sm:rounded-xl py-2 sm:py-3.5 text-center text-[11px] sm:text-sm font-semibold transition"
          >
            {item?.buttonOneText ||
              "Explore Packages"}
          </Link>

          {/* =================================================
              GET FREE QUOTE

              Existing action preserved.
          ================================================= */}

          <button
            type="button"
            onClick={() =>
              onOpenLeadForm(item)
            }
            className="flex-1 border border-blue-800 hover:bg-gray-200 bg-white text-black rounded-lg sm:rounded-xl py-2 sm:py-3.5 text-center text-[11px] sm:text-sm font-semibold transition"
          >
            {item?.buttonTwoText ||
              "Get Free Quote"}
          </button>

          {/* =================================================
              WHATSAPP

              Existing action preserved.
          ================================================= */}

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

/* =========================================================
   SERVICE PACKAGES
========================================================= */

export default function ServicePackages({
  packages = [],
  sectionTitle =
    "Find the Perfect Event Planning Solution",
  sectionDescription =
    "Whether you're planning a wedding, birthday celebration, corporate conference, or intimate family gathering, discover tailored event planning solutions with verified professionals.",
}) {
  const [
    isLeadFormOpen,
    setIsLeadFormOpen,
  ] = useState(false);

  const [
    selectedPackage,
    setSelectedPackage,
  ] = useState(null);

  /* =======================================================
     SELECTED CITY

     Read once here and passed down to every PackageCard so
     "Explore Packages" links to the right city-specific page.
  ======================================================= */

  const { selectedCity } = useCity();

  /* =======================================================
     OPEN LEAD FORM
  ======================================================= */

  const handleOpenLeadForm =
    useCallback((item) => {
      setSelectedPackage(item);
      setIsLeadFormOpen(true);
    }, []);

  /* =======================================================
     CLOSE LEAD FORM
  ======================================================= */

  const handleCloseLeadForm =
    useCallback(() => {
      setIsLeadFormOpen(false);
      setSelectedPackage(null);
    }, []);

  /* =======================================================
     NO PACKAGES
  ======================================================= */

  if (!packages?.length) {
    return null;
  }

  return (
    <section className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">

      {/* =====================================================
          SECTION HEADER
      ===================================================== */}

      <div className="text-center mb-6 sm:mb-10">

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
          {sectionTitle}
        </h2>

        {sectionDescription && (
          <p className="mt-3 text-sm sm:text-base text-gray-500 max-w-3xl mx-auto leading-relaxed">
            {sectionDescription}
          </p>
        )}

      </div>

      {/* =====================================================
          PACKAGE CARDS
      ===================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">

        {packages.map(
          (item, index) => (
            <PackageCard
              key={
                item?._id ||
                item?.linkedSlugUrl ||
                item?.basicInfo?.slugUrl ||
                index
              }
              item={item}
              index={index}
              onOpenLeadForm={
                handleOpenLeadForm
              }
              selectedCity={
                selectedCity
              }
            />
          )
        )}

      </div>

      {/* =====================================================
          LEAD FORM MODAL

          Existing behavior preserved.
      ===================================================== */}

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={
          handleCloseLeadForm
        }
        packageData={
          selectedPackage
        }
      />

    </section>
  );
}