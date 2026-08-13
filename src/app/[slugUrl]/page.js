// [CLIENT]
// src/app/[...slugUrl]/page.js

import {
  apiGetServicePageBySlugUrl,
  apiGetPublicSubServices,
  apiGetSubServiceBySlug,
} from "@/helper/api";

import Service from "@/views/Service";
import PackageDetailPage from "@/components/PackageDetailPage";

export const revalidate = 60;

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://phozt.com";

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

   Example:

   ["bangalore", "wedding-photography"]

   becomes:

   "bangalore/wedding-photography"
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
    return slugUrl
      .trim()
      .replace(/^\/+|\/+$/g, "");
  }

  return "";
}

/* =========================================================
   NORMALIZE ADMIN LINKED URL

   Admin can enter:

   https://www.phozt.com/bangalore/wedding-photography

   OR

   https://phozt.com/bangalore/wedding-photography

   OR

   /bangalore/wedding-photography

   OR

   bangalore/wedding-photography

   Everything becomes:

   bangalore/wedding-photography
========================================================= */

function normalizeLinkedUrl(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  let value = url.trim();

  // Remove complete Phozt domain
  value = value.replace(
    /^https?:\/\/(www\.)?phozt\.com/i,
    ""
  );

  // Remove query string
  value = value.split("?")[0];

  // Remove hash
  value = value.split("#")[0];

  // Remove leading/trailing slashes
  value = value.replace(/^\/+|\/+$/g, "");

  return value;
}

/* =========================================================
   BUILD FULL URL

   Input:

   bangalore/wedding-photography

   Output:

   https://phozt.com/bangalore/wedding-photography
========================================================= */

function buildFullUrl(url) {
  const normalized = normalizeLinkedUrl(url);

  if (!normalized) {
    return BASE_URL;
  }

  return `${BASE_URL}/${normalized}`;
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

  /*
    Supported response shapes:

    1.
    {
      success: true,
      data: { ...subService }
    }

    2.
    {
      data: { ...subService }
    }

    3.
    {
      ...subService
    }
  */

  if (responseData?.success === false) {
    return null;
  }

  const data =
    responseData?.data || responseData;

  if (!data || typeof data !== "object") {
    return null;
  }

  /*
    Some controllers may return:

    {
      success: true,
      data: {
        subService: {...}
      }
    }
  */

  const subService =
    data?.subService || data;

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

  /*
    Main linked URL
  */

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

  /*
    City-specific URL structures

    Supports possible structures such as:

    cityUrls: [
      {
        city: "Bangalore",
        url: "bangalore/wedding-photography"
      }
    ]

    OR

    cityUrls: {
      Bangalore: "bangalore/wedding-photography"
    }

    OR

    citySpecificUrls: [...]
  */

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

    /*
      Array format
    */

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

    /*
      Object format

      {
        Bangalore: "...",
        Mumbai: "..."
      }
    */

    if (
      typeof collection === "object" &&
      !Array.isArray(collection)
    ) {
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

function doesSubServiceMatchUrl(
  item,
  currentSlug
) {
  if (!item || !currentSlug) {
    return false;
  }

  const normalizedCurrentSlug =
    normalizeLinkedUrl(currentSlug)
      .toLowerCase();

  const possibleUrls =
    getPossibleUrlsFromSubService(item);

  return possibleUrls.some((url) => {
    const normalizedUrl =
      normalizeLinkedUrl(url)
        .toLowerCase();

    return (
      normalizedUrl ===
      normalizedCurrentSlug
    );
  });
}

/* =========================================================
   FIND SUB-SERVICE FROM PUBLIC LIST

   This is especially important for:

   /bangalore/wedding-photography

   /mumbai/wedding-photography

   etc.
========================================================= */

async function findSubServiceFromPublicList(
  slugUrl
) {
  try {
    const res =
      await apiGetPublicSubServices();

    const responseData =
      res?.data?.data ||
      res?.data ||
      res ||
      [];

    const list =
      Array.isArray(responseData)
        ? responseData
        : Array.isArray(
            responseData?.subServices
          )
        ? responseData.subServices
        : [];

    if (
      !Array.isArray(list) ||
      list.length === 0
    ) {
      return null;
    }

    const normalizedSlug =
      normalizeLinkedUrl(slugUrl)
        .toLowerCase();

    /*
      First try exact URL match.

      This handles city-specific URLs.
    */

    const exactMatch =
      list.find((item) =>
        doesSubServiceMatchUrl(
          item,
          normalizedSlug
        )
      );

    if (exactMatch) {
      return exactMatch;
    }

    /*
      Fallback to normal slug matching.
    */

    const fallbackMatch =
      list.find((item) => {
        const itemSlug =
          item?.basicInfo?.slugUrl ||
          item?.slugUrl ||
          item?.slug ||
          "";

        return (
          normalizeLinkedUrl(itemSlug)
            .toLowerCase() ===
          normalizedSlug
        );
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
   GET SUB-SERVICE / PACKAGE DATA
========================================================= */

async function tryGetPackageData(
  slugUrl
) {
  if (isInvalidSlug(slugUrl)) {
    return null;
  }

  const normalizedSlug =
    normalizeRouteSlug(slugUrl);

  /* -------------------------------------------------------
     STEP 1:
     Try dedicated slug endpoint
  ------------------------------------------------------- */

  try {
    const res =
      await apiGetSubServiceBySlug(
        normalizedSlug
      );

    const data =
      normalizeSubServiceResponse(res);

    if (data) {
      /*
        Make sure the requested city-specific
        URL is preserved.
      */

      return {
        ...data,

        linkedSlugUrl:
          data?.linkedSlugUrl ||
          normalizedSlug,
      };
    }
  } catch (error) {
    console.log(
      `Sub-service slug lookup did not resolve "${normalizedSlug}". Trying public list.`
    );
  }

  /* -------------------------------------------------------
     STEP 2:
     Fallback to public sub-services API
  ------------------------------------------------------- */

  const fallbackData =
    await findSubServiceFromPublicList(
      normalizedSlug
    );

  if (fallbackData) {
    console.log(
      "✅ Sub-service found from public list:",
      normalizedSlug
    );

    return {
      ...fallbackData,

      linkedSlugUrl:
        normalizedSlug,
    };
  }

  return null;
}

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({
  params,
}) {
  const resolvedParams =
    await params;

  const slugUrl =
    normalizeRouteSlug(
      resolvedParams?.slugUrl
    );

  if (isInvalidSlug(slugUrl)) {
    return {};
  }

  /* -------------------------------------------------------
     FIRST:
     Check whether this is a Sub-Service page.
  ------------------------------------------------------- */

  const packageData =
    await tryGetPackageData(slugUrl);

  if (packageData) {
    const title =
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

    const canonical =
      packageData?.seo?.canonicalUrl ||
      buildFullUrl(slugUrl);

    return {
      title: `${title} | Phozt`,

      description,

      alternates: {
        canonical,
      },

      openGraph: {
        title: `${title} | Phozt`,

        description,

        url: canonical,

        images:
          packageData?.seo?.ogImage
            ? [packageData.seo.ogImage]
            : packageData?.basicInfo
                ?.bannerImage
            ? [
                packageData.basicInfo
                  .bannerImage,
              ]
            : [],
      },
    };
  }

  /* -------------------------------------------------------
     SECOND:
     Check normal Service Page.
  ------------------------------------------------------- */

  try {
    /*
      Normal service pages are expected
      to use their normal single slug.

      Example:

      /wedding-photography
    */

    const res =
      await apiGetServicePageBySlugUrl(
        slugUrl
      );

    const data =
      res?.data?.data || null;

    if (!data) {
      return {};
    }

    const canonical =
      data?.seo?.canonicalUrl ||
      buildFullUrl(slugUrl);

    return {
      title:
        data?.seo?.metaTitle ||
        data?.basicInfo?.pageTitle ||
        "Phozt",

      description:
        data?.seo?.metaDescription ||
        DEFAULT_DESCRIPTION,

      alternates: {
        canonical,
      },

      openGraph: {
        title:
          data?.seo?.metaTitle ||
          data?.basicInfo?.pageTitle ||
          "Phozt",

        description:
          data?.seo?.metaDescription ||
          DEFAULT_DESCRIPTION,

        url: canonical,

        images:
          data?.seo?.ogImage
            ? [data.seo.ogImage]
            : [],
      },
    };
  } catch (error) {
    console.log(
      "Service metadata fetch error:",
      error?.message || error
    );

    return {};
  }
}

/* =========================================================
   PAGE
========================================================= */

export default async function ServicePage({
  params,
}) {
  const resolvedParams =
    await params;

  /*
    Because this is now:

    [...slugUrl]

    Next.js gives:

    ["bangalore", "wedding-photography"]

    Convert it to:

    "bangalore/wedding-photography"
  */

  const slugUrl =
    normalizeRouteSlug(
      resolvedParams?.slugUrl
    );

  /* -------------------------------------------------------
     INVALID SLUG
  ------------------------------------------------------- */

  if (isInvalidSlug(slugUrl)) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Page Not Found
          </h1>

          <p className="mt-3 text-gray-600">
            This service page doesn't exist.
          </p>
        </div>
      </main>
    );
  }

  /* -------------------------------------------------------
     STEP 1:
     CHECK SUB-SERVICE FIRST
  ------------------------------------------------------- */

  const packageData =
    await tryGetPackageData(slugUrl);

  /*
    IMPORTANT:

    If this URL belongs to a Sub-Service,
    render ONLY PackageDetailPage.

    Example:

    /bangalore/wedding-photography

    will render:

    PackageDetailPage
  */

  if (packageData) {
    return (
      <PackageDetailPage
        packageData={packageData}
      />
    );
  }

  /* -------------------------------------------------------
     STEP 2:
     NORMAL SERVICE PAGE
  ------------------------------------------------------- */

  let initialData = null;
  let subServices = [];

  /* -------------------------------------------------------
     Fetch normal Service Page
  ------------------------------------------------------- */

  try {
    const serviceRes =
      await apiGetServicePageBySlugUrl(
        slugUrl
      );

    if (serviceRes?.data?.success) {
      initialData =
        serviceRes?.data?.data ||
        null;
    }
  } catch (error) {
    console.log(
      "Service page fetch error:",
      error?.message || error
    );
  }

  /* -------------------------------------------------------
     Fetch all sub-services ONLY for
     normal Service page
  ------------------------------------------------------- */

  try {
    const subServiceRes =
      await apiGetPublicSubServices();

    const responseData =
      subServiceRes?.data?.data ||
      subServiceRes?.data ||
      subServiceRes ||
      [];

    subServices =
      Array.isArray(responseData)
        ? responseData
        : Array.isArray(
            responseData?.subServices
          )
        ? responseData.subServices
        : [];
  } catch (error) {
    console.log(
      "Sub-services fetch error:",
      error?.message || error
    );

    subServices = [];
  }

  /* -------------------------------------------------------
     TEMPORARY FALLBACK
  ------------------------------------------------------- */

  if (!initialData) {
    initialData =
      buildFallbackData(slugUrl);
  }

  /* -------------------------------------------------------
     NORMAL SERVICE PAGE
  ------------------------------------------------------- */

  return (
    <Service
      initialData={initialData}
      subServices={subServices}
      slugUrl={slugUrl}
    />
  );
}