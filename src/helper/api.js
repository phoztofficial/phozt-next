import axios from "axios";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://phozt.com/api";

const UserAPI = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false,
});

// Development Debugging
if (process.env.NODE_ENV === "development") {
  console.log("BASE_URL =", BASE_URL);
  console.log("Axios BaseURL =", UserAPI.defaults.baseURL);
  console.log("NEXT_PUBLIC_API_URL =", process.env.NEXT_PUBLIC_API_URL);
}

// -------------------------
// REQUEST LOGGER
// -------------------------
UserAPI.interceptors.request.use(
  (config) => {
    console.log(
      `➡️ ${config.method?.toUpperCase()} ${config.baseURL || ""}${config.url || ""}`
    );
    return config;
  },
  (error) => Promise.reject(error)
);

// -------------------------
// RESPONSE LOGGER
// -------------------------
UserAPI.interceptors.response.use(
  (response) => {
    console.log(`✅ ${response.status} ${response.config.url}`, response.data);
    return response;
  },
  (error) => {
    const requestUrl = (error?.config?.baseURL || "") + (error?.config?.url || "");
    console.error("❌ API ERROR", {
      url: requestUrl,
      status: error?.response?.status || "NETWORK/SERVER ERROR",
      data: error?.response?.data || error?.message,
    });
    return Promise.reject(error);
  }
);

// =====================================================
// PUBLIC NAVIGATION
// =====================================================
let navigationCache = null;
let navigationCachePromise = null;

export const apiGetPublicNavigation = () =>
  UserAPI.get("/navigation/navigation-full");

export const apiGetPublicNavigationCached = async () => {
  if (navigationCache) return navigationCache;
  if (!navigationCachePromise) {
    navigationCachePromise = apiGetPublicNavigation()
      .then((response) => {
        navigationCache = response;
        return response;
      })
      .finally(() => {
        navigationCachePromise = null;
      });
  }
  return navigationCachePromise;
};

// =====================================================
// CITY ENDPOINTS
// =====================================================
export const apiGetPublicActiveCities = () =>
  UserAPI.get("/cities/active-cities");

export const apiGetCitiesByPinCode = (pinCode = "") =>
  UserAPI.get(`/cities/cities-by-pincode/${encodeURIComponent(pinCode)}`);

export const apiSearchCities = (query = "") =>
  UserAPI.get(`/cities/search-public?query=${encodeURIComponent(query)}`);

export const apiGetCityById = (cityId = "") =>
  UserAPI.get(`/cities/public-city/${encodeURIComponent(cityId)}`);

export const apiGetAreasByCity = (cityId = "") =>
  UserAPI.get(`/cities/public-city/${encodeURIComponent(cityId)}/areas`);

export const apiGetCitiesWithPagination = (page = 1, limit = 10) =>
  UserAPI.get(`/cities/cities-paginated?page=${page}&limit=${limit}`);

export const apiGetCityStatistics = () =>
  UserAPI.get("/cities/city-statistics");

// =====================================================
// HEADER FOOTER
// =====================================================
export const apiGetPublicHeader = () => UserAPI.get("/header/header");

export const apiGetPublicPrimaryFooter = () =>
  UserAPI.get("/footer/get-primary-footer");

export const apiGetPublicSecondaryFooters = () =>
  UserAPI.get("/footer/get-secondary-footer");

// =====================================================
// HOME PAGE
// =====================================================
export const apiGetHomePageBySlug = (slug = "") =>
  UserAPI.get(`/pages/slug/${encodeURIComponent(slug)}`);

export const apiGetHomePageByLocation = (cityId = "") =>
  UserAPI.get(`/pages/location/${encodeURIComponent(cityId)}`);

export const apiGetActiveHomePages = (page = 1, limit = 10) =>
  UserAPI.get(`/pages/active?page=${page}&limit=${limit}`);

export const apiSearchHomePages = (query = "", page = 1, limit = 10) =>
  UserAPI.get(
    `/pages/search?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );

// =====================================================
// VENDOR
// =====================================================
export const apiTrackVendorView = (vendorId = "") =>
  UserAPI.post(`/vendor/${encodeURIComponent(vendorId)}/view`);

export const apiGetPublicVendorProfile = (vendorId = "") =>
  UserAPI.get(`/vendor/public-profile/${encodeURIComponent(vendorId)}`);

export const apiGetPublicVendorPortfolio = (vendorId = "") =>
  UserAPI.get(`/vendor/public-portfolio/${encodeURIComponent(vendorId)}`);

export const apiGetVendorsByServiceAndCity = (
  service = "",
  city = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/vendor/by-service-city?service=${encodeURIComponent(
      service
    )}&city=${encodeURIComponent(city)}&page=${page}&limit=${limit}`
  );

export const apiSearchVendors = (query = "", page = 1, limit = 10) =>
  UserAPI.get(
    `/vendor/search?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );

export const apiGetTopRatedVendors = (limit = 10) =>
  UserAPI.get(`/vendor/top-rated?limit=${limit}`);

export const apiGetVendorDetails = (vendorSlug = "") =>
  UserAPI.get(`/vendor/details/${encodeURIComponent(vendorSlug)}`);

// =====================================================
// LEADS
// =====================================================
export const apiSubmitLeadRequest = (data = {}) =>
  UserAPI.post("/leads/submit", data);

export const apiCreatePublicLead = (data = {}) =>
  UserAPI.post("/public/public-lead", data);

// =====================================================
// SERVICES
// =====================================================
export const apiGetAllServices = () => UserAPI.get("/services/all");

export const apiGetServiceById = (id = "") =>
  UserAPI.get(`/services/${encodeURIComponent(id)}`);

export const apiGetServiceBySlug = (slug = "") =>
  UserAPI.get(`/services/slug/${encodeURIComponent(slug)}`);

export const apiGetSubservicesByService = (serviceId = "") =>
  UserAPI.get(`/services/${encodeURIComponent(serviceId)}/subservices`);

export const apiGetPopularServices = (limit = 8) =>
  UserAPI.get(`/services/popular?limit=${limit}`);

// =====================================================
// REVIEWS
// =====================================================
export const apiGetAllReviews = (page = 1, limit = 10) =>
  UserAPI.get(`/reviews/all?page=${page}&limit=${limit}`);

export const apiGetReviewsByService = (serviceId = "", page = 1, limit = 10) =>
  UserAPI.get(
    `/reviews/service/${encodeURIComponent(serviceId)}?page=${page}&limit=${limit}`
  );

export const apiGetFeaturedReviews = (limit = 5) =>
  UserAPI.get(`/reviews/featured?limit=${limit}`);

export const apiSubmitReview = (data = {}) =>
  UserAPI.post("/reviews/submit", data);

// =====================================================
// BLOG / ARTICLES
// =====================================================
export const apiGetAllBlogPosts = (page = 1, limit = 10) =>
  UserAPI.get(`/blog/posts?page=${page}&limit=${limit}`);

export const apiGetBlogPostBySlug = (slug = "") =>
  UserAPI.get(`/blog/posts/slug/${encodeURIComponent(slug)}`);

export const apiGetBlogCategories = () => UserAPI.get("/blog/categories");

export const apiSearchBlogPosts = (query = "", page = 1, limit = 10) =>
  UserAPI.get(
    `/blog/search?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );

// =====================================================
// PUBLIC SERVICE PAGE ENDPOINTS
// =====================================================
export const apiGetServicePageBySlugUrl = async (slugUrl = "") => {
  if (!slugUrl) {
    throw new Error("Slug URL is required");
  }
  return UserAPI.get(`/servicepages/slug/${encodeURIComponent(slugUrl)}`);
};

export const apiGetSubServicesByNavigation = (navigationId = "") =>
  UserAPI.get(
    `/navigation/subservice-navigation/${encodeURIComponent(navigationId)}`
  );

export const apiGetServicePageBySlug = (slug = "") =>
  UserAPI.get(`/pages/service/slug/${encodeURIComponent(slug)}`);

export const apiGetServicePageByLocation = (cityId = "") =>
  UserAPI.get(`/pages/service/location/${encodeURIComponent(cityId)}`);

export const apiGetAllServicePages = (page = 1, limit = 10, filters = {}) => {
  const params = new URLSearchParams({
    page,
    limit,
    ...filters,
  });
  return UserAPI.get(`/pages/service/all?${params.toString()}`);
};

export const apiGetServicePageById = (id = "") =>
  UserAPI.get(`/pages/service/${encodeURIComponent(id)}`);

export const apiSearchServicePages = (query = "", page = 1, limit = 10) =>
  UserAPI.get(
    `/pages/service/search?query=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );

export const apiGetFeaturedServicePages = (limit = 5) =>
  UserAPI.get(`/pages/service/featured?limit=${limit}`);

export const apiGetRelatedServicePages = (servicePageId = "", limit = 3) =>
  UserAPI.get(
    `/pages/service/related/${encodeURIComponent(servicePageId)}?limit=${limit}`
  );

// =====================================================
// EVENTS
// =====================================================
export const apiGetAllEvents = () => UserAPI.get("/pages/events");

export const apiGetEventById = (eventId = "") =>
  UserAPI.get(`/pages/events/${encodeURIComponent(eventId)}`);

// =====================================================
// ARTICLES
// =====================================================
export const apiGetAllArticles = (params = {}) =>
  UserAPI.get("/articles", { params });

export const apiGetPublicArticles = (params = {}) =>
  UserAPI.get("/articles/public", { params });

export const apiGetSingleArticle = (articleId = "") =>
  UserAPI.get(`/articles/${encodeURIComponent(articleId)}`);

export const apiAddArticleView = (id = "") =>
  UserAPI.post(`/articles/${encodeURIComponent(id)}/view`);

// =====================================================
// AUTH
// =====================================================
export const apiUserRegister = (data = {}) => UserAPI.post("/auth/register", data);

export const apiUserLogin = (data = {}) => UserAPI.post("/auth/login", data);

export const apiForgotPassword = (email = "") =>
  UserAPI.post("/auth/forgot-password", { email });

export const apiResetPassword = (token = "", newPassword = "") =>
  UserAPI.post("/auth/reset-password", { token, newPassword });

// =====================================================
// OTP
// =====================================================
export const apiSendOTP = (phoneNumber = "") =>
  UserAPI.post("/admin/send-otp", { phoneNumber });

export const apiResendOTP = (phoneNumber = "") =>
  UserAPI.post("/admin/resend-otp", { phoneNumber });

export const apiVerifyOTP = (phoneNumber = "", otp = "") => {
  return UserAPI.post("/admin/verify-otp", { phoneNumber, otp });
};

export const apiCheckVerificationStatus = (phoneNumber = "") =>
  UserAPI.get(`/admin/verification-status/${encodeURIComponent(phoneNumber)}`);

// =====================================================
// CITY DETECTION
// =====================================================
export const apiDetectUserCity = () => UserAPI.get("/cities/detect-user-city");

export const apiDetectCity = (cityName = "") =>
  UserAPI.post("/cities/detect-city", { cityName });

// =====================================================
// COURSE & MENTOR
// =====================================================
export const apiGetCourses = () => UserAPI.get("/course");

export const apiGetMentors = () => UserAPI.get("/mentor");

// =====================================================
// SUB SERVICES
// =====================================================
export async function apiGetPublicSubServices() {
  const res = await fetch(`${BASE_URL}/navigation/subservice-get-all`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch sub services");
  }

  const json = await res.json();
  return json.data || [];
}

// =====================================================
// EXPORT DEFAULT
// =====================================================
export default UserAPI;