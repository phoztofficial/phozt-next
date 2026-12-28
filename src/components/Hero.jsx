"use client";

// phozt-next/src/components/Hero.jsx
import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Cormorant_Garamond } from "next/font/google";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { FaAward, FaUser, FaStar } from "react-icons/fa";
import { RiVerifiedBadgeLine } from "react-icons/ri";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiSearchServicePages, apiGetPublicActiveCities } from "@/helper/api";
import { useCity } from "../context/CityContext";
import LeadFormModal from "./LeadFormModal";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

/*
  STATIC SLIDES, shown in this order. Files live in /public, so paths start with "/".
  - leave out `title`  -> shows the page title from homeData
  - use `title: ""`    -> image only, no text
  - `position` controls the crop, e.g. "center top"
*/
const SLIDES = [
  { image: "/hero-1.png" },
  { image: "/web-2-new.png", title: "Every ritual, beautifully kept", subtitle: "Photography for the moments you will revisit." },
  { image: "/web-3 (1).jpg", title: "" },
  { image: "/web-3.jpg", title: "Grand days, intimate moments", subtitle: "Decoration designed around your celebration." },
  { image: "/web-4.png", title: "" },
  { image: "/web-5.jpg", title: "Love in every destination", subtitle: "Tell us where, and we will plan from there." },
  { image: "/web-6.jpg", title: "One team for your big day", subtitle: "Photography, makeup and decoration in one place." },
  { image: "/web-7.jpg", title: "" },
];

const DURATION = 4500; // time on each slide, in ms

const CSS = `
  @keyframes heroLetter { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
  .hero-letter { display: inline-block; opacity: 0; animation: heroLetter .5s ease forwards; }
  @media (prefers-reduced-motion: reduce) {
    .hero-letter { opacity: 1; animation: none; }
    .hero-bg { transition: none !important; transform: none !important; }
  }
`;

// Reveals the headline letter by letter, without breaking words across lines
const AnimatedTitle = ({ text }) => {
  let n = 0;
  return (
    <span aria-hidden="true">
      {text.split(" ").map((word, w) => (
        <React.Fragment key={w}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, c) => (
              <span key={c} className="hero-letter" style={{ animationDelay: `${n++ * 40}ms` }}>
                {ch}
              </span>
            ))}
          </span>{" "}
        </React.Fragment>
      ))}
    </span>
  );
};

const HeroSlider = ({ fallbackTitle = "", fallbackSubtitle = "", children }) => {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState({});
  const touchX = useRef(null);
  const total = SLIDES.length;

  const goTo = useCallback((i) => setIndex((i + total) % total), [total]);

  const markReady = (i) =>
    setReady((prev) => (prev[i] ? prev : { ...prev, [i]: true }));

  const nextReady = ready[(index + 1) % total];

  // Autoplay: waits until the next image has downloaded
  useEffect(() => {
    if (!nextReady || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setTimeout(() => goTo(index + 1), DURATION);
    return () => clearTimeout(id);
  }, [index, total, goTo, nextReady]);

  const slide = SLIDES[index];
  const title = slide.title ?? fallbackTitle;
  const subtitle = slide.subtitle ?? (slide.title === undefined ? fallbackSubtitle : "");

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(diff) > 60) goTo(index + (diff < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center justify-center bg-black px-4 pb-24 pt-20 text-center text-white"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      <style>{CSS}</style>

      <div className="absolute inset-0 overflow-hidden">
        {SLIDES.map((s, i) => (
          <div
            key={s.image}
            className="hero-bg absolute inset-0"
            style={{
              opacity: i === index ? 1 : 0,
              transform: i === index ? "scale(1.07)" : "scale(1)",
              transition: "opacity 1s ease, transform 6s linear",
            }}
          >
            {/* First image loads first, then all the others in the background */}
            {(i === 0 || i === index || ready[0]) && (
              <Image
                src={s.image}
                alt=""
                fill
                priority={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: s.position || "center" }}
                onLoad={() => markReady(i)}
                onError={() => markReady(i)}
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-20 w-full">
        <h1 className="sr-only">{fallbackTitle}</h1>

        {/* Fixed minimum height stops the search bar jumping between slides */}
        <div key={index} className={`${serif.className} flex min-h-[220px] flex-col items-center justify-end md:min-h-[250px]`}>
          {title && (
            <p aria-label={title} className="max-w-5xl text-3xl uppercase leading-tight tracking-[0.18em] sm:text-4xl lg:text-6xl">
              <AnimatedTitle text={title} />
            </p>
          )}
          {subtitle && <p className="mt-5 line-clamp-2 max-w-2xl text-lg italic text-white/85 md:text-xl">{subtitle}</p>}
        </div>

        {children}
      </div>

      {/* Counter */}
      <p className="absolute bottom-7 left-8 z-10 hidden text-xs tracking-widest md:block">
        {index + 1} — {total}
      </p>

      {/* Dots with a ring on the active one */}
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center">
        {SLIDES.map((s, i) => (
          <button
            key={s.image}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => goTo(i)}
            className={`flex h-9 w-9 items-center justify-center rounded-full border ${i === index ? "border-white/80" : "border-transparent"}`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
          </button>
        ))}
      </div>
    </section>
  );
};

const POPULAR_SEARCHES = [
  "Wedding Photography", "Birthday Decoration", "Bridal Makeup",
  "Wedding Decor", "Birthday photography", "Baby Shower Decoration",
];

const TRUST_STATS = [
  { icon: FaAward, value: "50 +", label: "Industry Awards" },
  { icon: FaUser, value: "35K +", label: "Happy Customers" },
  { icon: FaStar, value: "4.9", label: "Average Rating" },
  { icon: RiVerifiedBadgeLine, value: "Best", label: "Quote in Market" },
];

const FALLBACK_CITIES = ["Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Chennai"];
const SEARCH_DEBOUNCE_MS = 350;
const MIN_SEARCH_LENGTH = 2;

const KEYWORD_REDIRECTS = [
  { keywords: ["photography", "photo"], slug: "photography" },
  { keywords: ["makeup", "make-up", "make up"], slug: "make-up" },
  { keywords: ["decoration", "decor", "birthday"], slug: "decoration" },
];

const findKeywordRedirectSlug = (query) => {
  const q = query.toLowerCase();
  return KEYWORD_REDIRECTS.find(({ keywords }) => keywords.some((kw) => q.includes(kw)))?.slug || null;
};

const getResultLabel = (s) =>
  s?.basicInfo?.pageTitle || s?.basicInfo?.title || s?.basicInfo?.slugUrl || "Untitled service";

const DROPDOWN =
  "absolute z-50 top-full mt-2 left-4 right-4 max-h-72 overflow-y-auto rounded-2xl bg-[#fbf6ee] text-left text-[#221410] shadow-2xl";
const ITEM = "w-full text-left px-4 py-2.5 text-sm hover:bg-[#221410]/10";

const Hero = ({ homeData }) => {
  const router = useRouter();
  const { selectedCity, loading, updateCity } = useCity();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [cityList, setCityList] = useState([]);
  const [cityListLoading, setCityListLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const searchBarRef = useRef(null);

  useEffect(() => {
    setMounted(true);

    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();
        setCityList(res.data?.success ? res.data?.data || [] : []);
      } catch (err) {
        console.error("Error loading active cities:", err);
      } finally {
        setCityListLoading(false);
      }
    };
    loadCities();

    const handleClickOutside = (e) => {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target)) {
        setIsCityOpen(false);
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const query = searchQuery.trim();

    if (query.length < MIN_SEARCH_LENGTH || findKeywordRedirectSlug(query)) {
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
        setSearchResults(res.data?.data || []);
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

  const dropdownCities = cityList.length
    ? cityList.filter((c) => c?.cityName)
    : FALLBACK_CITIES.map((cityName) => ({ cityName }));

  const cityName = !mounted || loading ? "Detecting..." : selectedCity?.cityName || "Your City";

  const title = homeData?.basicInfo?.pageTitle || "Your Perfect Event with Trusted Event Professionals";
  const description = (
    homeData?.basicInfo?.h1Description ||
    homeData?.content?.mainDescription ||
    "Create memories that last a lifetime with Phozt."
  ).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ");

  const popularSearches = homeData?.topSearches?.length ? homeData.topSearches : POPULAR_SEARCHES;
  const trustStats = homeData?.stats?.length ? homeData.stats : TRUST_STATS;

  const goToSlug = (slug) => {
    setIsSearchOpen(false);
    router.push(`/${slug}`);
  };

  const goToService = (service) => {
    if (!service?.basicInfo?.slugUrl) return;
    setSearchQuery(getResultLabel(service));
    goToSlug(service.basicInfo.slugUrl);
  };

  const handleSearch = async () => {
    const query = searchQuery.trim();
    if (!query) return toast.error("Please enter the service you are looking for.");

    const redirectSlug = findKeywordRedirectSlug(query);
    if (redirectSlug) return goToSlug(redirectSlug);
    if (isSearchOpen && searchResults.length) return goToService(searchResults[0]);

    try {
      const res = await apiSearchServicePages(query);
      const pages = res.data?.data || [];
      if (!pages.length) return toast.error("No matching service found.");
      goToService(pages[0]);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong.");
    }
  };

  return (
    <>
      <LeadFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} prefillService={searchQuery} />

      <HeroSlider fallbackTitle={title} fallbackSubtitle={description}>
        <div ref={searchBarRef} className="relative mx-auto mt-10 max-w-3xl">
          <div className="flex flex-col rounded-3xl bg-[#fbf6ee] p-1.5 text-[#221410] shadow-2xl md:flex-row md:rounded-full">
            <div className="flex flex-1 items-center gap-3 px-5 py-3">
              <Search size={18} className="shrink-0" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchResults.length && setIsSearchOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                  if (e.key === "Escape") setIsSearchOpen(false);
                }}
                aria-label="What service do you need?"
                placeholder="What service do you need?"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#221410]/50"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCityOpen((open) => !open);
                setIsSearchOpen(false);
              }}
              className="flex items-center justify-center gap-2 border-[#221410]/10 px-5 py-3 text-sm font-medium md:border-l"
            >
              <MapPin size={18} />
              <span className="whitespace-nowrap">{cityName}</span>
              <ChevronDown size={14} className={isCityOpen ? "rotate-180" : ""} />
            </button>

            <button onClick={handleSearch} className="rounded-full bg-[#221410] px-8 py-3 text-sm font-semibold text-[#fbf6ee] hover:bg-black">
              Search
            </button>
          </div>

          {isSearchOpen && (
            <div className={`${DROPDOWN} md:right-[220px]`}>
              {searchLoading && <p className="px-4 py-3 text-sm">Searching…</p>}
              {!searchLoading && !searchResults.length && <p className="px-4 py-3 text-sm">No matching services found.</p>}
              {!searchLoading &&
                searchResults.map((service, i) => (
                  <button key={service?._id || i} type="button" onClick={() => goToService(service)} className={ITEM}>
                    {getResultLabel(service)}
                  </button>
                ))}
            </div>
          )}

          {isCityOpen && (
            <div className={`${DROPDOWN} md:left-auto md:right-2 md:w-56`}>
              {cityListLoading ? (
                <p className="px-4 py-3 text-sm">Loading cities…</p>
              ) : (
                dropdownCities.map((city) => (
                  <button
                    key={city._id || city.cityName}
                    type="button"
                    onClick={() => {
                      updateCity(city);
                      setIsCityOpen(false);
                    }}
                    className={`${ITEM} ${cityName === city.cityName ? "font-semibold" : ""}`}
                  >
                    {city.cityName}
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
          {popularSearches.map((item, i) => {
            const label = typeof item === "string" ? item : item?.title;
            return (
              <button key={i} onClick={() => setSearchQuery(label)} className="rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-xs backdrop-blur-sm hover:bg-white hover:text-[#221410] sm:text-sm">
                {label}
              </button>
            );
          })}
        </div>
      </HeroSlider>

      <section className="grid grid-cols-2 gap-6 bg-[#fbf6ee] px-4 py-10 text-center text-[#221410] lg:grid-cols-4 lg:px-10">
        {trustStats.map(({ icon: Icon, value, label }, i) => (
          <div key={i} className="flex flex-col items-center">
            {Icon && <Icon size={26} className="mb-3 text-[#9a7638]" />}
            <h3 className="text-2xl font-bold">{value}</h3>
            <p className="mt-1 text-sm sm:text-base">{label}</p>
          </div>
        ))}
      </section>
    </>
  );
};

export default Hero;