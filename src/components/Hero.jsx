"use client";

import React, { useState, useEffect, useCallback, useMemo, memo } from "react";
import dynamic from "next/dynamic";
import { Search, MapPin } from "lucide-react";
import { FaAward, FaUser, FaStar } from "react-icons/fa";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useCity } from "../context/CityContext";
import { apiSearchServicePages } from "../helper/api";

// Dynamically import heavy modals to avoid inflating the main critical bundle
const LeadFormModal = dynamic(() => import("./LeadFormModal"), {
  loading: () => null,
  ssr: false,
});

/* ---------------- CONSTANTS & FALLBACK DATA ---------------- */

const DEFAULT_POPULAR_SEARCHES = [
  "Wedding Photography",
  "Pre Wedding Shoot",
  "Birthday Decoration",
  "Wedding Decoration",
  "Catering",
  "DJ",
];

const DEFAULT_TRUST_STATS = [
  { icon: FaAward, value: "1000+", label: "Events Completed" },
  { icon: FaUser, value: "500+", label: "Trusted Professionals" },
  { icon: FaStar, value: "4.9/5", label: "Customer Rating" },
  { icon: RiVerifiedBadgeLine, value: "100%", label: "Verified Vendors" },
];

/* ---------------- SUB-COMPONENTS ---------------- */

const SearchResultsGrid = memo(({ searching, searchResults, searchQuery }) => {
  if (searching) {
    return (
      <div className="mt-8 max-w-4xl mx-auto text-center py-4">
        <p className="text-gray-500 font-medium animate-pulse">Searching for services...</p>
      </div>
    );
  }

  if (searchResults.length === 0) {
    return (
      <div className="mt-8 max-w-4xl mx-auto text-center py-4">
        <p className="text-gray-500">No results found for &quot;{searchQuery}&quot;.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 max-w-4xl mx-auto text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {searchResults.map((page) => (
          <a
            key={page._id}
            href={`/${page.basicInfo?.slugUrl || ""}`}
            className="block border border-gray-200 rounded-xl p-4 hover:shadow-md hover:border-blue-300 transition duration-200 bg-white"
          >
            <h4 className="font-bold text-gray-900">
              {page.basicInfo?.pageTitle || "Untitled Service"}
            </h4>
            {page.seo?.metaDescription && (
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                {page.seo.metaDescription}
              </p>
            )}
          </a>
        ))}
      </div>
    </div>
  );
});

SearchResultsGrid.displayName = "SearchResultsGrid";

const PopularSearches = memo(({ searches, onSelect }) => {
  return (
    <div className="mt-14 flex flex-wrap justify-center items-center gap-3">
      <span className="text-black font-semibold text-sm">Popular Searches:</span>
      {searches.map((item, index) => {
        const title = typeof item === "string" ? item : item?.title || "";
        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(title)}
            className="px-4 py-2 rounded-full border border-gray-300 text-xs sm:text-sm text-gray-800 hover:border-blue-500 hover:text-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {title}
          </button>
        );
      })}
    </div>
  );
});

PopularSearches.displayName = "PopularSearches";

const TrustStats = memo(({ stats }) => {
  return (
    <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-10">
      {stats.map(({ icon: Icon, value, label }, index) => (
        <div key={index} className="flex flex-col items-center text-center">
          {Icon && <Icon size={42} className="text-black mb-5" aria-hidden="true" />}
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
          <p className="text-gray-700 text-base sm:text-lg mt-1">{label}</p>
        </div>
      ))}
    </div>
  );
});

TrustStats.displayName = "TrustStats";

/* ---------------- MAIN HERO COMPONENT ---------------- */

function Hero({ homeData }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { selectedCity, loading } = useCity();

  useEffect(() => {
    setMounted(true);
  }, []);

  const cityName = useMemo(() => {
    if (!mounted || loading) return "Detecting...";
    return selectedCity?.cityName || "Your City";
  }, [mounted, loading, selectedCity?.cityName]);

  const title = useMemo(() => {
    return (
      homeData?.basicInfo?.mainHeading ||
      homeData?.content?.mainHeading ||
      "Your Perfect Event with Trusted Event Professionals"
    );
  }, [homeData]);

  const description = useMemo(() => {
    return (
      homeData?.basicInfo?.h1Description ||
      homeData?.content?.mainDescription ||
      "Create memories that last a lifetime with Phozt."
    );
  }, [homeData]);

  const popularSearches = useMemo(() => {
    return homeData?.topSearches?.length > 0
      ? homeData.topSearches
      : DEFAULT_POPULAR_SEARCHES;
  }, [homeData?.topSearches]);

  const trustStats = useMemo(() => {
    return homeData?.stats?.length > 0 ? homeData.stats : DEFAULT_TRUST_STATS;
  }, [homeData?.stats]);

  const handleSearch = useCallback(async () => {
    const trimmedQuery = searchQuery.trim();
    if (!trimmedQuery) {
      toast.error("Please enter the service you are looking for.");
      return;
    }

    setSearching(true);
    setHasSearched(true);

    try {
      const res = await apiSearchServicePages(trimmedQuery);
      setSearchResults(res?.data?.data || []);
    } catch (err) {
      console.error("Hero search error:", err);
      toast.error("Search failed. Please try again.");
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  }, [searchQuery]);

  const handlePopularSearchClick = useCallback((value) => {
    setSearchQuery(value);
  }, []);

  return (
    <>
      {isModalOpen && (
        <LeadFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          prefillService={searchQuery}
        />
      )}

      <section className="w-full bg-white px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 text-center text-black">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-black font-extrabold leading-tight tracking-tight text-3xl sm:text-4xl lg:text-6xl">
            {title}
          </h1>

          <div
            className="prose max-w-3xl mx-auto mt-5 text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: description }}
          />

          {/* SEARCH BAR */}
          <div className="mt-10 mx-auto max-w-4xl flex flex-col md:flex-row bg-white border border-gray-300 rounded-2xl md:rounded-full overflow-hidden shadow-lg focus-within:ring-2 focus-within:ring-blue-500">
            <div className="flex-1 flex items-center gap-3 px-6 py-4 border-b md:border-b-0 border-gray-200">
              <Search size={18} className="text-gray-700 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="What service do you need?"
                className="w-full bg-transparent outline-none text-sm sm:text-base text-black placeholder:text-gray-500"
                aria-label="Search service"
              />
            </div>

            <div className="flex items-center justify-center gap-2 px-4 py-4 min-w-[140px] border-l-0 md:border-l border-gray-200 bg-gray-50 md:bg-transparent">
              <MapPin size={20} className="text-gray-700 flex-shrink-0" />
              <span className="text-sm font-medium text-black truncate">{cityName}</span>
            </div>

            <button
              type="button"
              onClick={handleSearch}
              disabled={searching}
              className="flex items-center justify-center px-8 py-4 min-w-[150px] bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold transition-colors disabled:opacity-60"
            >
              {searching ? "Searching..." : "Search"}
            </button>
          </div>

          {/* DYNAMIC SEARCH RESULTS */}
          {hasSearched && (
            <SearchResultsGrid
              searching={searching}
              searchResults={searchResults}
              searchQuery={searchQuery}
            />
          )}

          {/* POPULAR SEARCHES */}
          <PopularSearches searches={popularSearches} onSelect={handlePopularSearchClick} />

          {/* TRUST STATS */}
          <TrustStats stats={trustStats} />
        </div>
      </section>
    </>
  );
}

export default memo(Hero);