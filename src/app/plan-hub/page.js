// [FRONTEND] phozt-next/src/app/plan-hub/page.js

"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

import {
  CalendarCheck,
  Camera,
  Flower2,
  Wand2,
  Headphones,
  Mic,
  Calendar,
  Check,
  ArrowRight,
  Sparkles,
  ChevronRight,
  Home as HomeIcon,
  ClipboardList,
  Users,
  ListChecks,
  PartyPopper,
} from "lucide-react";

import { apiGetPublicActiveCities } from "@/helper/api";

import LeadFormModal from "@/components/LeadFormModal";

/* =========================================================
   STATIC SERVICE DATA
========================================================= */

const SERVICE_CARDS = [
  {
    icon: CalendarCheck,
    title: "Complete Event Management",
    subtitle: "Everything you need. One trusted partner.",
    description:
      "From the first idea to the final celebration, Phozt helps simplify your event planning journey.",
    items: [
      "Venue Discovery & Coordination",
      "Decoration & Theme Planning",
      "Photography & Videography",
      "DJ & Entertainment",
      "Catering Assistance",
      "Event Checklists & Planning Tools",
      "Vendor Management",
    ],
    theme: {
      iconWrap: "bg-indigo-100 text-indigo-600",
      check: "text-indigo-600",
      topBar: "bg-indigo-600",
      banner: "bg-gradient-to-r from-indigo-600 to-indigo-500",
      button: "bg-white text-indigo-700 hover:bg-indigo-50",
    },
  },

  {
    icon: Camera,
    title: "Photography — We Help You Hire",
    subtitle: "Find the right photographer for your event.",
    description: "Perfect for when you need great photography only.",
    items: [
      "Candid Photography",
      "Traditional Photography",
      "Drone Coverage",
      "Cinematic Video",
      "Professional Editing",
      "Online Gallery Delivery",
      "Flexible Packages",
    ],
    theme: {
      iconWrap: "bg-sky-100 text-sky-600",
      check: "text-sky-600",
      topBar: "bg-sky-500",
      banner: "bg-gradient-to-r from-sky-600 to-sky-500",
      button: "bg-white text-sky-700 hover:bg-sky-50",
    },
  },

  {
    icon: Flower2,
    title: "Decoration — We Help You Hire",
    subtitle: "Find the right decorator for your event.",
    description:
      "From the first idea to the final celebration, Phozt helps simplify your event planning journey.",
    items: [
      "Theme Decoration",
      "Balloon Decoration",
      "Flower Decoration",
      "Entrance Decoration",
      "Car Decoration",
      "LED / Light Decoration",
      "Luxury Decoration",
    ],
    theme: {
      iconWrap: "bg-rose-100 text-rose-600",
      check: "text-rose-600",
      topBar: "bg-rose-500",
      banner: "bg-gradient-to-r from-rose-600 to-rose-500",
      button: "bg-white text-rose-700 hover:bg-rose-50",
    },
  },

  {
    icon: Wand2,
    title: "Makeup Artist — We Help You Hire",
    subtitle: "Find the right make-up artist for your event.",
    description: "Perfect for when you need a great makeup artist only.",
    items: [
      "Bridal Makeup",
      "Party Makeup",
      "Fashion Makeup",
      "Airbrush Makeup",
      "Waterproof Makeup",
      "Saree Draping",
      "Hair Accessories",
    ],
    theme: {
      iconWrap: "bg-violet-100 text-violet-600",
      check: "text-violet-600",
      topBar: "bg-violet-500",
      banner: "bg-gradient-to-r from-violet-600 to-violet-500",
      button: "bg-white text-violet-700 hover:bg-violet-50",
    },
  },
];

/* =========================================================
   HOW IT WORKS
========================================================= */

const HOW_IT_WORKS_STEPS = [
  {
    icon: ClipboardList,
    title: "Tell Us About Your Event",
    description: "Share your event type, date, location and requirements.",
    accent: "bg-indigo-600",
  },

  {
    icon: Users,
    title: "We Match You With Vendors",
    description:
      "We shortlist trusted, verified professionals who fit your budget and style.",
    accent: "bg-sky-500",
  },

  {
    icon: ListChecks,
    title: "Compare & Choose",
    description:
      "Review profiles, portfolios and pricing side by side before you decide.",
    accent: "bg-rose-500",
  },

  {
    icon: PartyPopper,
    title: "Book & Celebrate",
    description:
      "Confirm your bookings and let Phozt coordinate the details on the day.",
    accent: "bg-violet-500",
  },
];

/* =========================================================
   ORBIT ICONS
========================================================= */

const ORBIT_ICONS = [
  {
    icon: Camera,
    position: "top-0 left-2 sm:left-6 md:left-8",
    color: "bg-sky-500",
  },

  {
    icon: Flower2,
    position: "top-0 right-2 sm:right-6 md:right-8",
    color: "bg-rose-500",
  },

  {
    icon: Headphones,
    position: "bottom-0 left-2 sm:left-6 md:left-8",
    color: "bg-amber-500",
  },

  {
    icon: Mic,
    position: "bottom-0 right-2 sm:right-6 md:right-8",
    color: "bg-violet-500",
  },
];

/* =========================================================
   BREADCRUMBS
========================================================= */

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Plan Hub", href: "/plan-hub" },
];

/* =========================================================
   BREADCRUMBS COMPONENT
========================================================= */

function Breadcrumbs({ items }) {
  return (
<nav aria-label="Breadcrumb" className="sticky top-0 z-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-3 sm:px-6 max-w-6xl py-2 sm:py-3">
        <ol className="flex items-center flex-wrap gap-1 text-[11px] sm:text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={item.href} className="flex items-center gap-1 sm:gap-1.5">
                {index === 0 && (
                  <HomeIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 flex-shrink-0" />
                )}

                {isLast ? (
                  <span className="font-semibold text-slate-800" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="text-slate-500 hover:text-indigo-600 transition">
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-300 flex-shrink-0" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

/* =========================================================
   SERVICE CARD
========================================================= */

function ServiceCard({ icon: Icon, title, subtitle, description, items, theme, onContact }) {
  return (
    <div className="relative bg-white rounded-xl sm:rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
      {/* Top accent */}
      <div className={`h-1 sm:h-1.5 w-full ${theme.topBar}`} />

      <div className="p-3 sm:p-5 md:p-7 flex flex-col flex-1">
        {/* Icon */}
        <div
          className={`w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center ${theme.iconWrap}`}
        >
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7" />
        </div>

        {/* Title */}
        <h3 className="mt-2 sm:mt-3 md:mt-5 text-sm sm:text-base md:text-xl font-bold text-slate-900 leading-snug">
          {title}
        </h3>

        {/* Subtitle */}
        <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-sm md:text-base text-slate-700 font-semibold leading-4 sm:leading-5 md:leading-6">
          {subtitle}
        </p>

        {/* Description */}
        <p className="mt-1 text-[10px] sm:text-xs md:text-sm text-slate-500 leading-4 sm:leading-5">
          {description}
        </p>

        {/* Items */}
        <ul className="mt-3 sm:mt-4 md:mt-6 space-y-1.5 sm:space-y-2 md:space-y-3 flex-1">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-1.5 sm:gap-2 md:gap-3">
              <Check
                className={`w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 flex-shrink-0 mt-0.5 ${theme.check}`}
              />

              <span className="text-[10px] sm:text-xs md:text-sm text-slate-700 leading-4 sm:leading-5">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA Banner */}
        <div
          className={`mt-4 sm:mt-5 md:mt-8 rounded-lg sm:rounded-xl p-2.5 sm:p-3.5 md:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3 text-white ${theme.banner}`}
        >
          <p className="text-[10px] sm:text-xs md:text-sm leading-tight">
            Get{" "}
            <span className="text-base sm:text-lg md:text-xl font-extrabold">10%</span>{" "}
            Benefits
            <br />
            on your bookings
          </p>

          <button
            type="button"
            onClick={() => onContact(title)}
            className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 md:px-4 py-1.5 sm:py-2 md:py-2.5 rounded-md sm:rounded-lg font-semibold text-[10px] sm:text-xs md:text-sm whitespace-nowrap transition w-full sm:w-auto justify-center ${theme.button}`}
          >
            Contact Us
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   ORBIT ICON
========================================================= */

function OrbitIcon({ icon: Icon, position, color }) {
  return (
    <div
      className={`absolute w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full ${color} shadow-lg shadow-black/10 flex items-center justify-center ${position}`}
    >
      <Icon className="w-3.5 h-3.5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
    </div>
  );
}

/* =========================================================
   CITY CARD
========================================================= */

function CityCard({ name, logo, proCount }) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "?";

  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full border border-slate-200 shadow-sm overflow-hidden bg-slate-50 flex items-center justify-center">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logo} alt={name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <span className="text-lg sm:text-xl md:text-2xl font-bold text-slate-300">
            {initial}
          </span>
        )}
      </div>

      <p className="mt-2 sm:mt-2.5 md:mt-3 text-xs sm:text-sm md:text-base font-bold text-slate-900">
        {name}
      </p>

      {proCount ? (
        <p className="text-[10px] sm:text-xs md:text-sm text-slate-500">
          {Number(proCount).toLocaleString("en-IN")} Pros
        </p>
      ) : null}
    </div>
  );
}

/* =========================================================
   MAIN PAGE
========================================================= */

export default function PlanHubPage() {
  const [cities, setCities] = useState([]);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [prefillService, setPrefillService] = useState("");

  useEffect(() => {
    let mounted = true;

    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();
        const body = res?.data ?? res;

        const list = Array.isArray(body?.data)
          ? body.data
          : Array.isArray(body)
          ? body
          : [];

        const formattedCities = list.map((city) => ({
          id: city._id,
          name: city.cityName,
          logo: city.cityImage || null,
          proCount: city.proCount || null,
          totalLocalAreas: city.totalLocalAreas || 0,
        }));

        if (mounted) {
          setCities(formattedCities);
        }
      } catch (err) {
        console.error("Failed to load active cities:", err);
        if (mounted) {
          setCities([]);
        }
      }
    };

    loadCities();

    return () => {
      mounted = false;
    };
  }, []);

  const openLeadForm = (service = "Complete Event Management") => {
    setPrefillService(service);
    setIsLeadFormOpen(true);
  };

  const closeLeadForm = () => {
    setIsLeadFormOpen(false);
    setPrefillService("");
  };

  const visibleCities = cities.slice(0, 10);

  return (
    <>
      <main className="bg-white">
        <Breadcrumbs items={BREADCRUMBS} />

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-fuchsia-600">
          <div className="absolute -top-16 -left-16 w-56 h-56 sm:-top-24 sm:-left-24 sm:w-96 sm:h-96 bg-sky-400/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-16 -right-10 w-56 h-56 sm:-bottom-24 sm:-right-16 sm:w-96 sm:h-96 bg-amber-400/20 rounded-full blur-3xl" />

          <div className="relative container mx-auto px-4 sm:px-6 max-w-4xl text-center py-10 sm:py-16 md:py-24">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 text-white text-[10px] sm:text-sm font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20">
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
              PLAN HUB
            </span>

            <h1 className="mt-4 sm:mt-6 text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Plan Your Event
              <br />
              Handle the Details
            </h1>

            <p className="mt-3 sm:mt-5 md:mt-6 text-xs sm:text-base md:text-lg text-indigo-100 max-w-2xl mx-auto leading-5 sm:leading-6">
              Whether you&apos;re planning a wedding, birthday, engagement, corporate
              event, or celebration, Plan Hub helps you discover trusted professionals
              and organize every detail — all in one place.
            </p>

            <div className="mt-5 sm:mt-8 md:mt-9 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4">
              <button
                type="button"
                onClick={() => openLeadForm("Complete Event Management")}
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white px-5 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-base text-indigo-700 font-semibold hover:bg-indigo-50 transition shadow-lg shadow-black/10"
              >
                Plan My Event
              </button>

           <a   
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/40 px-5 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-base text-white font-semibold hover:bg-white/10 transition"
              >
                Explore Services
              </a>
            </div>
          </div>
        </section>

        {/* SERVICE CARDS */}
        <section id="services" className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-3 sm:px-6 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-14">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                One Hub. Every Service You Need.
              </h2>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-500">
                Pick a single service or let us coordinate them all.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5 md:gap-8">
              {SERVICE_CARDS.map((card) => (
                <ServiceCard key={card.title} {...card} onContact={openLeadForm} />
              ))}
            </div>
          </div>
        </section>

        {/* DON'T WANT TO MANAGE EVERYTHING */}
        <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-indigo-50 via-white to-rose-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Orbit */}
            <div className="relative w-full max-w-[260px] sm:max-w-sm mx-auto aspect-square">
              <div className="absolute inset-6 sm:inset-8 rounded-full border-2 border-dashed border-indigo-200" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl sm:rounded-2xl bg-white shadow-xl shadow-indigo-900/10 flex flex-col items-center justify-center gap-1.5 border border-indigo-100">
                  <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-500" />

                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-500 flex items-center justify-center">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                </div>
              </div>

              {ORBIT_ICONS.map((orbit) => (
                <OrbitIcon key={orbit.position} {...orbit} />
              ))}
            </div>

            {/* Copy */}
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
                Don&apos;t Want to Manage
                <br />
                Everything Yourself?
              </h2>

              <p className="mt-3 sm:mt-4 text-base sm:text-lg font-semibold text-indigo-600">
                Let Phozt Help You Plan Your Complete Event
              </p>

              <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
                Share your requirements and we&apos;ll help you find and coordinate
                the best professionals for your event.
              </p>

              <button
                type="button"
                onClick={() => openLeadForm("Complete Event Management")}
                className="mt-6 sm:mt-8 inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-sm sm:text-base hover:opacity-90 transition shadow-lg shadow-indigo-900/10"
              >
                Plan My Event
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* HOW PLAN HUB WORKS */}
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-center text-slate-900">
              How Plan Hub Works
            </h2>

            <p className="mt-2 sm:mt-3 text-center text-xs sm:text-sm md:text-base text-slate-500">
              Simple steps to plan a perfect event.
            </p>

            <div className="mt-8 sm:mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10">
              {HOW_IT_WORKS_STEPS.map((step) => {
                const StepIcon = step.icon;

                return (
                  <div key={step.title} className="relative flex flex-col items-center text-center">
                    <div
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full ${step.accent} text-white flex items-center justify-center shadow-md`}
                    >
                      <StepIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>

                    <h3 className="mt-3 sm:mt-5 text-xs sm:text-base font-bold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-sm text-slate-500 leading-4 sm:leading-6">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FIND PROFESSIONALS IN YOUR CITY */}
        {visibleCities.length > 0 && (
          <section className="py-12 sm:py-16 md:py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
              <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-14">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                  Find Professionals in
                  <br />
                  Your City
                </h2>

                <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-500">
                  Simple steps to plan a perfect event.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-3 sm:gap-x-6 gap-y-7 sm:gap-y-10">
                {visibleCities.map((city) => (
                  <CityCard
                    key={city.id}
                    name={city.name}
                    logo={city.logo}
                    proCount={city.proCount}
                  />
                ))}
              </div>

              <div className="text-center mt-8 sm:mt-10 md:mt-14">
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-1.5 sm:gap-2 text-base sm:text-lg md:text-xl font-extrabold text-slate-900 hover:text-indigo-600 transition"
                >
                  More Cities
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={closeLeadForm}
        prefillService={prefillService}
      />
    </>
  );
}