// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/components/Hero.jsx

"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import LeadFormModal from "./LeadFormModal";
import {
  Search,
  MapPin,
} from "lucide-react";

import {
  FaAward,
  FaUser,
  FaStar,
} from "react-icons/fa";

import { RiVerifiedBadgeLine } from "react-icons/ri";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiSearchServicePages } from "@/helper/api";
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
// HERO COMPONENT
// =====================================================

const Hero = ({ homeData }) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const { selectedCity, loading } = useCity();

  console.log("Loading:", loading);
  console.log("Selected City:", selectedCity);

  // Safe check for Next.js SSR hydration & context loading state
  const cityName = !mounted || loading
    ? "Detecting..."
    : selectedCity?.cityName || "Your City";

  // ================================
  // ADMIN DYNAMIC DATA
  // ================================

  const title =
    homeData?.basicInfo?.mainHeading ||
    homeData?.content?.mainHeading ||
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
  // SEARCH HANDLER
  // ================================
const handleSearch = async () => {
  if (!searchQuery.trim()) {
    toast.error("Please enter the service you are looking for.");
    return;
  }

  try {
    const res = await apiSearchServicePages(searchQuery.trim());

    const pages = res.data?.data || [];

    if (!pages.length) {
      toast.error("No matching service found.");
      return;
    }

    const service = pages[0];

    router.push(`/${service.basicInfo.slugUrl}`);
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

          {/* SEARCH BAR */}
          <div className="mt-10 mx-auto max-w-4xl flex flex-col md:flex-row bg-white border border-gray-300 rounded-2xl md:rounded-full overflow-hidden shadow-lg">
            {/* SERVICE INPUT */}
            <div className="flex-1 flex items-center gap-3 px-6 py-4 border-b md:border-b-0">
              <Search size={18} className="text-black" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                placeholder="What service do you need?"
                className="w-full bg-transparent outline-none text-sm text-black placeholder:text-gray-500 leading-none"
              />
            </div>

            {/* LOCATION */}
            <div className="flex items-center justify-center gap-2 px-4 py-4 min-w-[140px] border-l border-gray-300">
              <MapPin size={20} className="text-black shrink-0" />
              <span className="text-sm font-medium text-black whitespace-nowrap">
                {cityName}
              </span>
            </div>

            {/* BUTTON */}
            <button
              onClick={handleSearch}
              className="flex items-center justify-center px-8 py-4 min-w-[150px] bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-colors text-sm"
            >
              Search
            </button>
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