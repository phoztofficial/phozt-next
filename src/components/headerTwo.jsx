"use client";

import React, { useState, useEffect, useRef } from 'react';
import { apiGetPublicNavigationCached, apiGetPublicHeader } from '../helper/api';

 
const COMPANY_LINKS = [
  { label: 'About',      href: '/about-us' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Partners',   href: '/partners' },
  { label: 'Careers',    href: '/careers' },
  { label: 'Locations',  href: '/locations' },
];
 
const HeaderTwo = () => {
  const [headerData,       setHeaderData]       = useState(null);
  const [loading,          setLoading]          = useState(true);
  const [companyOpen,      setCompanyOpen]      = useState(false);
  const [mobileOpen,       setMobileOpen]       = useState(false);
  const [mobileCompany,    setMobileCompany]    = useState(false);
 
  const companyRef   = useRef(null);
  const startupRef   = useRef(null);
 
  /* ── fetch header (logo) ── */
  useEffect(() => {
    const run = () => fetchHeader();
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      startupRef.current = window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      startupRef.current = setTimeout(run, 150);
    }
    return () => {
      if (startupRef.current) {
        typeof window !== 'undefined' && 'cancelIdleCallback' in window
          ? window.cancelIdleCallback(startupRef.current)
          : clearTimeout(startupRef.current);
      }
    };
  }, []);
 
  /* ── close company dropdown on outside click ── */
  useEffect(() => {
    const handler = (e) => {
      if (companyRef.current && !companyRef.current.contains(e.target)) {
        setCompanyOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);
 
  const fetchHeader = async () => {
    try {
      setLoading(true);
      const res = await apiGetPublicHeader();
      setHeaderData(res.data?.data || res.data || null);
    } catch (err) {
      console.error('Header fetch error:', err);
    } finally {
      setLoading(false);
    }
  };
 
  const fallbacklogo = '/phozticon.webp';

  const logoSrc = headerData?.logoSettings?.siteLogo || fallbacklogo;
  const logoAlt = headerData?.logoSettings?.siteTitle || 'Phozt Logo';
 
  return (
    <div className="bg-[#DF0E77] shadow-md relative z-50">
      {/* ───────────── Desktop / Tablet bar ───────────── */}
      <div className="container mx-auto px-6 h-[68px] flex items-center justify-between">
 
        {/* Logo */}
        <a href="/" className="flex items-center cursor-pointer group flex-shrink-0">
          <img
            src={logoSrc}
            alt={logoAlt}
            width={160}
            height={40}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            className="h-10 w-auto object-contain transition-opacity duration-200 group-hover:opacity-90"
          />
        </a>
 
        {/* ── Pill Nav (hidden on mobile) ── */}
        <nav className="hidden lg:flex items-center gap-1 bg-black/20 border border-white/20 rounded-full px-2 py-[5px]">
 
          {/* Premium Wedding */}
          <a
            href="/premium-wedding"
            className="text-white/85 hover:text-white hover:bg-white/15 text-sm font-normal px-[18px] py-[7px] rounded-full transition-all duration-200 whitespace-nowrap"
          >
            Premium Wedding
          </a>
 
          {/* Company dropdown */}
          <div className="relative" ref={companyRef}>
            <button
              onClick={() => setCompanyOpen(!companyOpen)}
              aria-expanded={companyOpen}
              className={`flex items-center gap-[5px] text-sm font-normal px-[18px] py-[7px] rounded-full transition-all duration-200 whitespace-nowrap
                ${companyOpen
                  ? 'text-white bg-white/15'
                  : 'text-white/85 hover:text-white hover:bg-white/15'
                }`}
            >
              Company
              <svg
                className={`w-3 h-3 stroke-current fill-none stroke-2 flex-shrink-0 transition-transform duration-250 opacity-70
                  ${companyOpen ? 'rotate-180 !opacity-100' : ''}`}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </button>
 
            {/* Dropdown */}
            {companyOpen && (
              <div className="absolute top-[calc(100%+14px)] left-1/2 -translate-x-1/2 bg-white border border-black/[0.08] rounded-2xl p-[6px] min-w-[190px] z-50 shadow-[0_12px_32px_rgba(223,14,119,0.15)] animate-[dropIn_0.18s_ease]">
                {COMPANY_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setCompanyOpen(false)}
                    className="group/dd flex items-center gap-[10px] px-[14px] py-[9px] rounded-lg text-[#444] text-[13.5px] no-underline transition-all duration-150 hover:bg-[#fff0f6] hover:text-[#DF0E77]"
                  >
                    <span className="w-[5px] h-[5px] rounded-full bg-[#DF0E77] flex-shrink-0 opacity-0 group-hover/dd:opacity-100 transition-opacity duration-150" />
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>


 
          {/* Innovation & Insights */}
           <a
            href="/learn"
            className="text-white/85 hover:text-white hover:bg-white/15 text-sm font-normal px-[18px] py-[7px] rounded-full transition-all duration-200 whitespace-nowrap"
          >
            Learn
          </a>
          <a
            href="/plan-hub"
            className="text-white/85 hover:text-white hover:bg-white/15 text-sm font-normal px-[18px] py-[7px] rounded-full transition-all duration-200 whitespace-nowrap"
          >
            Plan Hub
          </a>
        </nav>
 
        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Contact Us — animated pill button (desktop) */}
          <a
  href="/contact"
  className="hidden lg:inline-flex items-center bg-white text-[#DF0E77] text-sm font-semibold pl-5 pr-[10px] py-2 rounded-full no-underline transition-all duration-200 hover:bg-[#ffe8f3] hover:scale-[1.01] group overflow-hidden"
>
  <span className="transition-all duration-200 group-hover:-translate-x-[1px] leading-none">
    Contact Us
  </span>

  {/* Arrow Container */}
  {/* Arrow Container */}
<span className="relative ml-3 w-[32px] h-[32px] rounded-full bg-[#DF0E77] flex items-center justify-center overflow-hidden flex-shrink-0">
  
  {/* Current Arrow */}
  <span className="absolute rotate-[-35deg] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[180%] group-hover:-translate-y-[180%]">
    <svg
      className="w-[14px] h-[14px] stroke-white fill-none"
      style={{
        strokeWidth: 2.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }}
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </span>

  {/* Incoming Arrow */}
  <span className="absolute rotate-[-35deg] translate-x-[-180%] translate-y-[180%] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
    <svg
      className="w-[14px] h-[14px] stroke-white fill-none"
      style={{
        strokeWidth: 2.4,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
      }}
      viewBox="0 0 24 24"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </span>
</span>
</a>
 
          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-[7px] border border-white/30 rounded-lg text-white transition-colors duration-200 hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>
 
      {/* ───────────── Mobile Menu ───────────── */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#c40d6a] border-t border-white/15 px-5 pb-6 pt-3">
 
          {/* Premium Wedding */}
          <a
            href="/premium-wedding"
            className="flex items-center justify-between py-3 text-white/90 text-[15px] border-b border-white/10 no-underline hover:text-white"
          >
            Premium Wedding
          </a>
 
          {/* Company accordion */}
          <div className="border-b border-white/10">
            <button
              onClick={() => setMobileCompany(!mobileCompany)}
              className="flex items-center justify-between w-full py-3 text-white/90 text-[15px] bg-transparent border-none text-left hover:text-white"
            >
              Company
              <svg
                className={`w-[14px] h-[14px] stroke-current fill-none stroke-2 transition-transform duration-200 ${mobileCompany ? 'rotate-180' : ''}`}
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {mobileCompany && (
              <div className="pl-4 pb-2">
                {COMPANY_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block py-[9px] text-white/75 text-sm border-b border-white/[0.07] no-underline hover:text-white last:border-0"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
 
          {/* Innovation & Insights */}
          <a
            href="/innovation"
            className="flex items-center justify-between py-3 text-white/90 text-[15px] border-b border-white/10 no-underline hover:text-white"
          >
            Innovation &amp; Insights
          </a>
 
          {/* Contact Us mobile */}
          <a
            href="/contact"
            className="inline-flex items-center mt-5 bg-white text-[#DF0E77] text-sm font-semibold pl-5 pr-[10px] py-2 rounded-full no-underline"
          >
            Contact Us
            <span className="ml-3 w-[28px] h-[28px] rounded-full bg-[#DF0E77] flex items-center justify-center flex-shrink-0">
              <svg className="w-[13px] h-[13px] stroke-white fill-none" style={{ strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }} viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>
      )}
 
      {/* Keyframe for dropdown animation — injected once */}
      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-6px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
};
 
export default HeaderTwo;
