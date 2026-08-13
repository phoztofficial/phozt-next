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
import { apiSearchServicePages, apiGetPublicActiveCities } from "@/helper/api";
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
// CITIES — fallback list only, used while the admin-added
// active cities are loading or if that fetch returns empty/fails.
// The real dropdown list now comes from apiGetPublicActiveCities
// (same source as the "Find Us In Your City" section).
// =====================================================

const FALLBACK_CITIES = [
  "Bangaluru",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Chennai",
];

// Debounce delay (ms) before firing a search-as-you-type request
const SEARCH_DEBOUNCE_MS = 350;
const MIN_SEARCH_LENGTH = 2;

// =====================================================
// KEYWORD → PAGE REDIRECTS
// If the typed search contains any of these keywords, jump straight
// to the matching canonical category page instead of running the
// fuzzy service search. Checked in array order — first match wins.
// =====================================================

const KEYWORD_REDIRECTS = [
  { keywords: ["photography", "photo"], slug: "photography" },
  { keywords: ["makeup", "make-up", "make up"], slug: "make-up" },
  { keywords: ["decoration", "decor", "birthday"], slug: "decoration" },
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

  // Admin-added active cities (fetched, replaces the old static CITIES array)
  const [cityList, setCityList] = useState([]);
  const [cityListLoading, setCityListLoading] = useState(true);

  // Search type-ahead state
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);

  // Single ref covers the whole search-bar block (pill + both dropdowns)
  // so outside-click detection works without the dropdowns clipping
  // or closing before a click on them registers.
  const searchBarRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch admin-added active cities (same source/endpoint as the
  // "Find Us In Your City" section) to populate the dropdown.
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

  // Cities to render in the dropdown: admin cities if we have them
  // (full objects, with _id intact so selection can be matched against
  // cityLinks[].cityId elsewhere in the app), otherwise the fallback
  // list (used while loading or on empty/failed fetch — these have no
  // real _id, which is fine since they're only a loading/fallback state).
  const dropdownCities = cityList.length
    ? cityList.filter((c) => c?.cityName)
    : FALLBACK_CITIES.map((name) => ({ cityName: name }));

  const { selectedCity, loading, updateCity } = useCity();

  // Close both dropdowns on a genuine outside click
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
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Safe check for Next.js SSR hydration & context loading state
  const cityName = !mounted || loading
    ? "Detecting..."
    : selectedCity?.cityName || "Your City";

  // Pass the FULL city object through (including _id) so downstream
  // consumers like ServicePackages can match it against cityLinks[].cityId.
  const handleCitySelect = (city) => {
    updateCity(city);
    setIsCityOpen(false);
  };

  // ================================
  // ADMIN DYNAMIC DATA
  // ================================
  const title =
    homeData?.basicInfo?.pageTitle ||
    "Your Perfect Event with Trusted Event Professionals";
  const description =
    homeData?.basicInfo?.h1Description ||   // ✅ correct field name (was: basicInfo?.description)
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

  // ================================
  // TYPE-AHEAD: fetch matching services as the user types
  // ================================
  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < MIN_SEARCH_LENGTH) {
      setSearchResults([]);
      setIsSearchOpen(false);
      setSearchLoading(false);
      return;
    }

    // Keyword redirect words don't need a fuzzy suggestions dropdown —
    // Search/Enter will jump straight to the category page for these.
    if (findKeywordRedirectSlug(query)) {
      setSearchResults([]);
      setIsSearchOpen(false);
      setSearchLoading(false);
      return;
    }

    setSearchLoading(true);
    setIsCityOpen(false); // don't show both dropdowns at once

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

  const getResultLabel = (service) =>
    service?.basicInfo?.pageTitle ||
    service?.basicInfo?.title ||
    service?.basicInfo?.slugUrl ||
    "Untitled service";

  const goToService = (service) => {
    if (!service?.basicInfo?.slugUrl) return;
    setSearchQuery(getResultLabel(service));
    setIsSearchOpen(false);
    router.push(`/${service.basicInfo.slugUrl}`);
  };

  const goToSlug = (slug) => {
    setIsSearchOpen(false);
    router.push(`/${slug}`);
  };

  // ================================
  // SEARCH HANDLER (Enter key / Search button)
  // ================================
  const handleSearch = async () => {
    const query = searchQuery.trim();

    if (!query) {
      toast.error("Please enter the service you are looking for.");
      return;
    }

    // Keyword redirect takes priority over fuzzy search results
    const redirectSlug = findKeywordRedirectSlug(query);
    if (redirectSlug) {
      goToSlug(redirectSlug);
      return;
    }

    // If suggestions are already showing, just go to the top match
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

  return (
    <>
      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prefillService={searchQuery}
      />

      <section className="w-full bg-white px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 text-center">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-black font-extrabold leading-tight tracking-tight text-3xl sm:text-4xl lg:text-6xl">
            {title}
          </h1>

          {/* description is HTML from the admin's RichTextEditor — must be
              rendered via dangerouslySetInnerHTML, not as plain text */}
          <div
            className="prose max-w-3xl mx-auto mt-5 text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          {/* SEARCH BAR — searchBarRef wraps the WHOLE block (pill +
              both dropdowns) so clicks on either dropdown count as
              "inside" and never get closed before they register. No
              overflow-hidden on this outer wrapper, so neither dropdown
              gets clipped by the pill's rounded-corner overflow-hidden. */}
          <div ref={searchBarRef} className="mt-10 mx-auto max-w-4xl relative">
            <div className="flex flex-col md:flex-row bg-white border border-gray-300 rounded-2xl md:rounded-full overflow-hidden shadow-lg">
              {/* SERVICE INPUT */}
              <div className="flex-1 flex items-center gap-3 px-6 py-4 border-b md:border-b-0">
                <Search size={18} className="text-black" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchResults.length) setIsSearchOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                    if (e.key === "Escape") setIsSearchOpen(false);
                  }}
                  placeholder="What service do you need?"
                  className="w-full bg-transparent outline-none text-sm text-black placeholder:text-gray-500 leading-none"
                />
              </div>

              {/* LOCATION */}
              <div className="flex items-center justify-center gap-2 px-4 py-4 min-w-[140px] border-l border-gray-300">
                <button
                  type="button"
                  onClick={() => {
                    setIsCityOpen((prev) => !prev);
                    setIsSearchOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <MapPin size={20} className="text-black shrink-0" />
                  <span className="text-sm font-medium text-black whitespace-nowrap">
                    {cityName}
                  </span>
                  <ChevronDown
                    size={14}
                    className={`text-black shrink-0 transition-transform ${
                      isCityOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>

              {/* BUTTON */}
              <button
                onClick={handleSearch}
                className="flex items-center justify-center px-8 py-4 min-w-[150px] bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-colors text-sm"
              >
                Search
              </button>
            </div>

            {/* SEARCH SUGGESTIONS PANEL (type-ahead) */}
            {isSearchOpen && (
              <div
                className="
                  absolute z-50 bg-white border border-gray-200 shadow-xl
                  rounded-2xl overflow-hidden text-left
                  top-full mt-2
                  left-4 right-4 md:right-[220px]
                  max-h-72 overflow-y-auto
                "
              >
                {searchLoading && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    Searching…
                  </div>
                )}

                {!searchLoading && searchResults.length === 0 && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    No matching services found.
                  </div>
                )}

                {!searchLoading &&
                  searchResults.map((service, idx) => (
                    <button
                      key={service?._id || service?.basicInfo?.slugUrl || idx}
                      type="button"
                      onClick={() => goToService(service)}
                      className="w-full flex items-center gap-2 text-left px-4 py-2.5 text-sm text-black hover:bg-blue-50 hover:text-blue-600 transition"
                    >
                      <Search size={14} className="shrink-0 text-gray-400" />
                      <span className="truncate">
                        {getResultLabel(service)}
                      </span>
                    </button>
                  ))}
              </div>
            )}

            {/* CITY DROPDOWN PANEL — populated from admin-added active
                cities (apiGetPublicActiveCities), same source as the
                "Find Us In Your City" section. Falls back to a short
                static list while loading or if none are returned.
                Full city objects (with _id) are kept intact so the
                selection can be matched against cityLinks[].cityId
                elsewhere in the app (e.g. ServicePackages). */}
            {isCityOpen && (
              <div
                className="
                  absolute z-50 bg-white border border-gray-200 shadow-xl
                  rounded-2xl overflow-hidden
                  top-full mt-2
                  left-4 right-4 md:left-auto md:right-2
                  md:w-56
                  max-h-72 overflow-y-auto
                "
              >
                {cityListLoading && (
                  <div className="px-4 py-3 text-sm text-gray-500">
                    Loading cities…
                  </div>
                )}

                {!cityListLoading &&
                  dropdownCities.map((city) => (
                    <button
                      key={city._id || city.cityName}
                      type="button"
                      onClick={() => handleCitySelect(city)}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 hover:text-blue-600 transition ${
                        cityName === city.cityName
                          ? "text-blue-600 font-semibold bg-blue-50"
                          : "text-black"
                      }`}
                    >
                      {city.cityName}
                    </button>
                  ))}
              </div>
            )}
          </div>

          {/* POPULAR SEARCHES */}
          <div className="mt-14 flex flex-wrap justify-center gap-3">
            <span className="text-black font-semibold text-sm mt-2">
              Popular Searches:
            </span>

            {popularSearches.map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  setSearchQuery(
                    typeof item === "string" ? item : item?.title
                  )
                }
                className="px-4 py-2 rounded-full border border-gray-300 text-black text-xs sm:text-sm hover:border-blue-500 hover:text-blue-600 transition"
              >
                {typeof item === "string" ? item : item?.title}
              </button>
            ))}
          </div>

          {/* TRUST STATS */}
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-10">
            {trustStats.map(({ icon: Icon, value, label }, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <Icon size={42} className="text-black mb-5" />
                <h3 className="text-black font-bold text-2xl">{value}</h3>
                <p className="text-gray-700 text-lg mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;