"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import LeadFormModal from "@/components/LeadFormModal";
// If your LeadFormModal is stored somewhere else,
// change the import path above to its actual location.

export default function PlanHubLeadActions() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  const openLeadForm = () => {
    setIsLeadFormOpen(true);
  };

  const closeLeadForm = () => {
    setIsLeadFormOpen(false);
  };

  return (
    <>
      {/* =====================================================
          HERO BUTTONS
      ===================================================== */}

      <div
        className="
          mt-5
          sm:mt-8
          md:mt-9
          flex
          flex-col
          sm:flex-row
          items-center
          justify-center
          gap-2.5
          sm:gap-4
        "
      >
        <button
          type="button"
          onClick={openLeadForm}
          className="
            w-full
            sm:w-auto
            inline-flex
            items-center
            justify-center
            rounded-full
            bg-white
            px-5
            sm:px-8
            py-2.5
            sm:py-3
            text-xs
            sm:text-base
            text-indigo-700
            font-semibold
            hover:bg-indigo-50
            transition
            shadow-lg
            shadow-black/10
          "
        >
          Plan My Event
        </button>

        <a
          href="#services"
          className="
            w-full
            sm:w-auto
            inline-flex
            items-center
            justify-center
            rounded-full
            border
            border-white/40
            px-5
            sm:px-8
            py-2.5
            sm:py-3
            text-xs
            sm:text-base
            text-white
            font-semibold
            hover:bg-white/10
            transition
          "
        >
          Explore Services
        </a>
      </div>

      {/* =====================================================
          LEAD FORM
      ===================================================== */}

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={closeLeadForm}
        prefillService="Complete Event Management"
      />
    </>
  );
}

/* =========================================================
   LOWER PLAN MY EVENT BUTTON
========================================================= */

export function PlanMyEventButton() {
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsLeadFormOpen(true)}
        className="
          mt-6
          sm:mt-8
          inline-flex
          items-center
          gap-2
          bg-gradient-to-r
          from-indigo-600
          to-fuchsia-600
          text-white
          px-6
          sm:px-8
          py-3
          sm:py-4
          rounded-xl
          text-sm
          sm:text-base
          font-semibold
          hover:opacity-90
          transition
          shadow-lg
          shadow-indigo-900/10
        "
      >
        Plan My Event
        <ArrowRight className="w-4 h-4" />
      </button>

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={() => setIsLeadFormOpen(false)}
        prefillService="Complete Event Management"
      />
    </>
  );
}