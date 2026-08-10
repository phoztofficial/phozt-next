// [CLIENT] src/app/[slugUrl]/page.js

import {
  apiGetServicePageBySlugUrl,
  apiGetPublicSubServices,
  apiGetPackageBySlugUrl, // <-- add this to @/helper/api if it doesn't exist yet;
                          //     should hit GET /api/packages/[slug] (or your
                          //     equivalent) and return { success, data }
} from "@/helper/api";

import Service from "@/views/Service";
import PackageDetailPage from "@/components/PackageDetailPage";
// ^ adjust this import path to wherever file 1 (PackageDetailPage) lives

// Temporary fallback so the page renders while your backend
// has no real servicepages data yet. Remove this once real
// data exists in the database for every slug you link to.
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

// A slug is invalid if it's missing, the literal string "undefined"/"null"
// (which happens when a link is built from a missing field, e.g.
// `/${item.slugUrl}` where item.slugUrl was undefined), or empty.
function isInvalidSlug(slugUrl) {
  return !slugUrl || slugUrl === "undefined" || slugUrl === "null";
}

// Tries to resolve the slug as an event package first.
// Returns the package data on success, or null if this slug
// isn't an event package (so the caller can fall back to the
// regular service-page lookup).
async function tryGetPackageData(slugUrl) {
  try {
    const res = await apiGetPackageBySlugUrl(slugUrl);

    if (res?.data?.success && res.data?.data) {
      return res.data.data;
    }

    return null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slugUrl } = await params;

  if (isInvalidSlug(slugUrl)) {
    return {};
  }

  const BASE_URL = "https://www.phozt.com";

  // Check event-package first
  const packageData = await tryGetPackageData(slugUrl);

  if (packageData) {
    const title =
      packageData?.title ||
      packageData?.subServiceName ||
      packageData?.name ||
      "Package";

    const description =
      packageData?.description ||
      packageData?.subServiceDescription ||
      "";

    return {
      title: `${title} | Phozt`,
      description,
      alternates: {
        canonical: `${BASE_URL}/${slugUrl}`,
      },
    };
  }

  // Fall back to service-page metadata
  try {
    const res = await apiGetServicePageBySlugUrl(slugUrl);
    const data = res.data?.data;

    if (!data) return {};

    return {
      title: data?.seo?.metaTitle || data?.basicInfo?.pageTitle,
      description: data?.seo?.metaDescription,
      alternates: {
        canonical: `${BASE_URL}/${slugUrl}`,
      },
    };
  } catch {
    return {};
  }
}

export default async function ServicePage({ params }) {
  const { slugUrl } = await params;

  if (isInvalidSlug(slugUrl)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
          <p className="text-gray-500">This service page doesn't exist.</p>
        </div>
      </div>
    );
  }

  // 1. Check whether this slug belongs to an event package.
  //    If so, render PackageDetailPage and skip the service-page logic entirely.
 const packageData = await tryGetPackageData(slugUrl);

if (packageData) {
  return (
    <PackageDetailPage
      packageData={packageData}
    />
  );
}

  // 2. Otherwise, fall back to the existing service-page logic.
  let initialData = null;
  let subServices = [];

  try {
    const serviceRes = await apiGetServicePageBySlugUrl(slugUrl);

    if (serviceRes.data?.success) {
      initialData = serviceRes.data?.data || null;
    }
  } catch (err) {
    console.log("Service page fetch error", err);
  }

  try {
    const subServiceRes = await apiGetPublicSubServices();
    subServices = subServiceRes || [];
  } catch (err) {
    console.log("Sub services fetch error", err);
  }

  // Use fallback content instead of 404'ing while the backend
  // has no real service page yet. Once real data exists for
  // this slug, initialData above will be populated and this
  // branch is skipped automatically.
  if (!initialData) {
    initialData = buildFallbackData(slugUrl);
  }

  return (
    <Service
      slugUrl={slugUrl}
      initialData={initialData}
      subServices={subServices}
    />
  );
}

export const revalidate = 60;