// src/components/ServicePackages.jsx
"use client";

import Link from "next/link";
import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  memo,
} from "react";
import dynamic from "next/dynamic";
import { Star, Rocket } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useCity } from "@/context/CityContext";
import { apiGetPublicActiveCities } from "@/helper/api";

// Dynamic import prevents loading modal JS during initial main-thread execution
const LeadFormModal = dynamic(
  () => import("./LeadFormModal"),
  {
    ssr: false,
  }
);

/* =========================================================
   CITY / SLUG HELPERS
========================================================= */

/**
 * Converts a city name into a URL-safe slug.
 *
 * Ahmedabad       -> ahmedabad
 * Bangalore       -> bangalore
 * Bengaluru       -> bengaluru
 * New Delhi       -> new-delhi
 */
function slugifyCity(cityName = "") {
  return cityName
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Legacy typo fix.
 *
 * This is NOT a real city name and will never come from
 * the City API, so it's kept as a small static safety net
 * on top of the dynamically fetched city list — it only
 * exists to clean up old package slugs like:
 *
 * corporate-event-management-banaglore
 *
 * -> corporate-event-management
 */
const STATIC_CLEANUP_SLUGS = ["banaglore"];

/**
 * Removes an existing city suffix from a slug.
 *
 * `citySlugs` should be sorted longest-first so a
 * multi-word city ("new-delhi") is matched before a
 * shorter one that could be a false-positive suffix
 * ("delhi").
 *
 * This is only used for the AUTO-GENERATED fallback slug
 * (title + city). It is NOT applied to a URL the admin
 * has explicitly entered in the Main Links block — those
 * are used exactly as saved, with zero modification.
 */
function removeCitySuffix(slug = "", citySlugs = []) {
  let cleanSlug = slug
    .toString()
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();

  if (!cleanSlug) {
    return "";
  }

  const allSlugs = [
    ...citySlugs,
    ...STATIC_CLEANUP_SLUGS,
  ];

  let changed = true;

  while (changed) {
    changed = false;

    for (const citySlug of allSlugs) {
      if (!citySlug) continue;

      const suffix = `-${citySlug}`;

      if (cleanSlug.endsWith(suffix)) {
        cleanSlug = cleanSlug.slice(
          0,
          -suffix.length
        );

        changed = true;
        break;
      }
    }
  }

  return cleanSlug
    .replace(/-+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Returns the base package slug, used ONLY for the
 * auto-generated fallback (title + city) when the admin
 * has not saved a URL for the selected city.
 */
function getBasePackageSlug(item = {}, citySlugs = []) {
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
    ? validSlug
        .trim()
        .replace(/^\/+|\/+$/g, "")
    : "";

  /**
   * If no slug exists, derive the base slug from title.
   */
  if (!baseSlug && item?.title) {
    baseSlug = item.title
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  if (!baseSlug) {
    return "";
  }

  /**
   * Remove old city information before adding the
   * currently selected city, when auto-generating.
   */
  return removeCitySuffix(baseSlug, citySlugs);
}

/**
 * Returns the exact package URL slug for the currently
 * selected city.
 *
 * Priority:
 *
 * 1. THE ADMIN'S SAVED CITY-SPECIFIC URL, USED EXACTLY
 *    AS ENTERED — no cleanup, no suffix stripping, no
 *    appending the city name a second time. Whatever is
 *    in cityLinks[].linkedSlugUrl for this city IS the URL.
 *
 * 2. If no admin URL exists for this city, fall back to
 *    an auto-generated slug (clean base slug + city),
 *    using the dynamically fetched active city list to
 *    clean up any stray city suffix already in the base
 *    slug.
 *
 * 3. If no real city is selected, fall back to the clean
 *    base slug alone.
 */
function getPackageSlug(
  item = {},
  selectedCity = null,
  citySlugs = []
) {
  const isRealCitySelection =
    selectedCity &&
    !selectedCity.isGeneric &&
    selectedCity.cityName &&
    selectedCity.cityName !== "All Cities" &&
    selectedCity.cityName !== "Your City";

  const selectedCityId = selectedCity?._id;

  /* =======================================================
     STEP 1
     EXACT ADMIN-ENTERED CITY-SPECIFIC URL

     This is the ONLY source of truth when it exists.
     Do not modify it in any way.
  ======================================================= */

  if (
    isRealCitySelection &&
    selectedCityId &&
    Array.isArray(item?.cityLinks) &&
    item.cityLinks.length > 0
  ) {
    const cityMatch = item.cityLinks.find(
      (link) =>
        link?.cityId &&
        String(link.cityId) ===
          String(selectedCityId)
    );

    if (
      cityMatch?.linkedSlugUrl &&
      typeof cityMatch.linkedSlugUrl ===
        "string" &&
      cityMatch.linkedSlugUrl.trim() !== ""
    ) {
      return cityMatch.linkedSlugUrl
        .trim()
        .replace(/^\/+|\/+$/g, "");
    }
  }

  /* =======================================================
     STEP 2
     FALLBACK — AUTO-GENERATE FROM TITLE/DEFAULT SLUG + CITY

     Only reached when the admin has NOT saved a URL for
     this specific package/city combination.
  ======================================================= */

  const baseSlug = getBasePackageSlug(
    item,
    citySlugs
  );

  if (!baseSlug) {
    return "";
  }

  const selectedCitySlug = isRealCitySelection
    ? slugifyCity(selectedCity.cityName)
    : "";

  if (isRealCitySelection && selectedCitySlug) {
    return `${baseSlug}-${selectedCitySlug}`;
  }

  /* =======================================================
     STEP 3
     NO CITY SELECTED
  ======================================================= */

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
  citySlugs,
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
    /* =====================================================
       EVENTS
    ===================================================== */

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

    /* =====================================================
       DURATION
    ===================================================== */

    const durationText =
      item?.duration ||
      item?.durationRange ||
      "30-90 Days";

    /* =====================================================
       PRICE
    ===================================================== */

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

    /* =====================================================
       RATING
    ===================================================== */

    const ratingValue =
      item?.rating?.value ||
      item?.rating ||
      4.9;

    /* =====================================================
       REVIEWS
    ===================================================== */

    const reviewCount =
      item?.reviewCount ||
      item?.rating?.reviews ||
      130;

    /* =====================================================
       WHATSAPP
    ===================================================== */

    const waHref =
      `https://wa.me/919148721299?text=${encodeURIComponent(
        `Hi! I'm interested in the "${
          item?.title || "Event Package"
        }" package. Could you please share more details?`
      )}`;

    /* =====================================================
       PACKAGE DETAIL SLUG
    ===================================================== */

    const packageSlug =
      getPackageSlug(
        item,
        selectedCity,
        citySlugs
      );

    return {
      eventsText,
      durationText,
      priceText,
      ratingValue,
      reviewCount,
      waHref,
      packageSlug,
    };
  }, [item, selectedCity, citySlugs]);

  /* =======================================================
     FINAL PACKAGE URL
  ======================================================= */

  const packageDetailHref =
    packageSlug
      ? `/${packageSlug}`
      : "#";

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">

      {/* ===================================================
          HEADER
      =================================================== */}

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

      {/* ===================================================
          TITLE
      =================================================== */}

      <h3 className="mt-1.5 sm:mt-3 text-base sm:text-2xl font-bold tracking-tight text-gray-900 break-words">
        {item?.title ||
          "Corporate Event Management"}
      </h3>

      {/* ===================================================
          DESCRIPTION
      =================================================== */}

      <p className="mt-1 sm:mt-2 text-xs sm:text-base text-gray-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
        {item?.description ||
          "End-to-end planning for corporate meetings, celebrations, conferences, and business events"}
      </p>

      {/* ===================================================
          STATS
      =================================================== */}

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

      {/* ===================================================
          INCLUDED SERVICES
      =================================================== */}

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

      {/* ===================================================
          RATING
      =================================================== */}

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

      {/* ===================================================
          BOTTOM ACTIONS
      =================================================== */}

      <div>

        <hr className="my-2 sm:my-5 border-gray-100" />

        <div className="flex items-center gap-1.5 sm:gap-3">

          {/* =================================================
              EXPLORE PACKAGES
          ================================================= */}

          <Link
            href={packageDetailHref}
            onClick={(event) => {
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
          ================================================= */}
<a
          
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 sm:w-12 sm:h-12 border border-black rounded-lg sm:rounded-xl flex items-center justify-center hover:bg-gray-50 transition shrink-0 bg-blue-800"
            aria-label="Contact on WhatsApp"
          >
            <FaWhatsapp
              className="w-4 h-4 sm:w-5 sm:h-5 text-white bg-blue-800 shrink-0"
            />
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
     ADMIN-ADDED CITY SLUGS

     Fetched once from the active cities the admin has
     configured. Used ONLY for cleaning up the
     auto-generated fallback slug (title + city) — never
     applied to a URL the admin explicitly typed into the
     Main Links block.

     Sorted longest-first so a multi-word city name like
     "new-delhi" is matched before a shorter city whose
     name could be a false-positive suffix, like "delhi".
  ======================================================= */

  const [citySlugs, setCitySlugs] =
    useState([]);

  useEffect(() => {
    let active = true;

    async function loadCitySlugs() {
      try {
        const response =
          await apiGetPublicActiveCities();

        const cities =
          response?.data?.data ||
          response?.data ||
          [];

        const list = Array.isArray(cities)
          ? cities
          : [];

        const slugs = list
          .map((city) =>
            slugifyCity(
              city?.cityName ||
                city?.name ||
                ""
            )
          )
          .filter(Boolean)
          .sort(
            (a, b) => b.length - a.length
          );

        if (active) {
          setCitySlugs(slugs);
        }
      } catch (error) {
        console.error(
          "Failed to load active cities for slug cleanup:",
          error?.message || error
        );
      }
    }

    loadCitySlugs();

    return () => {
      active = false;
    };
  }, []);

  /* =======================================================
     SELECTED CITY

     This is the city selected by the visitor.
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

      {/* ===================================================
          SECTION HEADER
      =================================================== */}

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

      {/* ===================================================
          PACKAGE CARDS
      =================================================== */}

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
              citySlugs={citySlugs}
            />
          )
        )}

      </div>

      {/* ===================================================
          LEAD FORM MODAL
      =================================================== */}

      {isLeadFormOpen && (
        <LeadFormModal
          isOpen={isLeadFormOpen}
          onClose={handleCloseLeadForm}
          packageData={selectedPackage}
        />
      )}

    </section>
  );
}