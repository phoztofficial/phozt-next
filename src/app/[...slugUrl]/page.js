// [CLIENT]
// src/app/[...slugUrl]/page.js

import { cache } from "react";


import {
  apiGetServicePageBySlugUrl,
  apiGetPublicSubServices,
  apiGetSubServiceBySlug,
  apiGetPublicActiveCities,
} from "@/helper/api";

import { SITE_URL } from "@/lib/seo";
import Service from "@/views/Service";
import PackageDetailPage from "@/components/PackageDetailPage";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 60;

const DEFAULT_DESCRIPTION =
  "Create memories that last a lifetime with Phozt. Explore professional event planning, photography, videography, decoration, and other services.";

/* =========================================================
   FALLBACK DATA
========================================================= */

function buildFallbackData(slugUrl) {
  return {
    basicInfo: {
      pageTitle: "Best Professional Photography For Wedding",
      slugUrl,
    },

    seo: {
      metaTitle: "Best Professional Photography For Wedding",
      metaDescription:
        "Create memories that last a lifetime with Phozt. We offer complete event planning, photography, videography, decoration, and makeup services under one roof.",
    },

    content: {},
    reviews: [],
    topSearches: [],
    faqs: [],
    packages: [],
    subServices: [],
    ratingSchema: {},

    isFallback: true,
  };
}

/* =========================================================
   CONVERT NEXT.JS CATCH-ALL PARAM TO STRING
========================================================= */

function normalizeRouteSlug(slugUrl) {
  if (Array.isArray(slugUrl)) {
    return slugUrl
      .filter(Boolean)
      .map((part) => String(part).trim())
      .filter(Boolean)
      .join("/");
  }

  if (typeof slugUrl === "string") {
    return slugUrl.trim().replace(/^\/+|\/+$/g, "");
  }

  return "";
}

/* =========================================================
   NORMALIZE ADMIN LINKED URL
========================================================= */

function normalizeLinkedUrl(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  let value = url.trim();

  value = value.replace(/^https?:\/\/(www\.)?phozt\.com/i, "");
  value = value.split("?")[0];
  value = value.split("#")[0];
  value = value.replace(/^\/+|\/+$/g, "");

  return value;
}

/* =========================================================
   BUILD FULL URL
========================================================= */

function buildFullUrl(url) {
  const normalized = normalizeLinkedUrl(url);

  if (!normalized) {
    return SITE_URL;
  }

  return `${SITE_URL}/${normalized}`;
}

function resolveCanonicalUrl(canonicalUrl, slugUrl) {
  if (!canonicalUrl) return buildFullUrl(slugUrl);

  return canonicalUrl.replace(
    /^https?:\/\/(?:www\.)?phozt\.com(?=[:/?#]|$)(?::\d+)?/i,
    SITE_URL
  );
}

/* =========================================================
   VALIDATE SLUG
========================================================= */

function isInvalidSlug(slugUrl) {
  const normalizedSlug = normalizeRouteSlug(slugUrl);

  return (
    !normalizedSlug ||
    normalizedSlug.trim() === "" ||
    normalizedSlug === "undefined" ||
    normalizedSlug === "null"
  );
}

/* =========================================================
   NORMALIZE SUB-SERVICE RESPONSE
========================================================= */

function normalizeSubServiceResponse(res) {
  const responseData = res?.data;

  if (!responseData) {
    return null;
  }

  if (responseData?.success === false) {
    return null;
  }

  const data = responseData?.data || responseData;

  if (!data || typeof data !== "object") {
    return null;
  }

  const subService = data?.subService || data;

  if (!subService || typeof subService !== "object") {
    return null;
  }

  return subService;
}

/* =========================================================
   FIND CITY-SPECIFIC URL FROM SUB-SERVICE DATA
========================================================= */

function getPossibleUrlsFromSubService(item) {
  const urls = [];

  if (item?.linkedSlugUrl) {
    urls.push(item.linkedSlugUrl);
  }

  if (item?.slugUrl) {
    urls.push(item.slugUrl);
  }

  if (item?.slug) {
    urls.push(item.slug);
  }

  if (item?.basicInfo?.slugUrl) {
    urls.push(item.basicInfo.slugUrl);
  }

  const cityUrlCollections = [
    item?.cityUrls,
    item?.citySpecificUrls,
    item?.cityLinks,
    item?.citySpecificLinks,
    item?.urlsByCity,
  ];

  for (const collection of cityUrlCollections) {
    if (!collection) {
      continue;
    }

    if (Array.isArray(collection)) {
      collection.forEach((entry) => {
        if (typeof entry === "string") {
          urls.push(entry);
          return;
        }

        if (!entry || typeof entry !== "object") {
          return;
        }

        const url =
          entry?.url ||
          entry?.linkedSlugUrl ||
          entry?.slugUrl ||
          entry?.path ||
          entry?.href;

        if (url) {
          urls.push(url);
        }
      });
    }

    if (typeof collection === "object" && !Array.isArray(collection)) {
      Object.values(collection).forEach((value) => {
        if (typeof value === "string") {
          urls.push(value);
        }

        if (value && typeof value === "object") {
          const url =
            value?.url ||
            value?.linkedSlugUrl ||
            value?.slugUrl ||
            value?.path ||
            value?.href;

          if (url) {
            urls.push(url);
          }
        }
      });
    }
  }

  return urls;
}

/* =========================================================
   CHECK WHETHER SUB-SERVICE MATCHES CURRENT URL
========================================================= */

function doesSubServiceMatchUrl(item, currentSlug) {
  if (!item || !currentSlug) {
    return false;
  }

  const normalizedCurrentSlug = normalizeLinkedUrl(currentSlug).toLowerCase();

  const possibleUrls = getPossibleUrlsFromSubService(item);

  return possibleUrls.some((url) => {
    const normalizedUrl = normalizeLinkedUrl(url).toLowerCase();

    return normalizedUrl === normalizedCurrentSlug;
  });
}

/* =========================================================
   FETCH PUBLIC SUB-SERVICES (deduped per request)

   Both the sub-service fallback lookup AND the Service view
   need this same list. Without cache(), each call site would
   hit the API separately even within a single request.
========================================================= */

const getPublicSubServices = cache(async function getPublicSubServices() {
  const res = await apiGetPublicSubServices();

  const responseData = res?.data?.data || res?.data || res || [];

  const list = Array.isArray(responseData)
    ? responseData
    : Array.isArray(responseData?.subServices)
    ? responseData.subServices
    : [];

  return Array.isArray(list) ? list : [];
});

/* =========================================================
   FIND SUB-SERVICE FROM PUBLIC LIST
========================================================= */

async function findSubServiceFromPublicList(slugUrl) {
  try {
    const list = await getPublicSubServices();

    if (!Array.isArray(list) || list.length === 0) {
      return null;
    }

    const normalizedSlug = normalizeLinkedUrl(slugUrl).toLowerCase();

    const exactMatch = list.find((item) =>
      doesSubServiceMatchUrl(item, normalizedSlug)
    );

    if (exactMatch) {
      return exactMatch;
    }

    const fallbackMatch = list.find((item) => {
      const itemSlug =
        item?.basicInfo?.slugUrl || item?.slugUrl || item?.slug || "";

      return normalizeLinkedUrl(itemSlug).toLowerCase() === normalizedSlug;
    });

    return fallbackMatch || null;
  } catch (error) {
    console.log(
      "Public sub-service fallback lookup failed:",
      error?.message || error
    );

    return null;
  }
}

/* =========================================================
   GET SUB-SERVICE / PACKAGE DATA (deduped per request)

   generateMetadata() and the page body both need this, so it
   is wrapped in cache() to avoid two full lookups (including
   the public-list fallback) per request.
========================================================= */

const tryGetPackageData = cache(async function tryGetPackageData(slugUrl) {
  if (isInvalidSlug(slugUrl)) {
    return null;
  }

  const normalizedSlug = normalizeRouteSlug(slugUrl);

  try {
    const res = await apiGetSubServiceBySlug(normalizedSlug);

    const data = normalizeSubServiceResponse(res);

    if (data) {
      return {
        ...data,
        linkedSlugUrl: data?.linkedSlugUrl || normalizedSlug,
      };
    }
  } catch (error) {
    console.log(
      `Sub-service slug lookup did not resolve "${normalizedSlug}". Trying public list.`
    );
  }

  const fallbackData = await findSubServiceFromPublicList(normalizedSlug);

  if (fallbackData) {
    console.log("✅ Sub-service found from public list:", normalizedSlug);

    return {
      ...fallbackData,
      linkedSlugUrl: normalizedSlug,
    };
  }

  return null;
});

/* =========================================================
   TEXT HELPERS
========================================================= */

function toTitleCase(str) {
  return String(str || "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/* =========================================================
   ACTIVE CITY LIST (for parsing city out of the slug/title)

   The sub-service records have NO structured city field at
   all — "Bangalore" only exists as plain text inside the
   title and the slug (e.g. "corporate-event-management-
   -bangalore"). So instead of guessing, we pull the REAL,
   currently-active city list from the backend and match the
   end of the slug against it. This keeps city detection
   correct automatically as cities are added/removed in admin,
   instead of a hardcoded list going stale.

   Deduped per request via cache() — generateMetadata() does
   not need this, but the page body may call it alongside
   other work, so this avoids a second hit if anything else
   ever calls it within the same render pass.
========================================================= */

const getActiveCityNames = cache(async function getActiveCityNames() {
  try {
    const res = await apiGetPublicActiveCities();

    const responseData = res?.data?.data || res?.data || res || [];

    const list = Array.isArray(responseData)
      ? responseData
      : Array.isArray(responseData?.cities)
      ? responseData.cities
      : [];

    const names = list
      .map((c) => c?.cityName || c?.name || c?.city || "")
      .map((n) => String(n).trim())
      .filter(Boolean);

    return names;
  } catch (error) {
    console.log(
      "Failed to fetch active cities for breadcrumb:",
      error?.message || error
    );

    return [];
  }
});

/* =========================================================
   FIND A KNOWN CITY NAME INSIDE A SLUG SEGMENT

   Matches the END of the given slug segment against every
   active city name (normalized to hyphen-case). Picks the
   longest match so a multi-word city like "New Delhi" is
   preferred over a shorter partial match like "Delhi" when
   both would technically match.
========================================================= */

function findCityInSlugSegment(slugSegment, cityNames) {
  const normalizedSlug = normalizeLinkedUrl(slugSegment).toLowerCase();

  if (!normalizedSlug || !Array.isArray(cityNames)) {
    return null;
  }

  let best = null;

  for (const cityName of cityNames) {
    const normalizedCity = String(cityName)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-");

    if (!normalizedCity) {
      continue;
    }

    const isMatch =
      normalizedSlug === normalizedCity ||
      normalizedSlug.endsWith(`-${normalizedCity}`);

    if (
      isMatch &&
      (!best || normalizedCity.length > best.normalizedCity.length)
    ) {
      best = {
        label: toTitleCase(cityName),
        href: `/${normalizedCity}`,
        normalizedCity,
      };
    }
  }

  return best ? { label: best.label, href: best.href } : null;
}

/* =========================================================
   EXTRACT CITY

   1. Real data field, if one is ever populated on the backend.
   2. Multi-segment URL (<city>/<subservice>) — first segment.
   3. Single-segment URL — the city name is embedded at the END
      of the slug itself (e.g. "...-bangalore"), so match it
      against the real active-city list.
========================================================= */

function extractCity(packageData, slugUrl, cityNames) {
  const fieldCity =
    packageData?.city ||
    packageData?.cityName ||
    packageData?.basicInfo?.city ||
    packageData?.location?.city ||
    packageData?.serviceCity ||
    null;

  if (fieldCity) {
    return {
      label: toTitleCase(fieldCity),
      href: `/${normalizeLinkedUrl(fieldCity).toLowerCase()}`,
    };
  }

  const parts = (slugUrl || "").split("/").filter(Boolean);

  if (parts.length > 1) {
    const matched = findCityInSlugSegment(parts[0], cityNames);

    if (matched) {
      return matched;
    }

    return {
      label: toTitleCase(parts[0]),
      href: `/${parts[0]}`,
    };
  }

  if (parts.length === 1) {
    const matched = findCityInSlugSegment(parts[0], cityNames);

    if (matched) {
      return matched;
    }
  }

  return null;
}

/* =========================================================
   SERVICE CATEGORIES (matches the header nav)

   The backend's `category` field is not reliable — every
   sub-service record currently returns "GENERAL" regardless
   of what it actually is, and `navigationService` is null.
   So the service/category level is detected by keyword match
   against the sub-service's title, in the SAME order as the
   site's own navigation:

     Event Management | Photography | Makeup Artist | Decoration

   Order matters: more specific categories (Photography,
   Makeup Artist, Decoration) are checked BEFORE the broad
   "Event Management" catch-all, so e.g. "Wedding Photography"
   resolves to Photography, not Event Management (even though
   it contains "wedding").

   If your backend ever starts populating a real category /
   navigationService reference reliably, prefer reading that
   directly instead of this keyword match — see the check at
   the top of extractService().
========================================================= */

const SERVICE_CATEGORIES = [
  {
    label: "Makeup",
    slug: "make-up",
    keywords: ["makeup", "make-up", "make up"],
  },
  {
    label: "Photography",
    slug: "photography",
    keywords: ["photography", "photographer", "photoshoot"],
  },
  {
    label: "Decoration",
    slug: "decoration",
    keywords: ["decoration", "decor"],
  },
  {
    label: "Premium Wedding",
    slug: "premium-wedding",
    keywords: [
      "event management",
      "event planner",
      "wedding",
      "planner",
      "corporate event",
      "annual day",
      "conference",
      "birthday",
      "engagement",
      "party",
      "annaprashan",
    ],
  },
];

function findServiceInText(text) {
  const lower = String(text || "").toLowerCase();

  if (!lower) {
    return null;
  }

  for (const category of SERVICE_CATEGORIES) {
    const matches = category.keywords.some((keyword) =>
      lower.includes(keyword)
    );

    if (matches) {
      // Service pages live at the top level (e.g. "/event-management"),
      // same as the header nav links — NOT nested under the city.
      return {
        label: category.label,
        href: `/${category.slug}`,
      };
    }
  }

  return null;
}

/* =========================================================
   EXTRACT SERVICE (CATEGORY) FROM SUB-SERVICE DATA

   1. A real populated reference field, if the backend ever
      starts providing one reliably (navigationService,
      service, etc. as an object with a name).
   2. Keyword match (see findServiceInText above) against the
      sub-service's title / heading / slug — this is what
      actually runs today, since #1 is always null/"GENERAL".
========================================================= */

function extractService(packageData, slugUrl) {
  if (!packageData) {
    return null;
  }

  const structuredCandidates = [
    packageData?.navigationService,
    packageData?.service,
    packageData?.serviceId,
  ];

  for (const candidate of structuredCandidates) {
    if (candidate && typeof candidate === "object") {
      const name =
        candidate?.name ||
        candidate?.serviceName ||
        candidate?.title ||
        candidate?.basicInfo?.pageTitle;

      const slug =
        candidate?.slugUrl ||
        candidate?.slug ||
        candidate?.basicInfo?.slugUrl;

      if (name) {
        const hrefSlug = slug
          ? normalizeLinkedUrl(slug).toLowerCase()
          : normalizeLinkedUrl(name).toLowerCase();

        // Service pages live at the top level, same as the header nav.
        return {
          label: toTitleCase(name),
          href: `/${hrefSlug}`,
        };
      }
    }
  }

  const textToSearch =
    packageData?.title ||
    packageData?.content?.mainHeading ||
    packageData?.basicInfo?.pageTitle ||
    packageData?.basicInfo?.h1 ||
    slugUrl ||
    "";

  return findServiceInText(textToSearch);
}

/* =========================================================
   BUILD BREADCRUMB ITEMS

   Produces:

   Home > City > Service > Sub-Service

   for sub-service / package pages.

   For normal Service pages (no packageData), falls back to a
   simple trail built from the slug segments, e.g.:

   Home > City > Service

   (Home is added automatically inside <Breadcrumbs />, so it
   is NOT included here.)
========================================================= */

function buildBreadcrumbItems(
  slugUrl,
  packageData,
  overrideLastLabel,
  cityNames
) {
  if (packageData) {
    const items = [];

    const city = extractCity(packageData, slugUrl, cityNames);
    if (city) {
      items.push(city);
    }

    const service = extractService(packageData, slugUrl);
    if (service) {
      items.push(service);
    }

    items.push({
      label: overrideLastLabel || "Details",
      href: `/${normalizeLinkedUrl(slugUrl)}`,
    });

    return items;
  }

  const parts = (slugUrl || "")
    .split("/")
    .map((part) => part.trim())
    .filter(Boolean);

  let pathAcc = "";

  return parts.map((part, index) => {
    pathAcc += `/${part}`;

    const isLast = index === parts.length - 1;

    return {
      label:
        isLast && overrideLastLabel ? overrideLastLabel : toTitleCase(part),
      href: pathAcc,
    };
  });
}

/* =========================================================
   PARENT SERVICE OF A SUB-SERVICE PAGE

   1. The service page whose cards link to this sub-service.
   2. Otherwise, the keyword match on the page title / slug.
========================================================= */

const PARENT_SERVICES = [
  { apiSlug: "make-up", label: "Makeup", href: "/make-up" },
  { apiSlug: "photography", label: "Photography", href: "/photography" },
  { apiSlug: "decoration", label: "Decoration", href: "/decoration" },
  { apiSlug: "event-management", label: "Premium Wedding", href: "/premium-wedding" },
];

const toLinkKey = (value) =>
  String(value || "")
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();

function hasLink(value, target) {
  if (typeof value === "string") return toLinkKey(value) === target;
  if (value && typeof value === "object") {
    return Object.values(value).some((child) => hasLink(child, target));
  }
  return false;
}

async function addParentService(items, slugUrl, title) {
  const target = toLinkKey(slugUrl);
  const isMainPage =
    target === "premium-wedding" ||
    PARENT_SERVICES.some((service) => service.apiSlug === target);

  if (isMainPage || items.length === 0) return items;

  const matches = await Promise.all(
    PARENT_SERVICES.map(async (service) => {
      try {
        const res = await apiGetServicePageBySlugUrl(service.apiSlug);
        const data = res?.data?.data;

        return hasLink(
          [data?.eventPackages?.packages, data?.packages, data?.pricing?.packages, data?.subServices],
          target
        );
      } catch {
        return false;
      }
    })
  );

  const found = PARENT_SERVICES[matches.indexOf(true)];
  const parent = found
    ? { label: found.label, href: found.href }
    : findServiceInText(title || slugUrl);

  if (!parent) return items;

  // Replace any guessed service with the real one, just before the current page
  const menuHrefs = PARENT_SERVICES.map((service) => service.href);
  const before = items.slice(0, -1).filter((item) => !menuHrefs.includes(item.href));

  return [...before, parent, items[items.length - 1]];
}

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({ params }) {
  const resolvedParams = await params;

  const slugUrl = normalizeRouteSlug(resolvedParams?.slugUrl);

  if (isInvalidSlug(slugUrl)) {
    return {};
  }

  const packageData = await tryGetPackageData(slugUrl);

  if (packageData) {
    const title =
      packageData?.seo?.metaTitle ||
      packageData?.basicInfo?.pageTitle ||
      packageData?.basicInfo?.h1 ||
      packageData?.title ||
      packageData?.subServiceName ||
      packageData?.name ||
      "Package";

    const description =
      packageData?.seo?.metaDescription ||
      packageData?.basicInfo?.h1Description ||
      packageData?.description ||
      packageData?.subServiceDescription ||
      "";

    const canonical = resolveCanonicalUrl(packageData?.seo?.canonicalUrl, slugUrl);

    return {
      title,
      description,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description,
        url: canonical,
        images: packageData?.seo?.ogImage
          ? [packageData.seo.ogImage]
          : packageData?.basicInfo?.bannerImage
          ? [packageData.basicInfo.bannerImage]
          : [],
      },
    };
  }

  try {
    const res = await apiGetServicePageBySlugUrl(slugUrl);

    const data = res?.data?.data || null;

    if (!data) {
      return {};
    }

    const canonical = resolveCanonicalUrl(data?.seo?.canonicalUrl, slugUrl);

    const title =
      data?.seo?.metaTitle || data?.basicInfo?.pageTitle || "Phozt";

    return {
      title,
      description: data?.seo?.metaDescription || DEFAULT_DESCRIPTION,
      alternates: {
        canonical,
      },
      openGraph: {
        title,
        description: data?.seo?.metaDescription || DEFAULT_DESCRIPTION,
        url: canonical,
        images: data?.seo?.ogImage ? [data.seo.ogImage] : [],
      },
    };
  } catch (error) {
    console.log("Service metadata fetch error:", error?.message || error);

    return {};
  }
}

/* =========================================================
   PAGE
========================================================= */

export default async function ServicePage({ params }) {
  const resolvedParams = await params;

  const slugUrl = normalizeRouteSlug(resolvedParams?.slugUrl);

  if (isInvalidSlug(slugUrl)) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Page Not Found</h1>

          <p className="mt-3 text-gray-600">
            This service page doesn't exist.
          </p>
        </div>
      </main>
    );
  }

  // tryGetPackageData is cache()-wrapped, so this reuses the exact
  // same result generateMetadata() already fetched for this request.
  const packageData = await tryGetPackageData(slugUrl);

  // TEMPORARY CHECK: remove once the update problem is solved
  console.log("SUBSERVICE CHECK", {
    slugUrl,
    id: packageData?._id,
    images: packageData?.gallery?.images?.length,
    packages: JSON.stringify(packageData?.pricingPackages?.packages),
  });

  if (packageData) {
    const lastLabel =
      packageData?.basicInfo?.pageTitle ||
      packageData?.basicInfo?.h1 ||
      packageData?.title ||
      packageData?.subServiceName ||
      packageData?.name;

    const cityNames = await getActiveCityNames();

    const breadcrumbItems = await addParentService(
      buildBreadcrumbItems(slugUrl, packageData, lastLabel, cityNames),
      slugUrl,
      lastLabel
    );

    return (
      <>
        <Breadcrumbs items={breadcrumbItems} />
        <PackageDetailPage packageData={packageData} />
      </>
    );
  }

  // Independent fetches — run them together instead of one after another.
  const [initialDataResult, subServicesResult, cityNames] = await Promise.all(
    [
      (async () => {
        try {
          const serviceRes = await apiGetServicePageBySlugUrl(slugUrl);

          return serviceRes?.data?.success
            ? serviceRes?.data?.data || null
            : null;
        } catch (error) {
          console.log("Service page fetch error:", error?.message || error);

          return null;
        }
      })(),
      (async () => {
        try {
          return await getPublicSubServices();
        } catch (error) {
          console.log("Sub-services fetch error:", error?.message || error);

          return [];
        }
      })(),
      getActiveCityNames(),
    ]
  );

  const initialData = initialDataResult || buildFallbackData(slugUrl);
  const subServices = subServicesResult || [];

  const breadcrumbItems = await addParentService(
    buildBreadcrumbItems(
      slugUrl,
      null,
      initialData?.basicInfo?.pageTitle,
      cityNames
    ),
    slugUrl,
    initialData?.basicInfo?.pageTitle
  );

  return (
    <>
      <Breadcrumbs items={breadcrumbItems} />
      <Service
        initialData={initialData}
        subServices={subServices}
        slugUrl={slugUrl}
      />
    </>
  );
}