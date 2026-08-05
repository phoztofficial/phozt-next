"use client";

import React, { useEffect, useState } from "react";
import LeadFormModal from "./LeadFormModal";
import { Search, MapPin } from "lucide-react";
import { FaAward, FaUser, FaStar } from "react-icons/fa";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useCity } from "../context/CityContext";
import { apiSearchServicePages } from "../helper/api";

/* ---------------- FALLBACK DATA ---------------- */

const POPULAR_SEARCHES = [
  "Wedding Photography",
  "Pre Wedding Shoot",
  "Birthday Decoration",
  "Wedding Decoration",
  "Catering",
  "DJ",
];

const TRUST_STATS = [
  {
    icon: FaAward,
    value: "1000+",
    label: "Events Completed",
  },
  {
    icon: FaUser,
    value: "500+",
    label: "Trusted Professionals",
  },
  {
    icon: FaStar,
    value: "4.9/5",
    label: "Customer Rating",
  },
  {
    icon: RiVerifiedBadgeLine,
    value: "100%",
    label: "Verified Vendors",
  },
];

/* ------------------------------------------------ */

const Hero = ({ homeData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { selectedCity, loading } = useCity();

  const cityName =
    !mounted || loading
      ? "Detecting..."
      : selectedCity?.cityName || "Your City";

  const title =
    homeData?.basicInfo?.mainHeading ||
    homeData?.content?.mainHeading ||
    "Your Perfect Event with Trusted Event Professionals";

  const description =
    homeData?.basicInfo?.h1Description ||
    homeData?.content?.mainDescription ||
    "Create memories that last a lifetime with Phozt.";

  const popularSearches =
    homeData?.topSearches?.length > 0
      ? homeData.topSearches
      : POPULAR_SEARCHES;

  const trustStats =
    homeData?.stats?.length > 0
      ? homeData.stats
      : TRUST_STATS;

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast.error("Please enter the service you are looking for.");
      return;
    }

    setSearching(true);
    setHasSearched(true);

    try {
      const res = await apiSearchServicePages(searchQuery.trim());

      setSearchResults(res?.data?.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Search failed. Please try again.");
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handlePopularSearchClick = (item) => {
    const value =
      typeof item === "string"
        ? item
        : item?.title || "";

    setSearchQuery(value);
  };

  return (
    <>
      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prefillService={searchQuery}
      />

      <section className="w-full bg-white px-4 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-20 text-center text-black">
        <div className="max-w-6xl mx-auto">

          <h1 className="text-black font-extrabold leading-tight tracking-tight text-3xl sm:text-4xl lg:text-6xl">
            {title}
          </h1>

          <div
            className="prose max-w-3xl mx-auto mt-5 text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: description,
            }}
          />

          {/* SEARCH BAR */}

          <div className="mt-10 mx-auto max-w-4xl flex flex-col md:flex-row bg-white border border-gray-300 rounded-2xl md:rounded-full overflow-hidden shadow-lg">

            <div className="flex-1 flex items-center gap-3 px-6 py-4 border-b md:border-b-0">
              <Search
                size={18}
                className="text-black"
              />

              <input
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearch()
                }
                placeholder="What service do you need?"
                className="w-full bg-transparent outline-none text-sm text-black placeholder:text-gray-500"
              />
            </div>

            <div className="flex items-center justify-center gap-2 px-4 py-4 min-w-[140px] border-l border-gray-300">
              <MapPin
                size={20}
                className="text-black"
              />

              <span className="text-sm font-medium text-black">
                {cityName}
              </span>
            </div>

            <button
              onClick={handleSearch}
              disabled={searching}
              className="flex items-center justify-center px-8 py-4 min-w-[150px] bg-blue-500 hover:bg-blue-600 text-white font-semibold transition disabled:opacity-60"
            >
              {searching
                ? "Searching..."
                : "Search"}
            </button>

          </div>

          {/* SEARCH RESULTS */}

          {hasSearched && (
            <div className="mt-8 max-w-4xl mx-auto text-left">

              {searching ? (
                <p className="text-center text-gray-500">
                  Searching...
                </p>
              ) : searchResults.length === 0 ? (
                <p className="text-center text-gray-500">
                  No results found for "{searchQuery}".
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {searchResults.map((page) => (
                    <a
                      key={page._id}
                      href={`/${page.basicInfo?.slugUrl || ""}`}
                      className="block border rounded-xl p-4 hover:shadow-md transition"
                    >
                      <h4 className="font-bold text-gray-900">
                        {page.basicInfo?.pageTitle}
                      </h4>

                      {page.seo?.metaDescription && (
                        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                          {page.seo.metaDescription}
                        </p>
                      )}
                    </a>
                  ))}

                </div>
              )}

            </div>
          )}

          {/* POPULAR SEARCHES */}

          <div className="mt-14 flex flex-wrap justify-center gap-3">
            <span className="text-black font-semibold text-sm mt-2">
              Popular Searches:
            </span>

            {popularSearches.map((item, index) => (
              <button
                key={index}
                onClick={() =>
                  handlePopularSearchClick(item)
                }
                className="px-4 py-2 rounded-full border border-gray-300 text-xs sm:text-sm hover:border-blue-500 hover:text-blue-600"
              >
                {typeof item === "string"
                  ? item
                  : item?.title}
              </button>
            ))}

          </div>

          {/* TRUST STATS */}

          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-10">

            {trustStats.map(
              ({ icon: Icon, value, label }, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center"
                >
                  <Icon
                    size={42}
                    className="text-black mb-5"
                  />

                  <h3 className="text-2xl font-bold">
                    {value}
                  </h3>

                  <p className="text-gray-700 text-lg mt-1">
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