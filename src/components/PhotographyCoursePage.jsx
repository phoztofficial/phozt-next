"use client";
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState } from "react";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";

import {
  Trophy,
  ArrowRight,
  Users,
  MapPin,
  Briefcase,
  Monitor,
} from "lucide-react";

import LeadFormModal from "@/components/LeadFormModal";

// ============================================================
// UTIL — normalizes any className input to a single-line string
// so server and client always render identical markup, even
// when built from template literals or conditional pieces.
// ============================================================
function cn(...inputs) {
  return inputs
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

// ============================================================
// SOFTWARE BADGES
// Uses actual images from /public/software-icons/
// ============================================================

const SOFTWARE_BADGES = [
  { name: "Premiere Pro", src: "/software-icons/premiere-pro.svg", width: 70, height: 70 },
  { name: "After Effects", src: "/software-icons/after-effects.svg", width: 70, height: 70 },
  { name: "Avid Media Composer", src: "/software-icons/avid.png", width: 70, height: 70 },
  { name: "DaVinci Resolve", src: "/software-icons/Devinci.png", width: 70, height: 70 },
  { name: "Final Cut Pro", src: "/software-icons/final.png", width: 70, height: 70 },
  { name: "Photoshop", src: "/software-icons/photoshop.svg", width: 70, height: 70 },
  { name: "Illustrator", src: "/software-icons/ai.png", width: 70, height: 70 },
];

// ============================================================
// SOFTWARE BADGES COMPONENT
// ============================================================

function SoftwareBadges() {
  return (
    <div className="mt-8 sm:mt-10 w-full flex flex-wrap items-center justify-center gap-x-5 gap-y-8 sm:gap-x-7 sm:gap-y-10 md:gap-x-9 lg:gap-x-10">
      {SOFTWARE_BADGES.map((software) => (
        <div
          key={software.name}
          className="group relative flex items-center justify-center flex-shrink-0"
        >
          <Image
            src={resolveImageUrl(software.src)}
            alt={software.name}
            width={software.width}
            height={software.height}
            priority
            className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-[70px] lg:h-[70px] object-contain transition-transform duration-300 group-hover:scale-110"
          />

          {/* Tooltip */}
          <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/90 px-2 py-1 text-[10px] sm:text-xs text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 z-20">
            {software.name}
          </span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// STATIC DATA
// ============================================================

const TAGS = [
  "1-on-1 Coaching",
  "Offline Classes",
  "Professional Camera Gear",
  "Course Certificate",
];

const WHY_CHOOSE = [
  {
    icon: Users,
    iconBg: "bg-gradient-to-br from-purple-600 to-pink-500",
    title: "1:1 Personalized Training",
    description:
      "Get individual attention with customized learning paths tailored to your skill level and career goals.",
  },
  {
    icon: MapPin,
    iconBg: "bg-gradient-to-br from-pink-600 to-orange-500",
    title: "Offline Classes",
    description:
      "Learn in a professional environment with hands-on experience and direct interaction with expert instructors.",
  },
  {
    icon: Briefcase,
    iconBg: "bg-gradient-to-br from-orange-500 to-amber-500",
    title: "100% Placement Support",
    description:
      "400+ students placed in 100+ companies. We prepare you for interviews and connect you with industry opportunities.",
  },
  {
    icon: Monitor,
    iconBg: "bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400",
    title: "State-of-the-Art Facilities",
    description:
      "Shoot with industry-standard professional cameras and lighting in our modern studio space that inspires creativity.",
  },
];

const PLAN_FEATURES = [
  "100% Job Support",
  "AI-Powered Learning Modules",
  "Work on Live Projects",
  "50+ Tools & Case Studies",
  "Mock interviews",
  "Guaranteed Interview Calls",
];

// ============================================================
// WHATSAPP FLOAT
// ============================================================

function WhatsAppFloat({ title = "Photography Course" }) {
  const whatsappMessage =
    "Hi! I'm interested in the " +
    title +
    " package. Could you please share more details?";

  const whatsappUrl =
    "https://wa.me/919148721299?text=" + encodeURIComponent(whatsappMessage);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25d366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300"
    >
      <FaWhatsapp className="w-7 h-7 sm:w-8 sm:h-8" />
    </a>
  );
}

// ============================================================
// PAGE
// ============================================================

export default function PhotographyCoursePage() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);
  const [prefillService, setPrefillService] = useState("");

  const openLeadForm = (service = "Photography Course") => {
    setPrefillService(service);
    setIsLeadFormOpen(true);
  };

  const closeLeadForm = () => {
    setIsLeadFormOpen(false);
    setPrefillService("");
  };

  return (
    <>
      <main className="bg-white">
        {/* =====================================================
            HERO
        ===================================================== */}

        <section className="relative overflow-hidden bg-gradient-to-br from-[#1b1033] via-[#2a1245] to-[#0d0a1a]">
          <div className="relative container mx-auto px-4 sm:px-6 max-w-6xl text-center py-14 sm:py-20 md:py-24 lg:py-28">
            {/* Badge */}

            <span className="inline-flex items-center justify-center gap-2 max-w-full bg-white/5 border border-white/10 text-amber-400 text-[10px] sm:text-xs md:text-sm font-bold tracking-wide px-3 sm:px-4 md:px-5 py-2 rounded-full">
              <Trophy className="w-4 h-4 flex-shrink-0" />

              <span>
                BANGALORE&apos;S TOP PHOTOGRAPHY TRAINING INSTITUTE
              </span>
            </span>

            {/* Heading */}

            <h1 className="mt-6 sm:mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              Become a Professional
              <br />

              <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Photographer
              </span>
            </h1>

            {/* =================================================
                SOFTWARE ICONS
                Pure images — NO WHITE BACKGROUND
            ================================================= */}

            <SoftwareBadges />

            {/* Description */}

            <p className="mt-8 sm:mt-10 text-sm sm:text-base md:text-lg text-slate-300">
              Learn photography in Bangalore from{" "}
              <span className="font-bold text-white">
                award-winning trainers &amp; experts!
              </span>
            </p>

            {/* Tags */}

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 border border-white/10 text-white/90 text-xs sm:text-sm font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => openLeadForm("Photography Course")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 px-7 sm:px-8 py-3 text-sm sm:text-base font-semibold text-white transition shadow-lg shadow-black/20"
              >
                Enquire Now
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => openLeadForm("Photography Seminar")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 sm:px-8 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition"
              >
                <ArrowRight className="w-4 h-4" />
                Join Seminar
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================
            WHY CHOOSE PHOZT
        ===================================================== */}

        <section className="py-14 sm:py-20 bg-slate-50">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-slate-900">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                Phozt
              </span>{" "}
              Photography School
            </h2>

            <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {WHY_CHOOSE.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sm:p-7"
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", item.iconBg)}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="mt-5 text-base sm:text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500 leading-6">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 sm:mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => openLeadForm("Photography Course")}
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 px-7 sm:px-8 py-3 text-sm sm:text-base font-semibold text-white transition shadow-lg shadow-black/10"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </section>

        {/* =====================================================
            COURSE FEES
        ===================================================== */}

        <section className="py-14 sm:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 text-center">
              Affordable Photography Course Fees in Bangalore
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 text-center max-w-3xl mx-auto leading-6 sm:leading-7">
              Our Photography Course in Bangalore offers premium training at
              an affordable price with flexible EMI options. Learn directly
              from experienced photography experts through hands-on projects,
              AI-powered strategies, and personalized mentorship.
            </p>

            <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {/* =================================================
                  GET COURSE INFO
              ================================================= */}

              <div className="rounded-2xl bg-[#0b0f19] p-7 sm:p-8 flex flex-col items-center text-center">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-slate-700">
                  <Image
                    src="/photocourse.png"
                    alt="Get Course Info"
                    fill
                    className="object-cover"
                    style={{ objectPosition: "center 20%" }}
                  />
                </div>

                <h3 className="mt-6 text-xl sm:text-2xl font-bold text-white">
                  Get Course Info
                </h3>

                <p className="mt-3 text-sm text-slate-300">
                  Get in touch for any questions or support—we&apos;re just a
                  message away!
                </p>

                <button
                  type="button"
                  onClick={() => openLeadForm("Photography Course Info")}
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-900 transition"
                >
                  Enquire Now
                </button>
              </div>

              {/* =================================================
                  LIVE VIRTUAL
              ================================================= */}

              <div className="rounded-2xl bg-gradient-to-b from-blue-700 to-blue-800 p-7 sm:p-8 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-bold text-white text-center">
                  Live Virtual
                </h3>

                <p className="mt-2 text-sm text-blue-100 text-center">
                  Instructor Led Live Online
                </p>

                <div className="mt-5 h-px bg-white/15" />

                <ul className="mt-5 space-y-3.5 flex-1">
                  {PLAN_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm sm:text-base text-white"
                    >
                      <span className="w-5 h-5 rounded bg-amber-500 flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-3 h-3 text-slate-900 rotate-45" />
                      </span>

                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openLeadForm("Photography — Live Virtual")}
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-900 transition"
                >
                  Enquire now
                </button>
              </div>

              {/* =================================================
                  CLASSROOM
              ================================================= */}

              <div className="rounded-2xl bg-gradient-to-b from-blue-700 to-blue-800 p-7 sm:p-8 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-bold text-white text-center">
                  Classroom
                </h3>

                <p className="mt-2 text-sm text-blue-100 text-center">
                  In-Person Classroom Training
                </p>

                <div className="mt-5 h-px bg-white/15" />

                <ul className="mt-5 space-y-3.5 flex-1">
                  {PLAN_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm sm:text-base text-white"
                    >
                      <span className="w-5 h-5 rounded bg-amber-500 flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-3 h-3 text-slate-900 rotate-45" />
                      </span>

                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openLeadForm("Photography — Classroom")}
                  className="mt-6 inline-flex items-center justify-center rounded-lg bg-amber-500 hover:bg-amber-400 px-6 py-2.5 text-sm font-bold text-slate-900 transition"
                >
                  Enquire now
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==========================================================
          WHATSAPP
      ========================================================== */}

      <WhatsAppFloat title="Photography Course" />

      {/* ==========================================================
          LEAD FORM
      ========================================================== */}

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={closeLeadForm}
        prefillService={prefillService}
      />
    </>
  );
}