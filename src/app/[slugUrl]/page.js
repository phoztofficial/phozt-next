
// [CLIENT] src/app/[slugUrl]/page.js

import {
  apiGetServicePageBySlugUrl,
  apiGetPublicSubServices,
  apiGetSubServiceBySlug,
} from "@/helper/api";

import Service from "@/views/Service";
import PackageDetailPage from "@/components/PackageDetailPage";

export const revalidate = 60;

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.phozt.com";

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
   VALIDATE SLUG
========================================================= */

function isInvalidSlug(slugUrl) {
  return (
    !slugUrl ||
    typeof slugUrl !== "string" ||
    slugUrl.trim() === "" ||
    slugUrl === "undefined" ||
    slugUrl === "null"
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

  const data = responseData?.data || responseData;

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

  const subService = data?.subService || data;

  if (!subService || typeof subService !== "object") {
    return null;
  }

  return subService;
}

/* =========================================================
   FIND SUB-SERVICE FROM PUBLIC LIST

   Fallback if:
   /subservice-by-slug/:slugUrl
   returns 404
========================================================= */

async function findSubServiceFromPublicList(slugUrl) {
  try {
    const res = await apiGetPublicSubServices();

    const responseData =
      res?.data?.data ||
      res?.data ||
      res ||
      [];

    const list = Array.isArray(responseData)
      ? responseData
      : Array.isArray(responseData?.subServices)
        ? responseData.subServices
        : [];

    if (!Array.isArray(list) || list.length === 0) {
      return null;
    }

    const normalizedSlug = String(slugUrl)
      .trim()
      .toLowerCase();

    return (
      list.find((item) => {
        const itemSlug =
          item?.basicInfo?.slugUrl ||
          item?.slugUrl ||
          item?.slug ||
          "";

        return (
          String(itemSlug)
            .trim()
            .toLowerCase() === normalizedSlug
        );
      }) || null
    );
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

async function tryGetPackageData(slugUrl) {
  if (isInvalidSlug(slugUrl)) {
    return null;
  }

  /*
   STEP 1:
   Try dedicated slug endpoint first.
  */

  try {
    const res = await apiGetSubServiceBySlug(slugUrl);

    const data = normalizeSubServiceResponse(res);

    if (data) {
      console.log(
        "✅ Sub-service found by slug:",
        slugUrl
      );

      return data;
    }
  } catch (error) {
    console.log(
      `Sub-service slug lookup did not resolve "${slugUrl}". Trying public list.`
    );
  }

  /*
   STEP 2:
   Fallback to public sub-services API.
  */

  const fallbackData =
    await findSubServiceFromPublicList(slugUrl);

  if (fallbackData) {
    console.log(
      "✅ Sub-service found from public list:",
      slugUrl
    );

    return fallbackData;
  }

  return null;
}

/* =========================================================
   METADATA
========================================================= */

export async function generateMetadata({ params }) {
  const { slugUrl } = await params;

  if (isInvalidSlug(slugUrl)) {
    return {};
  }

  /*
   FIRST:
   Check whether this is a Sub-Service page.
  */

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
      `${BASE_URL}/${slugUrl}`;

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
        images: packageData?.seo?.ogImage
          ? [packageData.seo.ogImage]
          : packageData?.basicInfo?.bannerImage
            ? [packageData.basicInfo.bannerImage]
            : [],
      },
    };
  }

  /*
   SECOND:
   Check normal Service Page.
  */

  try {
    const res =
      await apiGetServicePageBySlugUrl(slugUrl);

    const data =
      res?.data?.data || null;

    if (!data) {
      return {};
    }

    const canonical =
      data?.seo?.canonicalUrl ||
      `${BASE_URL}/${slugUrl}`;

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

        images: data?.seo?.ogImage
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

export default async function ServicePage({ params }) {
  const { slugUrl } = await params;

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

   If this slug belongs to a Sub-Service,
   render ONLY PackageDetailPage.

   Do NOT render Service.

   Therefore Service-specific components such as
   OtherServices will NOT appear here.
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

  /*
   Fetch normal Service Page.
  */

  try {
    const serviceRes =
      await apiGetServicePageBySlugUrl(slugUrl);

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

  /*
   Fetch all sub-services ONLY for
   the normal Service page.
  */

  try {
    const subServiceRes =
      await apiGetPublicSubServices();

    const responseData =
      subServiceRes?.data?.data ||
      subServiceRes?.data ||
      subServiceRes ||
      [];

    subServices = Array.isArray(responseData)
      ? responseData
      : Array.isArray(responseData?.subServices)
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

