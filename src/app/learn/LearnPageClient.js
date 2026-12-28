import { resolveImageUrl } from "../../helper/imageUrl";
// [FRONTEND] phozt-next/src/app/learn/LearnPageClient.js

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ChevronRight,
  ChevronDown,
  Home as HomeIcon,
  GraduationCap,
  Camera,
  Film,
  Wand2,
  CalendarCheck,
  Image as ImageIcon,
  Clapperboard,
  Flower2,
  Check,
  ArrowRight,
} from "lucide-react";

// =========================================================
// LEAD FORM
// =========================================================

import LeadFormModal from "@/components/LeadFormModal";

// =========================================================
// STATIC DATA
// =========================================================

const BREADCRUMBS = [
  { label: "Home", href: "/" },
  { label: "Learn", href: "/learn" },
];

const CATEGORY_PREVIEW = [
  {
    icon: Camera,
    label: "Photography",
    image: null,
    gradient: "from-sky-500 to-sky-600",
    offset: "",
  },
  {
    icon: Film,
    label: "Video Editing",
    image: null,
    gradient: "from-indigo-500 to-indigo-600",
    offset: "sm:mt-10",
  },
  {
    icon: Wand2,
    label: "Makeup",
    image: null,
    gradient: "from-violet-500 to-violet-600",
    offset: "",
  },
  {
    icon: CalendarCheck,
    label: "Event Management",
    image: null,
    gradient: "from-rose-500 to-rose-600",
    offset: "sm:mt-10",
  },
];

const WHY_LEARN = [
  {
    image: "/project.png",
    title: "Hands-on Projects",
    description: "Real shoots, real edits, real portfolio pieces.",
  },
  {
    image: "/mentor.png",
    title: "Industry Mentors",
    description: "Learn directly from working professionals.",
  },
  {
    image: "/certificate.png",
    title: "Certificate",
    description: "Receive a completion certificate for each course.",
  },
];

const THEMES = {
  sky: {
    iconWrap: "bg-sky-100 text-sky-600",
    check: "text-sky-600",
    topBar: "bg-sky-500",
    button: "bg-gradient-to-r from-sky-600 to-sky-500 hover:opacity-90",
  },

  indigo: {
    iconWrap: "bg-indigo-100 text-indigo-600",
    check: "text-indigo-600",
    topBar: "bg-indigo-600",
    button: "bg-gradient-to-r from-indigo-600 to-indigo-500 hover:opacity-90",
  },

  violet: {
    iconWrap: "bg-violet-100 text-violet-600",
    check: "text-violet-600",
    topBar: "bg-violet-500",
    button: "bg-gradient-to-r from-violet-600 to-violet-500 hover:opacity-90",
  },

  rose: {
    iconWrap: "bg-rose-100 text-rose-600",
    check: "text-rose-600",
    topBar: "bg-rose-500",
    button: "bg-gradient-to-r from-rose-600 to-rose-500 hover:opacity-90",
  },

  amber: {
    iconWrap: "bg-amber-100 text-amber-600",
    check: "text-amber-600",
    topBar: "bg-amber-500",
    button: "bg-gradient-to-r from-amber-600 to-amber-500 hover:opacity-90",
  },

  teal: {
    iconWrap: "bg-teal-100 text-teal-600",
    check: "text-teal-600",
    topBar: "bg-teal-500",
    button: "bg-gradient-to-r from-teal-600 to-teal-500 hover:opacity-90",
  },

  emerald: {
    iconWrap: "bg-emerald-100 text-emerald-600",
    check: "text-emerald-600",
    topBar: "bg-emerald-500",
    button: "bg-gradient-to-r from-emerald-600 to-emerald-500 hover:opacity-90",
  },
};

const COURSES = [
  {
    icon: Camera,
    title: "Photography Course",
    description:
      "Build strong photography skills from camera basics to professional event and wedding photography. Learn camera settings, composition, lighting, candid photography, portraits, and practical shooting techniques used in real events.",
    items: [
      "Camera & Lens Fundamentals",
      "Traditional Photography",
      "Portrait & Event Photography",
      "Lighting & Composition",
      "Wedding & Candid Photography",
      "Camera Settings & Techniques",
      "Practical Photography Sessions",
    ],
    theme: "sky",
    ctaLabel: "Explore Courses",
    href: "/courses/photography",
  },

  {
    icon: Film,
    title: "Video Editing Course",
    description:
      "Learn how to transform raw footage into professional, engaging videos using modern editing workflows. Students will learn cutting, sequencing, audio, colour grading, transitions, effects, and editing techniques for weddings, events, YouTube, and social media.",
    items: [
      "Camera & Video Fundamentals",
      "Framing & Composition",
      "Lighting for Video",
      "Wedding & Event Videography",
      "Cinematic Shooting Techniques",
      "Practical Video Projects",
      "Practical Video Editing Training",
    ],
    theme: "indigo",
    ctaLabel: "Explore Courses",
  },

  {
    icon: Wand2,
    title: "Makeup Course",
    description:
      "Learn professional makeup techniques for bridal, party, photoshoot, and special events. Students will understand skin preparation, product selection, HD and airbrush makeup, hairstyling, draping, and professional client-ready makeup workflows.",
    items: [
      "Makeup Fundamentals",
      "Bridal & Party Makeup",
      "HD & Airbrush Makeup",
      "Hairstyling & Draping",
      "Skin Preparation & Product Knowledge",
      "Editorial Makeup",
      "Hands-on Makeup Practice",
    ],
    theme: "violet",
    ctaLabel: "Explore Courses",
  },

  {
    icon: CalendarCheck,
    title: "Event Management Course",
    description:
      "Learn the complete process of planning and managing events from concept to execution. Students will gain practical knowledge of weddings, birthdays, corporate events, vendor coordination, budgeting, client handling, and event promotion.",
    items: [
      "Venue Discovery & Coordination",
      "Event Planning & Coordination",
      "Wedding & Corporate Events",
      "Budgeting & Event Execution",
      "Marketing & Lead Generation",
      "Client Handling & Communication",
      "Hands-on Event Training",
    ],
    theme: "rose",
    ctaLabel: "Explore Courses",
  },

  {
    icon: ImageIcon,
    title: "Photo Editing Course",
    description:
      "Learn professional photo editing techniques used by photographers and studios. From Photoshop and Lightroom basics to colour correction, skin retouching, wedding editing, and professional image finishing, students develop a complete editing workflow.",
    items: [
      "Adobe Photoshop Fundamentals",
      "Lightroom Photo Editing",
      "Color Correction & Grading",
      "Skin Retouching Techniques",
      "Wedding & Portrait Editing",
      "Professional Editing Workflow",
      "Practical Editing Sessions",
    ],
    theme: "amber",
    ctaLabel: "Explore Courses",
  },

  {
    icon: Clapperboard,
    title: "Videography Course",
    description:
      "Learn how to create professional videos for weddings, events, portraits, and social media. Students will understand camera settings, framing, composition, lighting, cinematic techniques, movement, and real-world video shooting practices.",
    items: [
      "Camera & Video Fundamentals",
      "Framing & Composition",
      "Lighting for Video",
      "Wedding & Event Videography",
      "Cinematic Shooting Techniques",
      "Practical Video Projects",
      "Practical Video Editing Training",
    ],
    theme: "teal",
    ctaLabel: "Explore Courses",
  },

  {
    icon: Flower2,
    title: "Decoration Course",
    description:
      "Learn how to design, plan, and execute attractive decorations for weddings, birthdays, engagements, baby showers, and other events. Students will gain practical skills in balloons, flowers, backdrops, stages, themes, budgeting, and venue setup.",
    items: [
      "Event Decoration Fundamentals",
      "Balloon & Floral Decoration",
      "Wedding & Corporate Events",
      "Budgeting & Event Execution",
      "Wedding & Birthday Themes",
      "Stage & Backdrop Design",
      "Practical Decoration Training",
    ],
    theme: "emerald",
    featured: true,
    ctaLabel: "Explore Courses",
  },
];

// =========================================================
// WHO CAN JOIN
// =========================================================

const WHO_CAN_JOIN = [
  "Beginners",
  "Students",
  "Aspiring photographers",
  "Aspiring videographers",
  "Freelancers",
  "Creative professionals",
  "People starting an event business",
  "Makeup artist aspirants",
  "Aspiring decorators",
  "Photography enthusiasts",
  "People looking to develop a new creative skill",
];

// =========================================================
// SKILLS YOU CAN BUILD
// =========================================================

const SKILL_CATEGORIES = [
  {
    title: "Technical Skills",
    description:
      "Camera settings, lighting, composition, editing, colour correction, retouching, video production and decoration techniques.",
  },
  {
    title: "Creative Skills",
    description:
      "Visual storytelling, portrait composition, cinematic shooting, makeup design, event themes and creative presentation.",
  },
  {
    title: "Professional Skills",
    description:
      "Client handling, event coordination, budgeting, marketing, lead generation and professional workflows.",
  },
];

// =========================================================
// WHICH COURSE SHOULD YOU CHOOSE
// =========================================================

const COURSE_GUIDANCE = [
  {
    goal: "Want to become a photographer?",
    answer: "Start with the Photography Course.",
  },
  {
    goal: "Want to edit wedding or social media videos?",
    answer: "Consider the Video Editing Course.",
  },
  {
    goal: "Want to become a professional makeup artist?",
    answer: "Choose the Makeup Course.",
  },
  {
    goal: "Want to manage weddings and events?",
    answer: "The Event Management Course is the relevant starting point.",
  },
  {
    goal: "Already interested in photography but want to improve editing?",
    answer: "Choose the Photo Editing Course.",
  },
  {
    goal: "Want to shoot professional videos?",
    answer: "Choose the Videography Course.",
  },
  {
    goal: "Want to build a career in event decoration?",
    answer: "Explore the Decoration Course.",
  },
];

// =========================================================
// CAREER PATHS
// =========================================================

const CAREER_PATHS = [
  "Photographer",
  "Wedding photographer",
  "Event photographer",
  "Videographer",
  "Video editor",
  "Photo editor",
  "Makeup artist",
  "Event planner",
  "Event coordinator",
  "Event decorator",
  "Freelance creative professional",
  "Creative business owner",
];

// =========================================================
// FAQS
// =========================================================

const FAQS = [
  {
    q: "What courses does Phozt offer?",
    a: "Phozt's Learn platform currently features Photography, Video Editing, Makeup, Event Management, Photo Editing, Videography and Decoration courses.",
  },
  {
    q: "Are Phozt courses suitable for beginners?",
    a: "The course content includes fundamentals in several areas, such as camera and lens fundamentals, makeup fundamentals, video fundamentals and event management fundamentals. This makes the courses suitable to consider if you are starting from the basics.",
  },
  {
    q: "Does Phozt provide photography training?",
    a: "Yes. The Photography Course covers camera and lens fundamentals, camera settings, composition, lighting, portraits, events, wedding photography, candid photography and practical photography sessions.",
  },
  {
    q: "Does Phozt offer a photography course in Bangalore?",
    a: "The course page positions Phozt as a training platform; the specific physical training location should be confirmed directly with Phozt.",
  },
  {
    q: "What will I learn in the Photography Course?",
    a: "The Photography Course covers camera and lens fundamentals, traditional photography, portrait and event photography, lighting and composition, wedding and candid photography, camera techniques and practical shooting sessions.",
  },
  {
    q: "Does Phozt offer a video editing course?",
    a: "Yes. The Video Editing Course covers cutting, sequencing, audio, colour grading, transitions, effects and editing workflows for weddings, events, YouTube and social media.",
  },
  {
    q: "Does the video editing course include practical projects?",
    a: "Yes. Practical video projects and practical video editing training are included in the listed course structure.",
  },
  {
    q: "Does Phozt offer makeup classes?",
    a: "Yes. The Makeup Course covers bridal, party, photoshoot and special-event makeup, along with skin preparation, product knowledge, HD and airbrush makeup, hairstyling and draping.",
  },
  {
    q: "Does the makeup course include hands-on practice?",
    a: "Yes. Hands-on makeup practice is specifically included in the listed Makeup Course modules.",
  },
  {
    q: "What is taught in the Event Management Course?",
    a: "The course covers event planning and coordination, venue discovery, weddings, corporate events, budgeting, event execution, marketing, lead generation and hands-on event training.",
  },
  {
    q: "Is event management training useful for wedding planning?",
    a: "The Event Management Course specifically includes wedding events, event coordination, budgeting, vendor-related work and event execution, making wedding planning one of the areas covered by the course.",
  },
  {
    q: "Does Phozt teach photo editing?",
    a: "Yes. The Photo Editing Course covers Photoshop, Lightroom, colour correction and grading, skin retouching, wedding and portrait editing and professional editing workflows.",
  },
  {
    q: "Is Lightroom included in the photo editing course?",
    a: "Yes. Lightroom photo editing is specifically listed as part of the Photo Editing Course.",
  },
  {
    q: "Does Phozt offer videography training?",
    a: "Yes. The Videography Course covers camera and video fundamentals, framing, composition, lighting, wedding and event videography, cinematic shooting and practical video projects.",
  },
  {
    q: "What will I learn in a videography course?",
    a: "The listed modules include camera and video fundamentals, framing and composition, lighting, wedding and event videography, cinematic shooting techniques and practical video projects.",
  },
  {
    q: "Does Phozt offer event decoration training?",
    a: "Yes. The Decoration Course teaches event decoration fundamentals, balloon and floral decoration, wedding and birthday themes, stage and backdrop design, budgeting and practical decoration training.",
  },
  {
    q: "Can I learn balloon and floral decoration?",
    a: "Yes. Balloon and floral decoration are specifically included in the Decoration Course.",
  },
  {
    q: "Do Phozt courses provide certificates?",
    a: "The Learn page states that students receive a completion certificate for each course.",
  },
  {
    q: "Are the courses taught by industry professionals?",
    a: "The Learn page highlights industry mentors and states that students can learn directly from working professionals.",
  },
  {
    q: "Do the courses include practical training?",
    a: "Yes. Practical sessions or projects are listed across several courses, including photography, video editing, makeup, event management, photo editing, videography and decoration.",
  },
  {
    q: "Which course is best for becoming a wedding photographer?",
    a: "The Photography Course is the most directly relevant option because it includes wedding photography, candid photography, portrait photography, event photography, lighting, composition and practical shooting.",
  },
  {
    q: "Which course should I choose if I want to become a video editor?",
    a: "The Video Editing Course is the most directly relevant option because it covers cutting, sequencing, audio, colour grading, transitions, effects and practical editing projects.",
  },
  {
    q: "Which course is best for becoming an event planner?",
    a: "The Event Management Course is designed around event planning and coordination, venue coordination, wedding and corporate events, budgeting, execution, marketing and lead generation.",
  },
  {
    q: "Can I learn multiple creative skills at Phozt?",
    a: "The Learn page presents multiple separate courses across photography, video, editing, makeup, event management and decoration. You can explore the individual courses and choose additional training based on your career goals.",
  },
];

// =========================================================
// BREADCRUMBS
// =========================================================

function Breadcrumbs({ items }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="sticky top-[72px] z-40 bg-white border-b border-slate-100"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-2.5 sm:py-3">
        <ol className="flex items-center flex-wrap gap-1 sm:gap-1.5 text-xs sm:text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={item.href}
                className="flex items-center gap-1 sm:gap-1.5"
              >
                {index === 0 && (
                  <HomeIcon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                )}

                {isLast ? (
                  <span
                    className="font-semibold text-slate-800"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="text-slate-500 hover:text-indigo-600 transition"
                  >
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

// =========================================================
// CATEGORY TILE
// =========================================================

function CategoryTile({ icon: Icon, label, image, gradient, offset }) {
  return (
    <div className={`flex flex-col items-center text-center ${offset}`}>
      {image ? (
        <div className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl sm:rounded-2xl overflow-hidden shadow-lg shadow-black/10 relative">
          <Image src={resolveImageUrl(image)} alt={label} fill className="object-cover" />
        </div>
      ) : (
        <div
          className={`w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-xl sm:rounded-2xl bg-gradient-to-br ${gradient} shadow-lg shadow-black/10 flex items-center justify-center`}
        >
          <Icon className="w-6 h-6 xs:w-7 xs:h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 text-white" />
        </div>
      )}

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm font-semibold text-slate-700">
        {label}
      </p>
    </div>
  );
}

// =========================================================
// WHY LEARN CARD
// =========================================================

function WhyLearnCard({ image, title, description }) {
  return (
    <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-8 text-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white flex items-center justify-center mx-auto relative overflow-hidden">
        <Image src={resolveImageUrl(image)} alt={title} fill className="object-contain p-2" />
      </div>

      <h3 className="mt-4 sm:mt-5 font-bold text-slate-900 text-base sm:text-lg">
        {title}
      </h3>

      <p className="mt-1.5 sm:mt-2 text-sm text-slate-500 leading-6">
        {description}
      </p>
    </div>
  );
}

// =========================================================
// COURSE CARD
// IMPORTANT:
// - If a course provides an `href`, "Explore Courses" navigates
//   to that dedicated page (used for Photography Course).
// - Otherwise, it scrolls to the #courses section (unchanged
//   behavior for every other course) and DOES NOT open the
//   lead form.
// =========================================================

function CourseCard({
  icon: Icon,
  title,
  description,
  items,
  theme,
  ctaLabel,
  featured,
  href,
}) {
  const t = THEMES[theme];

  const handleExploreCourse = () => {
    const coursesSection = document.getElementById("courses");

    if (coursesSection) {
      coursesSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      className={`w-full relative bg-slate-50 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col ${
        featured ? "lg:max-w-2xl lg:mx-auto" : ""
      }`}
    >
      <div className={`h-1 sm:h-1.5 w-full ${t.topBar}`} />

      <div className="p-4 sm:p-6 md:p-8 flex flex-col flex-1">
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center ${t.iconWrap}`}
        >
          <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>

        <h3 className="mt-3 sm:mt-5 text-base sm:text-xl font-bold text-slate-900">
          {title}
        </h3>

        <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
          {description}
        </p>

        <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5 flex-1">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 sm:gap-2.5">
              <Check
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 ${t.check}`}
              />

              <span className="text-xs sm:text-sm text-slate-700">
                {item}
              </span>
            </li>
          ))}
        </ul>

        {/* =================================================
            EXPLORE COURSES
            href present  -> Link to dedicated course page
            href absent   -> scroll to #courses (no lead form)
        ================================================= */}

        {href ? (
          <Link
            href={href}
            className={`mt-5 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-xl px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-base font-semibold text-white transition shadow-md w-full sm:w-auto ${t.button}`}
          >
            {ctaLabel || "Explore Courses"}

            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleExploreCourse}
            className={`mt-5 sm:mt-8 inline-flex items-center justify-center gap-2 rounded-lg sm:rounded-xl px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-base font-semibold text-white transition shadow-md w-full sm:w-auto ${t.button}`}
          >
            {ctaLabel || "Explore Courses"}

            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

// =========================================================
// FAQ ACCORDION ITEM (matches Plan Hub design)
// =========================================================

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

// =========================================================
// PAGE
// =========================================================

export default function LearnPageClient() {
  // =======================================================
  // LEAD FORM STATE
  // =======================================================

  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [prefillService, setPrefillService] = useState("");

  // =======================================================
  // FAQ STATE
  // =======================================================

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex((current) => (current === index ? null : index));
  };

  // =======================================================
  // OPEN LEAD FORM
  // =======================================================

  const openLeadForm = (service = "Learn with Phozt") => {
    setPrefillService(service);
    setIsLeadFormOpen(true);
  };

  // =======================================================
  // CLOSE LEAD FORM
  // =======================================================

  const closeLeadForm = () => {
    setIsLeadFormOpen(false);
    setPrefillService("");
  };

  return (
    <>
      <main className="bg-white">
        {/* =================================================
            BREADCRUMBS
        ================================================= */}

        <Breadcrumbs items={BREADCRUMBS} />

        {/* =================================================
            HERO
        ================================================= */}

        <section className="relative overflow-hidden bg-gradient-to-br from-indigo-700 via-purple-700 to-fuchsia-600">
          <div className="absolute -top-16 -left-16 w-56 h-56 sm:-top-24 sm:-left-24 sm:w-96 sm:h-96 bg-sky-400/30 rounded-full blur-3xl" />

          <div className="absolute -bottom-16 -right-10 w-56 h-56 sm:-bottom-24 sm:-right-16 sm:w-96 sm:h-96 bg-amber-400/20 rounded-full blur-3xl" />

          <div className="relative container mx-auto px-4 sm:px-6 max-w-4xl text-center py-12 sm:py-20 md:py-24">
            <span className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/20">
              <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              LEARN
            </span>

            <h1 className="mt-4 sm:mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
              Photography and Videography Courses
            </h1>

            <p className="mt-3 sm:mt-5 text-base sm:text-xl font-semibold text-indigo-100">
              Capture. Create. Master the Full Visual Story.
            </p>

            <div className="mt-6 sm:mt-8 md:mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              {/* =================================================
                  EXPLORE COURSES
                  DOES NOT OPEN LEAD FORM
              ================================================= */}

            <a  
                href="#courses"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-white px-6 sm:px-8 py-3 text-sm sm:text-base text-indigo-700 font-semibold hover:bg-indigo-50 transition shadow-lg shadow-black/10"
              >
                Explore Courses
              </a>

              {/* =================================================
                  BOOK A FREE TRIAL
                  OPENS LEAD FORM
              ================================================= */}

              <button
                type="button"
                onClick={() =>
                  openLeadForm("Photography / Videography Course")
                }
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/40 px-6 sm:px-8 py-3 text-sm sm:text-base text-white font-semibold hover:bg-white/10 transition"
              >
                Book a Free Trial
              </button>
            </div>
          </div>
        </section>

        {/* =================================================
            CATEGORY PREVIEW
            1 per row on mobile, 4 across from sm and up
        ================================================= */}

        <section className="py-10 sm:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-4 max-w-5xl">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 sm:gap-6 place-items-center">
              {CATEGORY_PREVIEW.map((tile) => (
                <CategoryTile key={tile.label} {...tile} />
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            WHY LEARN
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center sm:text-left">
              Why Learn with Phozt
            </h2>

            <div className="mt-6 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
              {WHY_LEARN.map((item) => (
                <WhyLearnCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            COURSES
            Single column per row on mobile / tablet,
            2 columns from lg (desktop) up
        ================================================= */}

        <section id="courses" className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10 md:mb-14">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                Choose Your Creative Path
              </h2>

              <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-500">
                Every course pairs real projects with mentorship from working professionals.
              </p>
            </div>

            {/* =================================================
                REGULAR COURSES
                grid-cols-1 keeps every card full-width and
                stacked single-per-row on mobile & tablet;
                lg:grid-cols-2 only kicks in on desktop widths
            ================================================= */}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {COURSES.filter((course) => !course.featured).map((course) => (
                <CourseCard key={course.title} {...course} />
              ))}
            </div>

            {/* =================================================
                FEATURED COURSE
            ================================================= */}

            {COURSES.filter((course) => course.featured).map((course) => (
              <div key={course.title} className="mt-4 sm:mt-6 md:mt-8">
                <CourseCard {...course} />
              </div>
            ))}
          </div>
        </section>

        {/* =================================================
            FAQ (Plan Hub accordion style)
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 md:mb-14">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                Frequently Asked Questions
              </h2>

              <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-500">
                Everything you need to know about learning with Phozt.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => (
                <FaqAccordionItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFaqIndex === index}
                  onToggle={() => toggleFaq(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            SEO INTRO
        ================================================= */}

        <section className="py-10 sm:py-16 bg-white">
          <div className="container mx-auto  px-4 sm:px-6 max-w-4xl">
<p className="text-lg sm:text-xl md:text-3xl font-semibold text-black">              Learn Professional Photography, Event & Creative Skills
            </p>

            <h2 className="mt-2 sm:mt-3 text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 ">
              Learn From Professionals. Build Real-World Skills.
            </h2>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-black leading-6 sm:leading-7">
              Turn your interest in photography, videography, editing, makeup,
              decoration or event management into practical professional skills
              with Phozt. Phozt offers career-focused training designed around
              the skills used in real photography studios, events, weddings,
              creative projects and client work.
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-6 sm:leading-7">
              Learn from working professionals, practise the skills you learn
              and build a stronger foundation for your creative career. Whether
              you are a beginner, student, aspiring freelancer or someone
              looking to build a professional service business, you can explore
              courses designed around practical creative skills.
            </p>
          </div>
        </section>

{/* =================================================
    INDUSTRY MENTORS + PRACTICAL LEARNING + CERTIFICATE
    Stacked one below another, not in a row
================================================= */}

<section className="py-10 sm:py-16 md:py-20 bg-slate-50">
  <div className="container mx-auto px-4 sm:px-6 max-w-4xl space-y-8 sm:space-y-10 md:space-y-12">
    <div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900">
        Learn From Industry Mentors
      </h3>

      <p className="mt-1 text-xs sm:text-sm font-semibold text-indigo-600">
        Learn From People Who Understand Real-World Work
      </p>

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        Learning creative skills becomes more valuable when classroom
        concepts are connected to practical work. Phozt&apos;s training
        approach includes learning from working professionals and
        focuses on skills that are relevant to photography, events,
        creative production and client projects.
      </p>

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        The aim is to help students understand not only what to learn,
        but also how those skills are used in real projects. The
        current course structure specifically highlights industry
        mentors as part of the learning experience.
      </p>
    </div>

    <div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900">
        Practical Learning, Not Just Theory
      </h3>

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        Creative careers require practice. That is why the courses
        include practical sessions and projects across several
        subjects. Depending on the course, practical learning can
        include:
      </p>

    <ul className="mt-3 sm:mt-4 space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc list-inside">
  <li>Camera practice</li>
  <li>Photography sessions</li>
  <li>Video projects</li>
  <li>Editing practice</li>
  <li>Makeup practice</li>
  <li>Event planning exercises</li>
  <li>Decoration practice</li>
  <li>Real-world creative workflows</li>
</ul>

      <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        The goal is to help students develop skills they can continue
        practising after completing their training.
      </p>
    </div>

    <div>
      <h3 className="text-base sm:text-lg font-bold text-slate-900">
        Course Completion Certificate
      </h3>

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        Students receive a completion certificate for each course,
        according to the current Learn page. A certificate can help
        document your course completion when building your personal
        portfolio, professional profile or training record.
      </p>

      <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
        However, students should also focus on building practical
        skills and a portfolio because creative careers are strongly
        influenced by the quality of work you can demonstrate.
      </p>
    </div>
  </div>
</section>
        {/* =================================================
            WHICH COURSE SHOULD YOU CHOOSE
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Which Course Should You Choose?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500 text-center">
              The best course depends on your career goal.
            </p>

            <div className="mt-8 sm:mt-10 space-y-4 sm:space-y-5">
              {COURSE_GUIDANCE.map((item) => (
                <div
                  key={item.goal}
                  className="bg-slate-50 rounded-xl border border-slate-100 shadow-sm p-4 sm:p-5"
                >
                  <p className="text-sm sm:text-base font-semibold text-slate-900">
                    {item.goal}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500 text-center">
              You can also develop multiple complementary skills over time —
              for example, a photographer can benefit from photo editing,
              while a videographer can benefit from video editing.
            </p>
          </div>
        </section>

        {/* =================================================
            WHO CAN JOIN
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Who Can Join Phozt Courses?
            </h2>

            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
              {WHO_CAN_JOIN.map((type) => (
                <span
                  key={type}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-semibold"
                >
                  {type}
                </span>
              ))}
            </div>

            <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500 text-center max-w-2xl mx-auto">
              You do not need to become an expert before starting. The right
              course should match your current skill level and your intended
              career path.
            </p>
          </div>
        </section>

        {/* =================================================
            SKILLS YOU CAN BUILD
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Skills You Can Build
            </h2>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
              {SKILL_CATEGORIES.map((skill) => (
                <div
                  key={skill.title}
                  className="bg-slate-50 rounded-xl border border-slate-100 shadow-sm p-5 sm:p-6"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-5 sm:leading-6">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            CAREER PATHS
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center">
              Build Your Creative Career With Practical Skills
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-500 text-center max-w-2xl mx-auto">
              A learner can build skills across multiple areas and eventually
              explore opportunities such as:
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2 sm:gap-3">
              {CAREER_PATHS.map((role) => (
                <span
                  key={role}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-slate-200 text-slate-700 text-xs sm:text-sm font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-slate-500 text-center max-w-2xl mx-auto">
              Your career path will depend on your skills, portfolio,
              experience, networking and ability to work with clients.
            </p>
          </div>
        </section>

        {/* =================================================
            FINAL CTA
        ================================================= */}

        <section className="py-10 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 text-center sm:text-left">
              Ready to Start Your Creative Journey?
            </h2>

            <div className="mt-6 sm:mt-8 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 px-5 sm:px-10 py-9 sm:py-14 flex flex-col items-center text-center gap-5 sm:gap-6">
              <p className="text-sm sm:text-lg text-indigo-50 max-w-2xl">
                Join hundreds of students who turned their passion into a profession. Book your free trial class today.
              </p>

              {/* =================================================
                  BOOK YOUR FIRST CLASS
                  OPENS LEAD FORM
              ================================================= */}

              <button
                type="button"
                onClick={() => openLeadForm("Course / First Class")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold text-indigo-700 hover:bg-indigo-50 transition shadow-lg shadow-black/10"
              >
                Book Your First Class
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================
          LEAD FORM MODAL
      ================================================= */}

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={closeLeadForm}
        prefillService={prefillService}
      />
    </>
  );
}