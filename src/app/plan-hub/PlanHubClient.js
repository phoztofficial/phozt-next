"use client";
import { resolveImageUrl } from "../../helper/imageUrl";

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
  ChevronDown,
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
   FAQ DATA
========================================================= */

const FAQ_ITEMS = [
  { question: "What is Phozt Plan Hub?", answer: "Phozt Plan Hub is an event planning service designed to help customers discover and coordinate professionals required for their events. Depending on the requirement, customers can seek complete event planning assistance or hire individual professionals." },
  { question: "What services can I find through Phozt Plan Hub?", answer: "You can find or get assistance with services such as event planning, photography, videography, decoration, makeup, DJ and entertainment, catering assistance and vendor coordination." },
  { question: "Can Phozt manage my complete event?", answer: "Yes. If you do not want to coordinate every vendor yourself, you can share your event requirements with Phozt and request complete event planning assistance." },
  { question: "Can I hire only a photographer through Phozt?", answer: "Yes. If you only need photography, you can use the photography service separately without planning the complete event through Phozt." },
  { question: "Can I hire only a decorator?", answer: "Yes. Phozt can help you find a suitable decorator based on your event type, location, decoration requirements and preferred style." },
  { question: "Can I book a makeup artist through Phozt?", answer: "Yes. You can request makeup services for weddings, parties, family functions, fashion events and other celebrations." },
  { question: "Does Phozt provide event management in Bangalore?", answer: "Yes. Phozt Plan Hub is designed to help customers plan and coordinate events in Bangalore and surrounding areas, subject to professional availability." },
  { question: "What types of events does Phozt help plan?", answer: "Phozt can assist with weddings, birthdays, engagements, receptions, baby showers, naming ceremonies, housewarmings, corporate events and various traditional and family celebrations." },
  { question: "Can I get photography and videography together?", answer: "Yes. Photography requirements can include candid photography, traditional photography, drone coverage and cinematic video, depending on the professional and package selected." },
  { question: "Can I choose a specific photography style?", answer: "Yes. You can mention your preferred style, such as candid photography, traditional photography, cinematic video or a combination of styles when sharing your requirements." },
  { question: "Can I choose a specific decoration theme?", answer: "Yes. You can communicate your preferred decoration style, colours, theme, venue requirements and budget to help identify suitable decoration professionals." },
  { question: "How do I book an event professional through Phozt?", answer: "Start by sharing your event type, date, location and required services. Phozt can then help you identify suitable professionals. You can discuss the requirements, compare options and proceed with the professional that fits your event." },
  { question: "How early should I start planning my event?", answer: "It is generally better to start early, particularly for weddings, large celebrations and popular weekend dates. Early planning gives you more time to compare professionals and check availability." },
  { question: "Can I use Phozt if I have already booked my venue?", answer: "Yes. You can use Phozt for individual services even if your venue is already finalized. For example, you may only need a photographer, decorator or makeup artist." },
  { question: "Can Phozt help with small home events?", answer: "Yes. Events do not need to be large to require professional support. Home birthdays, naming ceremonies, Annaprashan ceremonies, baby showers and family celebrations can also require photography, decoration or makeup services." },
  { question: "Does Phozt help with corporate events?", answer: "Yes. Corporate customers can share their event requirements and request assistance with suitable event professionals and services." },
  { question: "Can I request multiple services for the same event?", answer: "Yes. You can request several services together, such as photography, decoration, makeup, entertainment and other event requirements." },
  { question: "Does Phozt provide event planning checklists?", answer: "The Plan Hub concept includes event checklists and planning tools to help organize important event requirements. The exact tools available can depend on the event and platform features." },
  { question: "How does Phozt help me save time while planning an event?", answer: "Instead of searching separately for every event professional, you can share your requirements through one planning journey. Phozt is designed to help you discover relevant professionals and organize your event requirements more efficiently." },
  { question: "Which cities does Phozt support?", answer: "Phozt Plan Hub is designed to support event planning across multiple cities. Bangalore is one of the featured cities, with additional locations available through the city discovery section." },
  { question: "Can I request a quotation for my event?", answer: "Yes. Share your event date, location, event type and required services to request suitable options and pricing based on your requirements." },
  { question: "Can I get help if I am not sure which vendors I need?", answer: "Yes. If you are unsure which services are required, share your event type, guest count, location and basic requirements. The planning process can then be used to identify the professionals and services relevant to your event." },
  { question: "Can I hire professionals for traditional Indian ceremonies?", answer: "Yes. Phozt's event categories can support traditional and family celebrations such as Annaprashan, naming ceremonies, Upanayanam, Seemantham, housewarming ceremonies and other functions." },
  { question: "Is Phozt only for weddings?", answer: "No. Phozt Plan Hub is designed for many types of events, including birthdays, engagements, corporate events, baby showers, traditional ceremonies, anniversaries and family celebrations." },
  { question: "How do I start planning my event with Phozt?", answer: "Simply share your event type, date, location and requirements. From there, you can request help finding the professionals and services needed for your celebration." },
];

/* =========================================================
   SEO CONTENT DATA
========================================================= */

const EVENT_MANAGEMENT_CATEGORIES = [
  {
    title: "Wedding Event Management",
    description:
      "Plan weddings with support for photography, decoration, makeup, entertainment and other event requirements. From intimate ceremonies to large wedding celebrations, Phozt can help you organize the professionals needed for your event.",
  },
  {
    title: "Birthday Event Planning",
    description:
      "Planning a child's birthday, milestone birthday or private birthday celebration? Get assistance with decoration, photography, entertainment and other event services based on your requirements.",
  },
  {
    title: "Engagement Event Planning",
    description:
      "Create a coordinated engagement celebration with photography, decoration, makeup and other event services.",
  },
  {
    title: "Baby Shower Event Planning",
    description:
      "Plan your baby shower with suitable decoration, photography, makeup and event support while keeping the planning process simple.",
  },
  {
    title: "Corporate Event Management",
    description:
      "For corporate events, conferences, launches, team celebrations and business gatherings, Phozt can help you identify and coordinate suitable event professionals.",
  },
];

const TRADITIONAL_CEREMONIES = [
  "Naming ceremonies",
  "Annaprashan",
  "Upanayanam",
  "Seemantham",
  "Housewarming",
  "Baptism",
  "Shashtipoorthi",
  "Anniversary celebrations",
  "Reception events",
  "Other family functions",
];

const PHOTOGRAPHY_LIST = [
  "Candid photography",
  "Traditional photography",
  "Drone coverage",
  "Cinematic video",
  "Professional photo editing",
  "Online gallery delivery",
  "Flexible photography packages",
];

const DECORATION_LIST = [
  "Theme decoration",
  "Balloon decoration",
  "Flower decoration",
  "Entrance decoration",
  "Car decoration",
  "LED and lighting decoration",
  "Luxury decoration",
];

const MAKEUP_LIST = [
  "Bridal makeup",
  "Party makeup",
  "Fashion makeup",
  "Airbrush makeup",
  "Waterproof makeup",
  "Saree draping",
  "Hair accessories",
];

const EVENT_PROFESSIONAL_TYPES = [
  "Event planners",
  "Photographers",
  "Videographers",
  "Decorators",
  "Makeup artists",
  "DJs",
  "Entertainment professionals",
  "Other event service providers",
];

const BANGALORE_AREAS =
  "Whitefield, Marathahalli, Indiranagar, Koramangala, HSR Layout, Sarjapur Road, Electronic City, Jayanagar, JP Nagar, Banashankari, Hebbal, Yelahanka, Rajajinagar, Malleshwaram, Mahadevapura and surrounding areas.";

const WHY_PLAN_HUB = [
  {
    title: "One Planning Journey",
    description: "Share your event requirements once and identify the services you need.",
  },
  {
    title: "Multiple Event Services",
    description: "Find support for photography, decoration, makeup and other event requirements.",
  },
  {
    title: "Local Professionals",
    description: "Discover professionals based on your city and event requirements.",
  },
  {
    title: "Flexible Planning",
    description: "Choose complete event assistance or hire individual professionals.",
  },
  {
    title: "Easier Vendor Coordination",
    description: "Keep your event requirements organized instead of managing every vendor independently.",
  },
];

const EVENTS_YOU_CAN_PLAN = [
  "Weddings",
  "Engagements",
  "Receptions",
  "Birthday parties",
  "Baby showers",
  "Naming ceremonies",
  "Annaprashan ceremonies",
  "Upanayanam ceremonies",
  "Housewarming ceremonies",
  "Anniversaries",
  "Corporate events",
  "Baptism ceremonies",
  "Seemantham",
  "Shashtipoorthi",
  "Haldi ceremonies",
  "Mehendi events",
  "Welcome baby celebrations",
  "Romantic proposals",
  "Family functions",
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
    <nav
      aria-label="Breadcrumb"
      className="sticky top-[72px] z-40 bg-white border-b border-slate-100"
    >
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
          <img src={resolveImageUrl(logo)} alt={name} className="w-full h-full object-cover" loading="lazy" />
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
   FAQ ACCORDION ITEM
========================================================= */

function FaqAccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div
      className={`bg-white rounded-xl border transition-all duration-300 ${
        isOpen ? "border-indigo-200 shadow-md" : "border-slate-100 shadow-sm"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5 text-left"
      >
        <span
          className={`text-xs sm:text-base font-semibold leading-relaxed ${
            isOpen ? "text-slate-900" : "text-slate-800"
          }`}
        >
          {question}
        </span>

        <span
          className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-transform duration-300 ${
            isOpen ? "bg-indigo-600 rotate-180" : "bg-slate-100"
          }`}
        >
          <ChevronDown
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
              isOpen ? "text-white" : "text-slate-500"
            }`}
          />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 sm:px-5 pb-5">
            <div className="h-px bg-slate-100 mb-4" />
            <p className="text-xs sm:text-sm leading-6 text-slate-600">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN CLIENT COMPONENT
========================================================= */

export default function PlanHubClient() {
  const [cities, setCities] = useState([]);
  const [cityStatus, setCityStatus] = useState("loading");
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [prefillService, setPrefillService] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  useEffect(() => {
    let mounted = true;

    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();
        const body = res?.data ?? res;
        if (body?.success === false) {
          throw new Error("Active cities request was unsuccessful");
        }

        const list = Array.isArray(body?.data)
          ? body.data
          : Array.isArray(body)
          ? body
          : [];

        const formattedCities = list.filter((city) => city?._id && city.cityName).map((city) => ({
          id: city._id,
          name: city.cityName,
          logo: city.cityImage || null,
          proCount: city.proCount || null,
          totalLocalAreas: city.totalLocalAreas || 0,
        }));

        if (mounted) {
          setCities(formattedCities);
          setCityStatus("loaded");
        }
      } catch (err) {
        console.error("Failed to load active cities:", err?.message);
        if (mounted) {
          setCityStatus("unavailable");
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
        {visibleCities.length === 0 && (
          <p role="status" className="px-4 py-8 text-center text-sm text-slate-500">
            {cityStatus === "loading" && "Loading cities…"}
            {cityStatus === "unavailable" && "We couldn’t load cities right now. Please check back soon."}
            {cityStatus === "loaded" && "No cities are available right now."}
          </p>
        )}

        {/* FAQS */}
        <section className="py-12 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-14">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-500">
                Everything you need to know about planning with Phozt.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, index) => (
                <FaqAccordionItem
                  key={faq.question}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openFaqIndex === index}
                  onToggle={() =>
                    setOpenFaqIndex(openFaqIndex === index ? null : index)
                  }
                />
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            SEO INTRO
        ================================================= */}

        <section className="py-10 sm:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <p className="text-lg sm:text-xl md:text-3xl font-semibold text-black">
              Plan Your Event. Handle the Details.
            </p>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-black leading-6 sm:leading-7">
              Planning an event involves more than choosing a venue and sending
              invitations. You may need photographers, decorators, makeup
              artists, entertainment, catering and many other professionals to
              make the day run smoothly.
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Phozt Plan Hub helps you discover and coordinate the
              professionals you need for your event, all in one place.
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Whether you are planning a wedding, birthday party, engagement,
              baby shower, corporate event, housewarming or a traditional
              family ceremony, you can share your requirements with Phozt and
              get help finding suitable event professionals.
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Plan your event with Phozt and spend less time managing vendors
              and more time enjoying your celebration.
            </p>
          </div>
        </section>

        {/* =================================================
            EVENT MANAGEMENT SERVICES
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
              Event Management Services
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Planning an event in Bangalore can involve coordinating several
              different vendors. Phozt Plan Hub brings key event services
              together so you can manage your requirements through one
              planning journey.
            </p>

            <div className="mt-8 sm:mt-10 space-y-4 sm:space-y-5">
              {EVENT_MANAGEMENT_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 sm:p-6"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 sm:mt-8 bg-white rounded-xl border border-slate-100 shadow-sm p-4 sm:p-6">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Traditional & Family Ceremonies
              </h3>

              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
                Phozt can also help with ceremonies such as:
              </p>

              <div className="mt-3 sm:mt-4 flex flex-wrap gap-2 sm:gap-2.5">
                {TRADITIONAL_CEREMONIES.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] sm:text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            PHOTOGRAPHY / DECORATION / MAKEUP DETAIL
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-10 sm:space-y-12 md:space-y-14">
            {/* Photography */}
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                Photography — We Help You Hire
              </h2>

              <p className="mt-1 text-xs sm:text-sm font-semibold text-sky-600">
                Find the Right Photographer for Your Event
              </p>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-5 sm:leading-7">
                If you need photography only, you can use Phozt to find a
                suitable photographer for your event. Different events need
                different photography styles. A wedding may require candid
                photography, traditional photography and cinematic video,
                while a birthday or family ceremony may need a smaller
                photography team.
              </p>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-5 sm:leading-7">
                Photography services can include:
              </p>

              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 list-disc list-inside">
                {PHOTOGRAPHY_LIST.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-500 leading-5 sm:leading-6">
                When selecting a photographer, consider the event type,
                photography style, coverage duration, deliverables, location
                and budget.
              </p>
            </div>

            {/* Decoration */}
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                Decoration — We Help You Hire
              </h2>

              <p className="mt-1 text-xs sm:text-sm font-semibold text-rose-600">
                Find the Right Decorator for Your Event
              </p>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-5 sm:leading-7">
                Event decoration creates the visual setting for your
                celebration. Whether you want a simple family setup or a more
                elaborate themed design, choosing the right decorator is
                important.
              </p>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-5 sm:leading-7">
                Depending on your event, decoration services may include:
              </p>

              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 list-disc list-inside">
                {DECORATION_LIST.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-500 leading-5 sm:leading-6">
                You can share your event type, preferred theme, venue and
                budget so the decoration requirement can be better understood
                before selecting a professional.
              </p>
            </div>

            {/* Makeup */}
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
                Makeup Artist — We Help You Hire
              </h2>

              <p className="mt-1 text-xs sm:text-sm font-semibold text-violet-600">
                Find the Right Makeup Artist for Your Event
              </p>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-600 leading-5 sm:leading-7">
                The right makeup artist can help you feel comfortable and
                confident during an important celebration. Phozt helps you
                find makeup professionals for different event requirements,
                including:
              </p>

              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 list-disc list-inside">
                {MAKEUP_LIST.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-slate-700">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-500 leading-5 sm:leading-6">
                When choosing a makeup artist, consider their portfolio,
                experience, makeup style, products used, availability and the
                number of people who require makeup.
              </p>
            </div>
          </div>
        </section>

        {/* =================================================
            EVENT PROFESSIONALS NEAR YOU
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
              Find Event Professionals Near You
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Phozt helps connect customers with event professionals across
              Bangalore and other cities. Depending on your event
              requirements, you can look for:
            </p>

            <div className="mt-4 sm:mt-5 flex flex-wrap gap-2 sm:gap-2.5">
              {EVENT_PROFESSIONAL_TYPES.map((type) => (
                <span
                  key={type}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-[11px] sm:text-xs font-semibold"
                >
                  {type}
                </span>
              ))}
            </div>

            <p className="mt-5 sm:mt-6 text-xs sm:text-sm text-slate-500 leading-5 sm:leading-6">
              Popular Bangalore areas include {BANGALORE_AREAS}
            </p>
          </div>
        </section>

        {/* =================================================
            WHY USE PHOZT PLAN HUB
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Why Use Phozt Plan Hub?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500 text-center max-w-2xl mx-auto">
              Planning everything independently can mean searching Google,
              calling different vendors, comparing portfolios, checking
              availability and coordinating each service separately. Phozt
              Plan Hub is designed to make this process more organized.
            </p>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {WHY_PLAN_HUB.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 rounded-xl border border-slate-100 shadow-sm p-4 sm:p-5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            EVENTS YOU CAN PLAN WITH PHOZT
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Events You Can Plan With Phozt
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500 text-center max-w-2xl mx-auto">
              Phozt Plan Hub can be used for a wide range of celebrations and
              events, including:
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
              {EVENTS_YOU_CAN_PLAN.map((event) => (
                <span
                  key={event}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold"
                >
                  {event}
                </span>
              ))}
            </div>

            <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500 text-center max-w-2xl mx-auto">
              If your event type is not listed, you can still share your
              requirements with the Phozt team.
            </p>
          </div>
        </section>
      </main>

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={closeLeadForm}
        prefillService={prefillService}
      />
    </>
  );
}
