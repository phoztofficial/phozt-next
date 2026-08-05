"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";

import { apiGetPublicHeader } from "../helper/api";

const LeadFormModal = dynamic(
  () => import("./LeadFormModal"),
  {
    ssr: false,
  }
);

const DEFAULT_NAV_LINKS = [
  {
    label: "Event Management",
    href: "/event-management",
    active: true,
  },
  {
    label: "Photography",
    href: "",
    active: false,
  },
  {
    label: "Makeup Artist",
    href: "",
    active: false,
  },
  {
    label: "Decoration",
    href: "",
    active: false,
  },
  {
    label: "Plan Hub",
    href: "/plan-hub",
    active: true,
  },
  {
    label: "Learn",
    href: "",
    active: false,
  },
];

function HeaderTwo() {
  const [headerData, setHeaderData] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const startupRef = useRef(null);

  const fetchHeader = useCallback(async () => {
    try {
      const res = await apiGetPublicHeader();
      setHeaderData(res.data?.data || res.data || null);
    } catch (err) {
      console.error("Header fetch error:", err);
    }
  }, []);

  useEffect(() => {
    const run = () => fetchHeader();

    if (
      typeof window !== "undefined" &&
      "requestIdleCallback" in window
    ) {
      startupRef.current = window.requestIdleCallback(run, {
        timeout: 500,
      });
    } else {
      startupRef.current = setTimeout(run, 100);
    }

    return () => {
      if (!startupRef.current) return;

      if (
        typeof window !== "undefined" &&
        "cancelIdleCallback" in window
      ) {
        window.cancelIdleCallback(startupRef.current);
      } else {
        clearTimeout(startupRef.current);
      }
    };
  }, [fetchHeader]);

  const openLeadModal = useCallback(() => {
    setMobileOpen(false);
    setIsLeadModalOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsLeadModalOpen(false);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const logoSrc = useMemo(
    () =>
      headerData?.logoSettings?.siteLogo ||
      "/phozticon.webp",
    [headerData]
  );

  const logoAlt = useMemo(
    () =>
      headerData?.logoSettings?.siteTitle ||
      "Phozt",
    [headerData]
  );

  const navLinks = useMemo(
    () => DEFAULT_NAV_LINKS,
    []
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-black border-b border-white/10">

        <div className="container mx-auto flex h-[72px] items-center justify-between px-4 md:px-6">

          <Link
            href="/"
            className="flex items-center flex-shrink-0"
          >
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={150}
              height={40}
              priority
              sizes="150px"
              className="h-10 w-auto object-contain bg-black rounded-xl"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-1.5">

            {navLinks.map((link) =>
              link.active ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm text-white/80 hover:text-white"
                >
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.label}
                  className="rounded-full px-4 py-2 text-sm text-white/70 cursor-default"
                >
                  {link.label}
                </span>
              )
            )}

          </nav>

          <div className="flex items-center gap-3">

            <button
              onClick={openLeadModal}
              className="hidden lg:inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black"
            >
              Contact Us
            </button>

            <button
              aria-label={
                mobileOpen
                  ? "Close menu"
                  : "Open menu"
              }
              onClick={toggleMobileMenu}
              className="lg:hidden rounded-lg border border-white/20 p-2 text-white"
            >
              {mobileOpen ? (
                <svg
                  className="h-5 w-5"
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
                  className="h-5 w-5"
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
                {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-black px-5 pt-3 pb-6">

            {navLinks.map((link) =>
              link.active ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between border-b border-white/10 py-3 text-[15px] text-white/80"
                >
                  {link.label}
                </Link>
              ) : (
                <div
                  key={link.label}
                  className="flex items-center justify-between border-b border-white/10 py-3 text-[15px] text-white/60 cursor-default"
                >
                  {link.label}
                </div>
              )
            )}

            <button
              onClick={openLeadModal}
              className="mt-5 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black"
            >
              Contact Us
            </button>

          </div>
        )}

      </header>

      <LeadFormModal
        isOpen={isLeadModalOpen}
        onClose={closeLeadModal}
      />
    </>
  );
}

export default React.memo(HeaderTwo);