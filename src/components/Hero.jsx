"use client";

import React, { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import LeadFormModal from "./LeadFormModal";
import {
  Search,
  MapPin,
  ChevronDown,
} from "lucide-react";

import {
  FaAward,
  FaUser,
  FaStar,
} from "react-icons/fa";

import { RiVerifiedBadgeLine } from "react-icons/ri";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  apiSearchServicePages,
  apiGetPublicActiveCities,
} from "@/helper/api";
import { useCity } from "../context/CityContext";

// =====================================================
// POPULAR SEARCHES
// =====================================================

const POPULAR_SEARCHES = [
  "Wedding Photography",
  "Birthday Decoration",
  "Bridal Makeup",
  "Wedding Decor",
  "Birthday photography",
  "Baby Shower Decoration",
];

// =====================================================
// TRUST STATS
// =====================================================

const TRUST_STATS = [
  {
    icon: FaAward,
    value: "50 +",
    label: "Industry Awards",
  },
  {
    icon: FaUser,
    value: "35K +",
    label: "Happy Customers",
  },
  {
    icon: FaStar,
    value: "4.9",
    label: "Average Rating",
  },
  {
    icon: RiVerifiedBadgeLine,
    value: "Best",
    label: "Quote in Market",
  },
];

// =====================================================
// CITIES — fallback list only
// =====================================================

const FALLBACK_CITIES = [
  "Bangaluru",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Chennai",
];

// =====================================================
// SEARCH CONFIG
// =====================================================

const SEARCH_DEBOUNCE_MS = 350;
const MIN_SEARCH_LENGTH = 2;

// =====================================================
// KEYWORD → PAGE REDIRECTS
// =====================================================

const KEYWORD_REDIRECTS = [
  {
    keywords: ["photography", "photo"],
    slug: "photography",
  },
  {
    keywords: ["makeup", "make-up", "make up"],
    slug: "make-up",
  },
  {
    keywords: ["decoration", "decor", "birthday"],
    slug: "decoration",
  },
];

const findKeywordRedirectSlug = (query) => {
  const q = query.toLowerCase();

  const match = KEYWORD_REDIRECTS.find(({ keywords }) =>
    keywords.some((kw) => q.includes(kw))
  );

  return match?.slug || null;
};

// =====================================================
// HERO COMPONENT
// =====================================================

const Hero = ({ homeData }) => {
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  // City dropdown state
  const [isCityOpen, setIsCityOpen] = useState(false);

  // Admin-added active cities
  const [cityList, setCityList] = useState([]);
  const [cityListLoading, setCityListLoading] = useState(true);

  // Search type-ahead state
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Single ref covers the whole search-bar block
  const searchBarRef = useRef(null);

  // =====================================================
  // MOUNT
  // =====================================================

  useEffect(() => {
    setMounted(true);
  }, []);

  // =====================================================
  // FETCH ACTIVE CITIES
  // =====================================================

  useEffect(() => {
    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();

        if (res.data?.success && res.data?.data?.length) {
          setCityList(res.data.data);
        } else {
          setCityList([]);
        }
      } catch (err) {
        console.error("Error loading active cities:", err);
        setCityList([]);
      } finally {
        setCityListLoading(false);
      }
    };

    loadCities();
  }, []);

  // =====================================================
  // DROPDOWN CITIES
  // =====================================================

  const dropdownCities = cityList.length
    ? cityList.filter((c) => c?.cityName)
    : FALLBACK_CITIES.map((name) => ({
        cityName: name,
      }));

  const { selectedCity, loading, updateCity } = useCity();

  // =====================================================
  // CLOSE DROPDOWNS ON OUTSIDE CLICK
  // =====================================================

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(e.target)
      ) {
        setIsCityOpen(false);
        setIsSearchOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  // =====================================================
  // CITY NAME
  // =====================================================

  const cityName =
    !mounted || loading
      ? "Detecting..."
      : selectedCity?.cityName || "Your City";

  // =====================================================
  // CITY SELECT
  // =====================================================

  const handleCitySelect = (city) => {
    updateCity(city);
    setIsCityOpen(false);
  };

  // =====================================================
  // ADMIN DYNAMIC DATA
  // =====================================================

  const title =
    homeData?.basicInfo?.pageTitle ||
    "Your Perfect Event with Trusted Event Professionals";

  const description =
    homeData?.basicInfo?.h1Description ||
    homeData?.content?.mainDescription ||
    "Create memories that last a lifetime with Phozt.";

  const popularSearches =
    homeData?.topSearches?.length
      ? homeData.topSearches
      : POPULAR_SEARCHES;

  const trustStats =
    homeData?.stats?.length
      ? homeData.stats
      : TRUST_STATS;

  // =====================================================
  // TYPE-AHEAD SEARCH
  // =====================================================

  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < MIN_SEARCH_LENGTH) {
      setSearchResults([]);
      setIsSearchOpen(false);
      setSearchLoading(false);
      return;
    }

    // Keyword redirects don't need suggestions
    if (findKeywordRedirectSlug(query)) {
      setSearchResults([]);
      setIsSearchOpen(false);
      setSearchLoading(false);
      return;
    }

    setSearchLoading(true);
    setIsCityOpen(false);

    const timeoutId = setTimeout(async () => {
      try {
        const res = await apiSearchServicePages(query);

        const pages = res.data?.data || [];

        setSearchResults(pages);
        setIsSearchOpen(true);
      } catch (err) {
        console.error(err);

        setSearchResults([]);
        setIsSearchOpen(false);
      } finally {
        setSearchLoading(false);
      }
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  // =====================================================
  // SEARCH RESULT LABEL
  // =====================================================

  const getResultLabel = (service) =>
    service?.basicInfo?.pageTitle ||
    service?.basicInfo?.title ||
    service?.basicInfo?.slugUrl ||
    "Untitled service";

  // =====================================================
  // GO TO SERVICE
  // =====================================================

  const goToService = (service) => {
    if (!service?.basicInfo?.slugUrl) return;

    setSearchQuery(getResultLabel(service));
    setIsSearchOpen(false);

    router.push(`/${service.basicInfo.slugUrl}`);
  };

  // =====================================================
  // GO TO SLUG
  // =====================================================

  const goToSlug = (slug) => {
    setIsSearchOpen(false);
    router.push(`/${slug}`);
  };

  // =====================================================
  // SEARCH HANDLER
  // =====================================================

  const handleSearch = async () => {
    const query = searchQuery.trim();

    if (!query) {
      toast.error(
        "Please enter the service you are looking for."
      );
      return;
    }

    // Keyword redirect
    const redirectSlug = findKeywordRedirectSlug(query);

    if (redirectSlug) {
      goToSlug(redirectSlug);
      return;
    }

    // Existing suggestions
    if (isSearchOpen && searchResults.length) {
      goToService(searchResults[0]);
      return;
    }

    try {
      const res = await apiSearchServicePages(query);

      const pages = res.data?.data || [];

      if (!pages.length) {
        toast.error("No matching service found.");
        return;
      }

      goToService(pages[0]);
    } catch (err) {
      console.error(err);

      toast.error("Something went wrong.");
    }
  };

  // =====================================================
  // RETURN
  // =====================================================

  return (
    <>
      {/* =====================================================
          LEAD FORM MODAL
      ===================================================== */}

      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prefillService={searchQuery}
      />

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section
        className="
          relative
          w-full
          overflow-hidden
          bg-gradient-to-br
          from-indigo-20
          via-white
          to-amber-50
          px-4
          sm:px-6
          lg:px-10
          py-12
          sm:py-16
          lg:py-20
          text-center
        "
      >
        {/* =====================================================
            DECORATIVE BACKGROUND BLOBS
        ===================================================== */}

        <div
          className="
            pointer-events-none
            absolute
            -top-32
            -left-32
            h-96
            w-96
            rounded-full
            bg-gradient-to-br
            from-blue-400/30
            to-indigo-500/10
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-40
            -right-32
            h-[28rem]
            w-[28rem]
            rounded-full
            bg-gradient-to-tr
            from-amber-300/25
            to-orange-200/10
            blur-3xl
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            top-1/3
            left-1/2
            -translate-x-1/2
            h-72
            w-72
            rounded-full
            bg-gradient-to-b
            from-indigo-200/25
            to-transparent
            blur-3xl
          "
        />

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <div className="relative max-w-6xl mx-auto">

          {/* =====================================================
              HEADING
          ===================================================== */}

          <h1
            className="
              bg-gradient-to-r
              from-blue-700
              via-indigo-600
              to-blue-900
              bg-clip-text
              text-transparent
              font-extrabold
              leading-tight
              tracking-tight
              text-3xl
              sm:text-4xl
              lg:text-6xl
            "
          >
            {title}
          </h1>

          {/* =====================================================
              DESCRIPTION
          ===================================================== */}

          <div
            className="
              prose
              max-w-3xl
              mx-auto
              mt-5
              text-gray-700
              text-sm
              sm:text-base
              lg:text-lg
              leading-relaxed
            "
            dangerouslySetInnerHTML={{
              __html: description,
            }}
          />

          {/* =====================================================
              SEARCH BAR WRAPPER
          ===================================================== */}

          <div
            ref={searchBarRef}
            className="mt-10 mx-auto max-w-4xl relative"
          >

            {/* =====================================================
                SEARCH BAR
            ===================================================== */}

            <div
              className="
                flex
                flex-col
                md:flex-row
                bg-white/95
                backdrop-blur-md
                border
                border-indigo-100
                rounded-2xl
                md:rounded-full
                overflow-hidden
                shadow-2xl
                shadow-indigo-200/40
              "
            >

              {/* =====================================================
                  SERVICE INPUT
              ===================================================== */}

              <div
                className="
                  flex-1
                  flex
                  items-center
                  gap-3
                  px-6
                  py-4
                  border-b
                  md:border-b-0
                "
              >
                <Search
                  size={18}
                  className="text-blue-600 shrink-0"
                />

                <input
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  onFocus={() => {
                    if (searchResults.length) {
                      setIsSearchOpen(true);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }

                    if (e.key === "Escape") {
                      setIsSearchOpen(false);
                    }
                  }}
                  placeholder="What service do you need?"
                  className="
                    w-full
                    bg-transparent
                    outline-none
                    text-sm
                    text-gray-900
                    placeholder:text-gray-400
                    leading-none
                  "
                />
              </div>

              {/* =====================================================
                  LOCATION
              ===================================================== */}

              <div
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  px-4
                  py-4
                  min-w-[140px]
                  border-l
                  border-indigo-100
                "
              >
                <button
                  type="button"
                  onClick={() => {
                    setIsCityOpen((prev) => !prev);
                    setIsSearchOpen(false);
                  }}
                  className="
                    w-full
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >
                  <MapPin
                    size={20}
                    className="text-indigo-600 shrink-0"
                  />

                  <span
                    className="
                      text-sm
                      font-medium
                      text-gray-800
                      whitespace-nowrap
                    "
                  >
                    {cityName}
                  </span>

                  <ChevronDown
                    size={14}
                    className={`
                      text-indigo-600
                      shrink-0
                      transition-transform
                      ${isCityOpen ? "rotate-180" : ""}
                    `}
                  />
                </button>
              </div>

              {/* =====================================================
                  SEARCH BUTTON
              ===================================================== */}

              <button
                onClick={handleSearch}
                className="
                  flex
                  items-center
                  justify-center
                  px-8
                  py-4
                  min-w-[150px]
                  bg-gradient-to-r
                  from-blue-600
                  to-indigo-700
                  hover:from-blue-700
                  hover:to-indigo-800
                  text-white
                  font-semibold
                  transition-all
                  duration-300
                  text-sm
                  shadow-lg
                  shadow-blue-500/30
                "
              >
                Search
              </button>
            </div>

            {/* =====================================================
                SEARCH SUGGESTIONS
            ===================================================== */}

            {isSearchOpen && (
              <div
                className="
                  absolute
                  z-50
                  bg-white
                  border
                  border-indigo-100
                  shadow-2xl
                  shadow-indigo-200/30
                  rounded-2xl
                  overflow-hidden
                  text-left
                  top-full
                  mt-2
                  left-4
                  right-4
                  md:right-[220px]
                  max-h-72
                  overflow-y-auto
                "
              >

                {searchLoading && (
                  <div
                    className="
                      px-4
                      py-3
                      text-sm
                      text-gray-500
                    "
                  >
                    Searching…
                  </div>
                )}

                {!searchLoading &&
                  searchResults.length === 0 && (
                    <div
                      className="
                        px-4
                        py-3
                        text-sm
                        text-gray-500
                      "
                    >
                      No matching services found.
                    </div>
                  )}

                {!searchLoading &&
                  searchResults.map((service, idx) => (
                    <button
                      key={
                        service?._id ||
                        service?.basicInfo?.slugUrl ||
                        idx
                      }
                      type="button"
                      onClick={() =>
                        goToService(service)
                      }
                      className="
                        w-full
                        flex
                        items-center
                        gap-2
                        text-left
                        px-4
                        py-2.5
                        text-sm
                        text-gray-800
                        hover:bg-indigo-50
                        hover:text-indigo-700
                        transition
                      "
                    >
                      <Search
                        size={14}
                        className="
                          shrink-0
                          text-gray-400
                        "
                      />

                      <span className="truncate">
                        {getResultLabel(service)}
                      </span>
                    </button>
                  ))}
              </div>
            )}

            {/* =====================================================
                CITY DROPDOWN
            ===================================================== */}

            {isCityOpen && (
              <div
                className="
                  absolute
                  z-50
                  bg-white
                  border
                  border-indigo-100
                  shadow-2xl
                  shadow-indigo-200/30
                  rounded-2xl
                  overflow-hidden
                  top-full
                  mt-2
                  left-4
                  right-4
                  md:left-auto
                  md:right-2
                  md:w-56
                  max-h-72
                  overflow-y-auto
                "
              >

                {cityListLoading && (
                  <div
                    className="
                      px-4
                      py-3
                      text-sm
                      text-gray-500
                    "
                  >
                    Loading cities…
                  </div>
                )}

                {!cityListLoading &&
                  dropdownCities.map((city) => (
                    <button
                      key={
                        city._id ||
                        city.cityName
                      }
                      type="button"
                      onClick={() =>
                        handleCitySelect(city)
                      }
                      className={`
                        w-full
                        text-left
                        px-4
                        py-2.5
                        text-sm
                        hover:bg-indigo-50
                        hover:text-indigo-700
                        transition
                        ${
                          cityName === city.cityName
                            ? "text-indigo-700 font-semibold bg-indigo-50"
                            : "text-gray-800"
                        }
                      `}
                    >
                      {city.cityName}
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* =====================================================
              POPULAR SEARCHES
          ===================================================== */}

          <div
            className="
              mt-14
              flex
              flex-wrap
              justify-center
              gap-3
            "
          >
            <span
              className="
                text-gray-800
                font-semibold
                text-sm
                mt-2
              "
            >
              Popular Searches:
            </span>

            {popularSearches.map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  setSearchQuery(
                    typeof item === "string"
                      ? item
                      : item?.title
                  )
                }
                className="
                  px-4
                  py-2
                  rounded-full
                  border
                  border-indigo-100
                  bg-white/80
                  text-gray-700
                  text-xs
                  sm:text-sm
                  font-medium
                  shadow-sm
                  hover:bg-indigo-600
                  hover:text-white
                  hover:border-indigo-600
                  hover:-translate-y-0.5
                  transition-all
                  duration-200
                "
              >
                {typeof item === "string"
                  ? item
                  : item?.title}
              </button>
            ))}
          </div>

          {/* =====================================================
              TRUST STATS
          ===================================================== */}

          <div
            className="
              mt-16
              grid
              grid-cols-2
              lg:grid-cols-4
              gap-5
              lg:gap-6
            "
          >
            {trustStats.map(
              (
                { icon: Icon, value, label },
                index
              ) => (
                <div
                  key={index}
                  className="
                    group
                    flex
                    flex-col
                    items-center
                    text-center
                    p-5
                    sm:p-6
                    rounded-2xl
                    bg-white/70
                    backdrop-blur-sm
                    border
                    border-white
                    shadow-lg
                    shadow-indigo-100/50
                    hover:-translate-y-1
                    hover:shadow-xl
                    hover:shadow-indigo-200/50
                    transition-all
                    duration-300
                  "
                >

                  {/* =====================================================
                      STAT ICON
                  ===================================================== */}

                  <div
                    className={`
                      flex
                      items-center
                      justify-center
                      h-16
                      w-16
                      rounded-2xl
                      shadow-lg
                      mb-5
                      group-hover:scale-110
                      transition-transform
                      duration-300
                      ${
                        index === 2
                          ? "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-300/40"
                          : index === 3
                          ? "bg-gradient-to-br from-emerald-500 to-teal-600 shadow-emerald-300/40"
                          : "bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-300/40"
                      }
                    `}
                  >
                    <Icon
                      size={26}
                      className="text-white"
                    />
                  </div>

                  {/* =====================================================
                      STAT VALUE
                  ===================================================== */}

                  <h3
                    className="
                      text-gray-900
                      font-bold
                      text-2xl
                    "
                  >
                    {value}
                  </h3>

                  {/* =====================================================
                      STAT LABEL
                  ===================================================== */}

                  <p
                    className="
                      text-gray-600
                      text-sm
                      sm:text-base
                      lg:text-lg
                      mt-1
                    "
                  >
                    {label}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;