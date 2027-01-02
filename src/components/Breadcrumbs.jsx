// src/components/Breadcrumbs.jsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronRight, Home } from "lucide-react";

// Same pages as OVERLAY_PAGES in headerTwo.jsx
const OVERLAY_PAGES = ["/premium-wedding", "/event-management", "/photography", "/make-up", "/decoration", "/about-us"];

// Breadcrumb name for each service page (matches the header menu)
const PAGE_NAMES = {
  "/premium-wedding": "Premium Wedding",
  "/event-management": "Premium Wedding",
  "/photography": "Photography",
  "/make-up": "Makeup",
  "/decoration": "Decoration",
};

// Sub-service pages (e.g. /phozt-bengaluru): any single-part address not listed here
const FIXED_PAGES = ["about-us", "careers", "contact", "innovation", "leadership", "learn", "locations", "partners", "plan-hub", "search", "thank-you"];
const isSubServicePath = (path) =>
  /^\/[^/]+$/.test(path) && !OVERLAY_PAGES.includes(path) && !FIXED_PAGES.includes(path.slice(1));

const Breadcrumbs = ({ items = [], showHome = true, className = "" }) => {
  const pathname = usePathname();
  const isOverlay = OVERLAY_PAGES.includes(pathname) || isSubServicePath(pathname);

  // The service page the visitor clicked through from
  const [clickedParent, setClickedParent] = useState(null);

  useEffect(() => {
    const key = "phozt-breadcrumb-from";
    setClickedParent(null);

    // On a service page: remember which link gets clicked
    if (PAGE_NAMES[pathname]) {
      const remember = (event) => {
        const link = event.target.closest?.("a[href]");
        if (!link) return;

        const to = new URL(link.href, window.location.href).pathname;
        if (PAGE_NAMES[to]) return;

        try {
          sessionStorage.setItem(key, JSON.stringify({ to, from: pathname }));
        } catch {}
      };

      document.addEventListener("click", remember, true);
      return () => document.removeEventListener("click", remember, true);
    }

    // On a sub-service page: use it if it was saved for this page
    try {
      const saved = JSON.parse(sessionStorage.getItem(key));

      if (saved?.to === pathname && PAGE_NAMES[saved.from] && !FIXED_PAGES.includes(pathname.slice(1))) {
        setClickedParent({
          label: PAGE_NAMES[saved.from],
          href: saved.from === "/event-management" ? "/premium-wedding" : saved.from,
        });
      }
    } catch {}
  }, [pathname]);

  const siteUrl = "https://www.phozt.com";

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  // On service pages, rename the current (last) item
  const pageName = PAGE_NAMES[pathname];
  const namedItems = pageName
    ? items.map((item, i) => (i === items.length - 1 ? { ...item, label: pageName } : item))
    : items;

  // Swap the guessed service for the one actually clicked
  const finalItems = clickedParent
    ? [
        ...namedItems.slice(0, -1).filter((item) => !PAGE_NAMES[item.href]),
        clickedParent,
        namedItems[namedItems.length - 1],
      ]
    : namedItems;

  const trail = showHome ? [{ label: "Home", href: "/" }, ...finalItems] : finalItems;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteUrl}${item.href}` } : {}),
    })),
  };

  return (
    <>
      {/* top-[72px] on the sticky bar must match the header height */}
      <nav
        aria-label="Breadcrumbs"
        className={`text-sm z-40 ${
          isOverlay
            ? "relative h-0"
            : isSubServicePath(pathname)
            ? "relative bg-[#fbf6ee] py-3 px-4 md:px-8"
            : "sticky top-[72px] bg-white/95 backdrop-blur-sm border-b border-gray-100 py-3 px-4 md:px-8"
        } ${className}`}
      >
        <ol
          className={`flex flex-wrap items-center gap-1 ${
            isOverlay
              ? "absolute inset-x-0 top-[84px] md:top-[104px] px-4 md:px-8 py-2 text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]"
              : "text-gray-500"
          }`}
        >
          {trail.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === trail.length - 1;

            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1 min-w-0">
                {isFirst && showHome ? (
                  <Link
                    href="/"
                    aria-label="Home"
                    className={`flex items-center transition-colors shrink-0 ${isOverlay ? "hover:text-white/80" : "hover:text-gray-900"}`}
                  >
                    <Home className="w-4 h-4" />
                  </Link>
                ) : isLast || !item.href ? (
                  <span
                    className={`font-medium truncate max-w-[220px] sm:max-w-[300px] ${isOverlay ? "text-white" : "text-gray-900"}`}
                    aria-current="page"
                    title={item.label}
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors truncate max-w-[220px] sm:max-w-[300px] ${isOverlay ? "hover:text-white/80" : "hover:text-gray-900"}`}
                  >
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 ${isOverlay ? "text-white/70" : "text-gray-400"}`}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
};

export default Breadcrumbs;