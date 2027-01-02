// [FRONTEND] src/components/headerTwo.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import React, { useState, useEffect, useCallback } from "react";
import { apiGetPublicHeader } from "../helper/api";

// Keeps modal JS out of the initial bundle
const LeadFormModal = dynamic(() => import("./LeadFormModal"), {
  ssr: false,
});

const NAV_LINKS = [
  { label: "Premium-Wedding", href: "/premium-wedding" },
  { label: "Photography", href: "/photography" },
  { label: "Makeup", href: "/make-up" },
  { label: "Decoration", href: "/decoration" },
  { label: "Learn", href: "/learn" },
];

const FALLBACK_LOGO = "/phozticon.webp";

const MEDIA_BASE = (
  process.env.NEXT_PUBLIC_MEDIA_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  ""
).replace(/\/$/, "");

// Turns "header/logo/abc.png" from the admin into a full URL
const getLogoUrl = (path) => {
  if (!path) return FALLBACK_LOGO;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${MEDIA_BASE}/${path.replace(/^\//, "")}`;
};

// Clear "liquid" glass: the photo shows through, with a bright top edge
const GLASS =
  "border border-white/30 backdrop-blur-2xl backdrop-saturate-150 " +
  "bg-[linear-gradient(180deg,rgba(255,255,255,0.20),rgba(255,255,255,0.05)_45%,rgba(255,255,255,0.10)),linear-gradient(rgba(34,20,16,0.38),rgba(34,20,16,0.38))] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.6),inset_0_-1px_0_rgba(255,255,255,0.15),0_18px_45px_rgba(20,8,5,0.28)]";

// Warm ivory for the buttons
const IVORY = "bg-[#fbf6ee] text-[#221410]";

// Pages with a big photo at the top: header is see-through and floats over it
// Keep in sync with OVERLAY_PAGES in Breadcrumbs.jsx
const OVERLAY_PAGES = ["/", "/premium-wedding", "/event-management", "/photography", "/make-up", "/decoration", "/about-us"];

const HeaderTwo = () => {
  const pathname = usePathname();
  // Single-part addresses that are not fixed pages are sub-service pages
  const fixed = ["about-us", "careers", "contact", "innovation", "leadership", "learn", "locations", "partners", "plan-hub", "search", "thank-you"];
  const isOverlay =
    OVERLAY_PAGES.includes(pathname) ||
    (/^\/[^/]+$/.test(pathname) && !fixed.includes(pathname.slice(1)));
  // Package detail pages: still overlaps the page, but with a solid brown background
  const isPackagePage = isOverlay && !OVERLAY_PAGES.includes(pathname);

  const [headerData, setHeaderData] = useState(null);
  const [failedLogo, setFailedLogo] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLeadFormOpen, setIsLeadFormOpen] = useState(false);

  useEffect(() => {
    const fetchHeader = async () => {
      try {
        const res = await apiGetPublicHeader();
        setHeaderData(res.data?.data || res.data || null);
      } catch (err) {
        console.error("Header fetch error:", err);
      }
    };

    const hasIdle = "requestIdleCallback" in window;
    const id = hasIdle
      ? window.requestIdleCallback(fetchHeader, { timeout: 1200 })
      : window.setTimeout(fetchHeader, 150);

    return () => {
      if (hasIdle) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);

  const handleOpenLeadForm = useCallback(() => {
    setMobileOpen(false);
    setIsLeadFormOpen(true);
  }, []);

  const handleCloseLeadForm = useCallback(() => {
    setIsLeadFormOpen(false);
  }, []);

  const logoUrl = getLogoUrl(headerData?.logoSettings?.siteLogo);
  const logoSrc = logoUrl === failedLogo ? FALLBACK_LOGO : logoUrl;
  const logoAlt = headerData?.logoSettings?.siteTitle || "Phozt";

  return (
    <>
      {/* Photo pages: floats over the hero. Other pages: sits on a dark cocoa band. */}
      <header
        className={`sticky top-0 z-50 px-3 py-3 md:px-6 md:py-4 ${
          isOverlay ? "h-[84px] md:h-[104px] -mb-[84px] md:-mb-[104px]" : "bg-[#1c110e]"
        } ${isPackagePage ? "bg-[#1c110e]" : ""}`}
      >
        {/* Invisible full-screen layer: tap outside the menu to close it */}
        {mobileOpen && (
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed left-0 top-0 h-[100dvh] w-screen cursor-pointer lg:hidden"
          />
        )}

        <div className="relative mx-auto max-w-[1330px]">
          <div
            className={`flex h-[60px] md:h-[72px] items-center justify-between gap-4 rounded-full px-2 md:px-2.5 ${GLASS}`}
          >
            <Link
              href="/"
              aria-label={`${logoAlt} home`}
              className="relative h-11 w-11 md:h-[52px] md:w-[52px] flex-shrink-0 overflow-hidden rounded-full border border-white/60 bg-[#fbf6ee]"
            >
              <Image
                src={logoSrc}
                alt={logoAlt}
                fill
                sizes="52px"
                priority
                unoptimized
                onError={() => setFailedLogo(logoUrl)}
                className="object-contain p-1"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-2 xl:gap-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={
                    pathname === link.href ||
                    (link.href === "/premium-wedding" && pathname === "/event-management")
                      ? "page"
                      : undefined
                  }
                  className="whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-medium tracking-wide text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.35)] transition duration-300 hover:bg-white/15 hover:text-white aria-[current=page]:bg-white/20 aria-[current=page]:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2 md:gap-3">
              <button
                type="button"
                onClick={handleOpenLeadForm}
                className={`group hidden sm:inline-flex h-11 md:h-[52px] items-center gap-4 rounded-full pl-6 pr-1.5 text-sm font-semibold shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${IVORY}`}
              >
                Contact
                <span className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-[#221410] text-[#fbf6ee] transition-transform duration-300 group-hover:rotate-45">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M8 7h9v9" />
                  </svg>
                </span>
              </button>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((open) => !open)}
                className={`lg:hidden flex h-11 w-11 md:h-[52px] md:w-[52px] items-center justify-center rounded-full shadow-lg ${IVORY}`}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24">
                  <path d={mobileOpen ? "M18 6L6 18M6 6l12 12" : "M4 9h16M4 15h16"} />
                </svg>
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav
              className={`absolute left-0 right-0 top-full mt-2 max-h-[calc(100dvh-110px)] overflow-y-auto rounded-3xl px-5 pb-5 pt-2 lg:hidden ${GLASS}`}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-white/20 py-3 text-[15px] font-medium text-white"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={handleOpenLeadForm}
                className={`mt-4 w-full rounded-full py-3 text-sm font-semibold sm:hidden ${IVORY}`}
              >
                Contact
              </button>
            </nav>
          )}
        </div>
      </header>

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={handleCloseLeadForm}
        packageData={null}
      />
    </>
  );
};

export default HeaderTwo;