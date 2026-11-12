import { cache } from "react";
import UserAPI from "@/helper/api";

// =====================================================
// CONSTANTS & DEFAULTS
// =====================================================

export const SITE_URL = "https://phozt.com";
export const SITE_NAME = "Phozt";

export const siteConfig = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://phozt.com",
};

export const DEFAULT_TITLE =
  "Phozt | Hire Photographers, Videographers and Creative Professionals";

export const DEFAULT_DESCRIPTION =
  "Find and hire verified photographers, videographers and creative professionals for weddings, events, pre-wedding shoots, products and more.";

export const DEFAULT_KEYWORDS =
  "photographers, photography services, videographers, wedding photographers, event photographers, Phozt";

export const DEFAULT_OG_IMAGE = "/phozt.png";

// =====================================================
// UTILITY HELPERS
// =====================================================

export const absoluteUrl = (path = "/") => {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

export const normalizeKeywords = (keywords) => {
  if (!keywords) return DEFAULT_KEYWORDS;
  if (Array.isArray(keywords)) {
    return keywords.filter(Boolean).join(", ");
  }
  return String(keywords);
};

export const unwrapData = (response) => {
  return response?.data?.data || response?.data || null;
};

// =====================================================
// NEXT.JS METADATA CREATOR
// =====================================================

export const createMetadata = ({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  type = "website",
  noIndex = false,
} = {}) => {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  const socialTitle =
    typeof title === "string"
      ? title
      : title?.default || title?.absolute || DEFAULT_TITLE;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: normalizeKeywords(keywords),
    alternates: {
      canonical: url,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
};

// =====================================================
// DATA FETCHERS
// =====================================================

/**
 * Fetches default city homepage data with fallback slug fetching
 */
export const fetchHomePageForDefaultCity = cache(async () => {
  let city = null;
  try {
    const citiesResponse = await UserAPI.get("/cities/active-cities");
    const citiesData = unwrapData(citiesResponse);

    const list = citiesData?.cities ?? citiesData;
    const cities = Array.isArray(list) ? list.filter(Boolean) : [];

    city = cities.find((item) => item.active !== false) || cities[0] || null;

    // 1. Try location-based homepage first
    if (city?._id || city?.id) {
      try {
        const locationId = city._id || city.id;
        const homeResponse = await UserAPI.get(`/pages/location/${locationId}`);
        const homeData = unwrapData(homeResponse);

        if (homeData && homeData.hasHomepage !== false && homeData.basicInfo) {
          return { city, data: homeData };
        }
      } catch {
        // The API client logs the failure. Continue to the default homepage.
      }
    }

    // 2. Fetch default homepage summary
    const defaultHomeResponse = await UserAPI.get("/pages/all");
    const defaultData = unwrapData(defaultHomeResponse);

    const homepageSummary =
      defaultData?.homepages?.[0] ||
      defaultData?.homePages?.[0] ||
      defaultData?.[0] ||
      null;

    const slug = homepageSummary?.basicInfo?.slugUrl;

    // Fetch full page details using slug if summary returned
    if (slug) {
      try {
        const fullHomeResponse = await UserAPI.get(`/pages/slug/${slug}`);
        const fullData = unwrapData(fullHomeResponse);

        if (fullData?.basicInfo) {
          return { city, data: fullData };
        }
      } catch (fullFetchError) {
        console.error(
          "Failed to fetch full homepage by slug:",
          fullFetchError?.message
        );
      }
    }

    return { city, data: homepageSummary?.basicInfo ? homepageSummary : null };
  } catch (error) {
    console.error("Homepage fetch failed:", {
      message: error?.message,
      status: error?.response?.status,
      url: `${error?.config?.baseURL || ""}${error?.config?.url || ""}`,
    });
    return { city, data: null };
  }
});

/**
 * Fetches Service Page content by Slug
 */
export const fetchServicePage = async (slugUrl) => {
  if (!slugUrl) return null;
  try {
    const response = await UserAPI.get(
      `/pages/service/slug-url/${slugUrl}?includeDrafts=false`
    );
    return unwrapData(response);
  } catch (error) {
    console.error("Failed service SEO fetch:", error?.message);
    return null;
  }
};

/**
 * Fetches Vendor Page details by Vendor Slug
 */
export const fetchVendorPage = async (vendorSlug) => {
  if (!vendorSlug) return null;
  try {
    const response = await UserAPI.get(`/pages/vendor/${vendorSlug}`);
    return unwrapData(response);
  } catch (error) {
    console.error("Failed vendor SEO fetch:", error?.message);
    return null;
  }
};

/**
 * Fetches Service Vendor Page details
 */
export const fetchServiceVendorPage = async (vendorSlug) => {
  if (!vendorSlug) return null;
  try {
    const response = await UserAPI.get(`/pages/service/vendor/${vendorSlug}`);
    return unwrapData(response);
  } catch (error) {
    console.error("Failed service vendor SEO fetch:", error?.message);
    return null;
  }
};

/**
 * Fetches Article details by ID
 */
export const fetchArticle = async (articleId) => {
  if (!articleId) return null;
  try {
    const response = await UserAPI.get(`/articles/${articleId}`);
    return response?.data?.article || unwrapData(response);
  } catch (error) {
    console.error("Failed article SEO fetch:", error?.message);
    return null;
  }
};
