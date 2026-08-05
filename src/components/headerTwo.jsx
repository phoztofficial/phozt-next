"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { apiGetPublicHeader } from "../helper/api";
import LeadFormModal from "./LeadFormModal";

const DEFAULT_NAV_LINKS = [
  { label: "Event Management", href: "/event-management", active: true },
  { label: "Photography", href: "", active: false },
  { label: "Makeup Artist", href: "", active: false },
  { label: "Decoration", href: "", active: false },
  { label: "Plan Hub", href: "/plan-hub", active: true },
  { label: "Learn", href: "", active: false },
];

const HeaderTwo = () => {
  const [headerData, setHeaderData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const startupRef = useRef(null);

  useEffect(() => {
    const run = () => fetchHeader();

    if (
      typeof window !== "undefined" &&
      "requestIdleCallback" in window
    ) {
      startupRef.current = window.requestIdleCallback(run, {
        timeout: 1200,
      });
    } else {
      startupRef.current = setTimeout(run, 150);
    }

    return () => {
      if (startupRef.current) {
        if (
          typeof window !== "undefined" &&
          "cancelIdleCallback" in window
        ) {
          window.cancelIdleCallback(startupRef.current);
        } else {
          clearTimeout(startupRef.current);
        }
      }
    };
  }, []);

  const fetchHeader = async () => {
    try {
      setLoading(true);
      const res = await apiGetPublicHeader();
      setHeaderData(res.data?.data || res.data || null);
    } catch (err) {
      console.error("Header fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const openLeadModal = () => {
    setMobileOpen(false);
    setIsLeadModalOpen(true);
  };

  const fallbackLogo = "/phozticon.webp";

  const logoSrc =
    headerData?.logoSettings?.siteLogo || fallbackLogo;

  const logoAlt =
    headerData?.logoSettings?.siteTitle || "Phozt";

  // Use only required navigation items
  const navLinks = DEFAULT_NAV_LINKS;

  return (
    <>
      <header className="bg-black border-b border-white/10 sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-6 h-[72px] flex items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center group flex-shrink-0"
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={150}
              height={40}
              priority
              className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90 bg-black rounded-xl"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/15 rounded-full px-2 py-[6px]">
            {navLinks.map((link, idx) =>
              link.active ? (
                <Link
                  key={idx}
                  href={link.href}
                  className="
                    text-white/80
                    hover:text-white
                    hover:bg-white/10
                    text-sm
                    font-normal
                    px-4
                    py-2
                    rounded-full
                    transition-all
                    duration-200
                    whitespace-nowrap
                  "
                >
                  {link.label}
                </Link>
              ) : (
             <span
  key={idx}
  className="
    text-white/80
    cursor-default
    text-sm
    font-normal
    px-4
    py-2
    rounded-full
    whitespace-nowrap
    opacity-100
  "
>
  {link.label}
</span>
              )
            )}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">

            <button
              onClick={openLeadModal}
              className="
                hidden
                lg:inline-flex
                items-center
                bg-white
                text-black
                text-sm
                font-semibold
                px-5
                py-2.5
                rounded-lg
                hover:bg-gray-100
                transition
              "
            >
              Contact Us
            </button>

            {/* Mobile Button */}
            <button
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="
                lg:hidden
                p-[7px]
                border
                border-white/20
                rounded-lg
                text-white/70
                hover:bg-white/10
                transition
              "
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M18 6L6 18M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>

          </div>

        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="
              lg:hidden
              bg-black
              border-t
              border-white/10
              px-5
              pb-6
              pt-3
            "
          >
            {navLinks.map((link, idx) =>
              link.active ? (
                <Link
                  key={idx}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="
                    flex
                    items-center
                    justify-between
                    py-3
                    text-white/80
                    text-[15px]
                    border-b
                    border-white/10
                    hover:text-white
                  "
                >
                  {link.label}
                </Link>
              ) : (
           <div
  key={idx}
  className="
    flex
    items-center
    justify-between
    py-3
    text-white/80
    text-[15px]
    border-b
    border-white/10
    cursor-default
  "
>
  {link.label}
</div>
              )
            )}

            <button
              onClick={openLeadModal}
              className="
                inline-flex
                items-center
                mt-5
                bg-white
                text-black
                text-sm
                font-semibold
                px-5
                py-2.5
                rounded-lg
              "
            >
              Contact Us
            </button>
          </div>
        )}
      </header>

      <LeadFormModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />
    </>
  );
};

export default HeaderTwo;