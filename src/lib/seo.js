import UserAPI from "@/helper/api";

export const SITE_URL = "https://phozt.com";
export const SITE_NAME = "Phozt";
export const DEFAULT_TITLE = "Phozt | Hire Photographers, Videographers and Creative Professionals";
export const DEFAULT_DESCRIPTION =
  "Find and hire verified photographers, videographers and creative professionals for weddings, events, pre-wedding shoots, products and more.";
export const DEFAULT_KEYWORDS =
  "photographers, photography services, videographers, wedding photographers, event photographers, Phozt";
export const DEFAULT_OG_IMAGE = "/phozt.png";

export const absoluteUrl = (path = "/") => {
  if (!path) return SITE_URL;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

export const normalizeKeywords = (keywords) => {
  if (!keywords) return DEFAULT_KEYWORDS;
  if (Array.isArray(keywords)) return keywords.filter(Boolean).join(", ");
  return String(keywords);
};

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
    typeof title === "string" ? title : title?.default || title?.absolute || DEFAULT_TITLE;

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
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
};

export const unwrapData = (response) => response?.data?.data || response?.data || null;

export const fetchHomePageForDefaultCity = async () => {
  try {
    const citiesResponse = await UserAPI.get("/cities/active-cities");
    const citiesData = unwrapData(citiesResponse);
    const cities = Array.isArray(citiesData) ? citiesData : citiesData?.cities || [];
    const city = cities.find((item) => item?.active !== false) || cities[0] || null;

    if (!city?._id && !city?.id) {
      return { city: null, data: null };
    }

    const homeResponse = await UserAPI.get(`/pages/location/${city._id || city.id}`);
    const homePayload = unwrapData(homeResponse);

    console.log(homePayload);

    return { city, data: homePayload };
  } catch (error) {
    console.error("Failed to fetch default homepage SEO data:", error?.message || error);
    return { city: null, data: null };
  }
};

export const fetchServicePage = async (slugUrl) => {
  try {
    const response = await UserAPI.get(`/pages/service/slug-url/${slugUrl}?includeDrafts=false`);
    return unwrapData(response);
  } catch (error) {
    console.error("Failed to fetch service page SEO data:", error?.message || error);
    return null;
  }
};

export const fetchVendorPage = async (vendorSlug) => {
  try {
    const response = await UserAPI.get(`/pages/vendor/${vendorSlug}`);
    return unwrapData(response);
  } catch (error) {
    console.error("Failed to fetch vendor SEO data:", error?.message || error);
    return null;
  }
};

export const fetchServiceVendorPage = async (vendorSlug) => {
  try {
    const response = await UserAPI.get(`/pages/service/vendor/${vendorSlug}`);
    return unwrapData(response);
  } catch (error) {
    console.error("Failed to fetch service vendor SEO data:", error?.message || error);
    return null;
  }
};

export const fetchArticle = async (articleId) => {
  try {
    const response = await UserAPI.get(`/articles/${articleId}`);
    return response?.data?.article || unwrapData(response);
  } catch (error) {
    console.error("Failed to fetch article SEO data:", error?.message || error);
    return null;
  }
};
