// src/components/Breadcrumbs.jsx

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

/**
 * Reusable breadcrumb component for Next.js.
 *
 * Usage:
 *
 * <Breadcrumbs
 *   items={[
 *     {
 *       label: "Event Management",
 *       href: "/event-management",
 *     },
 *     {
 *       label: "Wedding Photography",
 *     },
 *   ]}
 * />
 *
 * Output:
 *
 * Home > Event Management > Wedding Photography
 *
 * The last item is treated as the current page
 * and is NOT rendered as a link.
 *
 * Also generates BreadcrumbList JSON-LD for SEO.
 */

const Breadcrumbs = ({
  items = [],
  showHome = true,
  className = "",
}) => {
  /* =========================================================
     SAFETY CHECK
  ========================================================= */

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  /* =========================================================
     SITE URL
     
     Canonical domain:
     https://phozt.com

     Environment variable can override it, but the fallback
     is always phozt.com — NOT www.phozt.com.
  ========================================================= */

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://phozt.com";

  /* =========================================================
     BUILD BREADCRUMB TRAIL
  ========================================================= */

  const trail = showHome
    ? [
        {
          label: "Home",
          href: "/",
        },
        ...items,
      ]
    : items;

  /* =========================================================
     BUILD JSON-LD SCHEMA
  ========================================================= */

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: trail.map(
      (item, index) => {
        const itemData = {
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
        };

        /*
         * Only add "item" when the breadcrumb
         * has an href.
         *
         * The current page does not need an
         * item URL here.
         */
        if (item.href) {
          itemData.item = `${siteUrl}${item.href}`;
        }

        return itemData;
      }
    ),
  };

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <>
      {/* =====================================================
          VISIBLE BREADCRUMBS

          NOTE ON STICKY POSITIONING:

          `sticky top-16` pins this bar just below the
          header once the page scrolls past it.

          IMPORTANT: `top-16` (64px) must match your
          actual header height. If your header is a
          different height, change this value — e.g.:

            top-14   -> 56px
            top-16   -> 64px
            top-20   -> 80px
            top-[72px] -> custom exact pixel value

          `z-40` keeps it above page content but should
          stay LOWER than your header's z-index so the
          header still renders on top of it if they ever
          overlap during scroll.
      ===================================================== */}

    <nav
  aria-label="Breadcrumbs"
  className={`text-sm sticky top-[72px] z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 py-3 px-4 md:px-8 ${className}`}
>
        <ol className="flex flex-wrap items-center gap-1 text-gray-500">
          {trail.map(
            (item, index) => {
              const isFirst = index === 0;
              const isLast =
                index === trail.length - 1;

              return (
                <li
                  key={`${item.label}-${index}`}
                  className="flex items-center gap-1 min-w-0"
                >
                  {/* =================================================
                      HOME
                  ================================================= */}

                  {isFirst &&
                  showHome ? (
                    <Link
                      href="/"
                      aria-label="Home"
                      className="flex items-center hover:text-gray-900 transition-colors shrink-0"
                    >
                      <Home className="w-4 h-4" />
                    </Link>
                  ) : isLast ||
                    !item.href ? (
                    /* ===============================================
                       CURRENT PAGE
                    =============================================== */

                    <span
                      className="text-gray-900 font-medium truncate max-w-[220px] sm:max-w-[300px]"
                      aria-current="page"
                      title={item.label}
                    >
                      {item.label}
                    </span>
                  ) : (
                    /* ===============================================
                       LINKED BREADCRUMB
                    =============================================== */

                    <Link
                      href={item.href}
                      className="hover:text-gray-900 transition-colors truncate max-w-[220px] sm:max-w-[300px]"
                    >
                      {item.label}
                    </Link>
                  )}

                  {/* =================================================
                      SEPARATOR
                  ================================================= */}

                  {!isLast && (
                    <ChevronRight
                      className="w-3.5 h-3.5 text-gray-400 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            }
          )}
        </ol>
      </nav>

      {/* =========================================================
          BREADCRUMB JSON-LD SEO SCHEMA
      ========================================================= */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
    </>
  );
};

export default Breadcrumbs;