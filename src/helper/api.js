
import axios from "axios";

/* =========================================================
   API BASE URL
========================================================= */

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://backend.phozt.com";

/* =========================================================
   AXIOS INSTANCE
========================================================= */

const UserAPI = axios.create({
  baseURL: BASE_URL,

  headers: {
    "Content-Type": "application/json",
  },

  withCredentials: false,
});

const PUBLIC_READ_TIMEOUT_MS = 8000;

/* =========================================================
   DEBUG
========================================================= */

if (process.env.NODE_ENV === "development") {
  console.log("BASE_URL =", BASE_URL);

  console.log(
    "NEXT_PUBLIC_API_URL =",
    process.env.NEXT_PUBLIC_API_URL
  );
}


/* =========================================================
   REQUEST LOGGER
========================================================= */

UserAPI.interceptors.request.use(
  (config) => {
    if (config.method === "get" && !config.timeout) {
      config.timeout = PUBLIC_READ_TIMEOUT_MS;
    }

    if (process.env.NODE_ENV === "development") {
      console.log(
        `➡️ ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================================================
   RESPONSE LOGGER
========================================================= */

UserAPI.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `✅ ${response.status}`,
        response.config.url
      );
    }

    return response;
  },

  (error) => {
    const status = error?.response?.status;

    const isExpected404 =
      status === 404 &&
      error?.config?.suppress404Log === true;

    if (isExpected404) {
      if (process.env.NODE_ENV === "development") {
        console.warn(
          "⚠️ 404 (expected):",
          `${error?.config?.baseURL || ""}${error?.config?.url || ""}`
        );
      }

      return Promise.reject(error);
    }

    console.error("❌ API ERROR");

    console.error(
      "URL:",
      `${error?.config?.baseURL || ""}${error?.config?.url || ""}`
    );

    console.error(
      "STATUS:",
      error?.response?.status
    );

    console.error(
      "CODE:",
      error?.code
    );

    return Promise.reject(error);
  }
);

/* =========================================================
   NAVIGATION
========================================================= */

let navigationCache = null;
let navigationCachePromise = null;

export const apiGetPublicNavigation = () =>
  UserAPI.get(
    "/navigation/navigation-full"
  );

export const apiGetPublicNavigationCached = async () => {
  if (navigationCache) {
    return navigationCache;
  }

  if (!navigationCachePromise) {
    navigationCachePromise = apiGetPublicNavigation()
      .then((res) => {
        navigationCache = res;
        return res;
      })
      .finally(() => {
        navigationCachePromise = null;
      });
  }

  return navigationCachePromise;
};

/* =========================================================
   CITY
========================================================= */

export const apiGetPublicActiveCities = () =>
  UserAPI.get(
    "/cities/active-cities"
  );

export const apiGetCitiesByPinCode = (
  pinCode = ""
) =>
  UserAPI.get(
    `/cities/cities-by-pincode/${encodeURIComponent(
      pinCode
    )}`
  );

export const apiSearchCities = (
  query = ""
) =>
  UserAPI.get(
    `/cities/search-public?query=${encodeURIComponent(
      query
    )}`
  );

export const apiGetCityById = (
  id = ""
) =>
  UserAPI.get(
    `/cities/public-city/${encodeURIComponent(
      id
    )}`
  );

export const apiGetAreasByCity = (
  cityId = ""
) =>
  UserAPI.get(
    `/cities/public-city/${encodeURIComponent(
      cityId
    )}/areas`
  );

/* =========================================================
   HEADER / FOOTER
========================================================= */

export const apiGetPublicHeader = () =>
  UserAPI.get(
    "/header/header"
  );

export const apiGetPublicPrimaryFooter = () =>
  UserAPI.get(
    "/footer/get-primary-footer"
  );

export const apiGetPublicSecondaryFooters = () =>
  UserAPI.get(
    "/footer/get-secondary-footer"
  );

/* =========================================================
   HOME PAGE
========================================================= */

export const apiGetHomePageBySlug = (
  slug = ""
) =>
  UserAPI.get(
    `/pages/slug/${encodeURIComponent(slug)}`
  );

export const apiGetHomePageByLocation = (
  cityId = ""
) =>
  UserAPI.get(
    `/pages/location/${encodeURIComponent(cityId)}`
  );

export const apiGetActiveHomePages = (
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/pages/active?page=${page}&limit=${limit}`
  );

export const apiSearchHomePages = (
  query = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/pages/search?query=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );

/* =========================================================
   VENDOR
========================================================= */

export const apiTrackVendorView = (
  vendorId = ""
) =>
  UserAPI.post(
    `/vendor/${encodeURIComponent(
      vendorId
    )}/view`
  );

export const apiGetPublicVendorProfile = (
  vendorId = ""
) =>
  UserAPI.get(
    `/vendor/public-profile/${encodeURIComponent(
      vendorId
    )}`
  );

export const apiGetPublicVendorPortfolio = (
  vendorId = ""
) =>
  UserAPI.get(
    `/vendor/public-portfolio/${encodeURIComponent(
      vendorId
    )}`
  );

export const apiGetVendorsByServiceAndCity = (
  service = "",
  city = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/vendor/by-service-city?service=${encodeURIComponent(
      service
    )}&city=${encodeURIComponent(
      city
    )}&page=${page}&limit=${limit}`
  );

export const apiSearchVendors = (
  query = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/vendor/search?query=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );

export const apiGetVendorDetails = (
  slug = ""
) =>
  UserAPI.get(
    `/vendor/details/${encodeURIComponent(
      slug
    )}`
  );

/* =========================================================
   LEADS
========================================================= */

export const apiSubmitLeadRequest = (
  data = {}
) =>
  UserAPI.post(
    "/leads/submit",
    data
  );

export const apiCreatePublicLead = (
  data = {}
) =>
  UserAPI.post(
    "/public/public-lead",
    data
  );

/* =========================================================
   SERVICES
========================================================= */

export const apiGetAllServices = () =>
  UserAPI.get(
    "/services/all"
  );

export const apiGetServiceById = (
  id = ""
) =>
  UserAPI.get(
    `/services/${encodeURIComponent(id)}`
  );

export const apiGetServiceBySlug = (
  slug = ""
) =>
  UserAPI.get(
    `/services/slug/${encodeURIComponent(slug)}`
  );

export const apiGetSubservicesByService = (
  serviceId = ""
) =>
  UserAPI.get(
    `/services/${encodeURIComponent(
      serviceId
    )}/subservices`
  );

/* =========================================================
   SERVICE PAGE MANAGEMENT
========================================================= */

/*
  Backend:
  app.use("/api/servicepages", servicePageRoutes)

  Example:
  GET /api/servicepages/slug/event-management
*/

export const apiGetServicePageBySlugUrl = (
  slugUrl = ""
) => {
  if (!slugUrl) {
    throw new Error(
      "Slug URL required"
    );
  }

  return UserAPI.get(
    `/servicepages/slug/${encodeURIComponent(
      slugUrl
    )}`,
    {
      suppress404Log: true,
    }
  );
};

export const apiGetServicePageById = (
  id = ""
) =>
  UserAPI.get(
    `/servicepages/${encodeURIComponent(id)}`
  );

export const apiGetAllServicePages = (
  page = 1,
  limit = 10,
  filters = {}
) => {
  const params = new URLSearchParams({
    page,
    limit,
    ...filters,
  });

  return UserAPI.get(
    `/servicepages/all?${params.toString()}`
  );
};

export const apiSearchServicePages = (
  query = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/servicepages/search?query=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );

export const apiGetFeaturedServicePages = (
  limit = 5
) =>
  UserAPI.get(
    `/servicepages/featured?limit=${limit}`
  );

export const apiGetRelatedServicePages = (
  id = "",
  limit = 3
) =>
  UserAPI.get(
    `/servicepages/related/${encodeURIComponent(
      id
    )}?limit=${limit}`
  );

/* =========================================================
   SUB-SERVICES
========================================================= */

/*
  IMPORTANT:

  The slug is the primary identifier for a public
  Sub-Service page.

  navigationService is NOT required by the frontend.

  Admin can create:

  premium-wedding-photography

  and frontend can resolve:

  https://phozt.com/premium-wedding-photography
*/

/*
  Get all public Sub-Services.

  Used as a fallback when the direct slug endpoint
  is unavailable.
*/

export const apiGetPublicSubServices = async () => {
  const response = await UserAPI.get(
    "/navigation/subservice-get-all"
  );

  /*
    Normalize all possible backend response shapes.
  */

  const data =
    response?.data?.data ||
    response?.data ||
    [];

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.subServices)) {
    return data.subServices;
  }

  if (Array.isArray(data?.subservices)) {
    return data.subservices;
  }

  return [];
};

/*
  Get Sub-Services belonging to a navigation.

  This is retained for the existing Service page.

  It is NOT used to resolve a standalone
  Sub-Service page.
*/

export const apiGetSubServicesByNavigation = (
  navigationId = ""
) =>
  UserAPI.get(
    `/navigation/subservice-navigation/${encodeURIComponent(
      navigationId
    )}`
  );

/*
  Get a single Sub-Service by admin-created slug.

  IMPORTANT:

  This endpoint assumes the backend has a public route:

  GET /api/subservices/slug/:slugUrl

  Example:

  GET /api/subservices/slug/premium-wedding-photography

  The backend should search by:

  basicInfo.slugUrl

  and should NOT require navigationService.
*/

export const apiGetSubServiceBySlug = (
  slugUrl = ""
) => {
  if (!slugUrl) {
    throw new Error(
      "Sub-service slug is required"
    );
  }

  return UserAPI.get(
    `/subservices/slug/${encodeURIComponent(
      slugUrl
    )}`,
    {
      suppress404Log: true,
    }
  );
};

/*
  FALLBACK:

  Find a Sub-Service from the public list
  using basicInfo.slugUrl.

  This makes the frontend work even if the
  dedicated /subservices/slug/:slugUrl endpoint
  is not available yet.
*/

export const apiFindPublicSubServiceBySlug = async (
  slugUrl = ""
) => {
  if (!slugUrl) {
    return null;
  }

  try {
    const list =
      await apiGetPublicSubServices();

    const normalizedSlug = String(
      slugUrl
    )
      .trim()
      .toLowerCase();

    return (
      list.find((item) => {
        const itemSlug =
          item?.basicInfo?.slugUrl ||
          item?.slugUrl ||
          item?.slug ||
          item?.subServiceSlug ||
          "";

        return (
          String(itemSlug)
            .trim()
            .toLowerCase() ===
          normalizedSlug
        );
      }) || null
    );
  } catch (error) {
    console.error(
      "Failed to find public sub-service:",
      error?.message || error
    );

    return null;
  }
};

/*
  FINAL SUB-SERVICE RESOLVER

  1. Try direct slug API.
  2. If not available, search public list.

  This is the function that should be used
  by [slugUrl]/page.js.
*/

export const apiResolveSubServiceBySlug =
  async (slugUrl = "") => {
    if (!slugUrl) {
      return null;
    }

    /*
      STEP 1:
      Direct slug endpoint
    */

    try {
      const response =
        await apiGetSubServiceBySlug(
          slugUrl
        );

      const responseData =
        response?.data;

      if (
        responseData?.success === false
      ) {
        return null;
      }

      const data =
        responseData?.data ||
        responseData;

      const subService =
        data?.subService ||
        data;

      if (
        subService &&
        typeof subService ===
          "object" &&
        !Array.isArray(subService)
      ) {
        return subService;
      }
    } catch (error) {
      /*
        Expected if the backend direct slug
        endpoint does not exist or slug is not found.

        Continue to public-list fallback.
      */

      if (
        error?.response?.status !==
        404
      ) {
        console.error(
          "Sub-service direct slug API error:",
          error?.message || error
        );
      }
    }

    /*
      STEP 2:
      Public list fallback
    */

    return apiFindPublicSubServiceBySlug(
      slugUrl
    );
  };

/* =========================================================
   PACKAGES
========================================================= */

/*
  NOTE:
  Keep these APIs only if your backend actually has
  /api/packages routes.
*/

export const apiGetPackageBySlugUrl = (
  slugUrl = ""
) => {
  if (!slugUrl) {
    throw new Error(
      "Slug URL required"
    );
  }

  return UserAPI.get(
    `/packages/slug/${encodeURIComponent(
      slugUrl
    )}`,
    {
      suppress404Log: true,
    }
  );
};

export const apiGetPackageById = (
  id = ""
) =>
  UserAPI.get(
    `/packages/${encodeURIComponent(id)}`
  );

export const apiGetAllPackages = (
  page = 1,
  limit = 10,
  filters = {}
) => {
  const params = new URLSearchParams({
    page,
    limit,
    ...filters,
  });

  return UserAPI.get(
    `/packages/all?${params.toString()}`
  );
};

export const apiSearchPackages = (
  query = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/packages/search?query=${encodeURIComponent(
      query
    )}&page=${page}&limit=${limit}`
  );

export const apiGetFeaturedPackages = (
  limit = 5
) =>
  UserAPI.get(
    `/packages/featured?limit=${limit}`
  );

/* =========================================================
   REVIEWS
========================================================= */

export const apiGetAllReviews = (
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/reviews/all?page=${page}&limit=${limit}`
  );

export const apiGetReviewsByService = (
  serviceId = "",
  page = 1,
  limit = 10
) =>
  UserAPI.get(
    `/reviews/service/${encodeURIComponent(
      serviceId
    )}?page=${page}&limit=${limit}`
  );

export const apiSubmitReview = (
  data = {}
) =>
  UserAPI.post(
    "/reviews/submit",
    data
  );

/* =========================================================
   ARTICLES
========================================================= */

export const apiGetAllArticles = (
  params = {}
) =>
  UserAPI.get(
    "/articles",
    {
      params,
    }
  );

export const apiGetPublicArticles = (
  params = {}
) =>
  UserAPI.get(
    "/articles/public",
    {
      params,
    }
  );

/*
  This accepts slugUrl because articles are associated
  with the Sub-Service page.
*/

export const apiGetArticlesBySubService = (
  slugUrl = ""
) =>
  UserAPI.get(
    `/articles/by-subservice/${encodeURIComponent(
      slugUrl
    )}`
  );

export const apiGetSingleArticle = (
  id = ""
) =>
  UserAPI.get(
    `/articles/${encodeURIComponent(id)}`
  );

export const apiAddArticleView = (
  id = ""
) =>
  UserAPI.post(
    `/articles/${encodeURIComponent(
      id
    )}/view`
  );

/* =========================================================
   COURSE
========================================================= */

export const apiGetCourses = () =>
  UserAPI.get(
    "/course"
  );

/* =========================================================
   MENTOR
========================================================= */

export const apiGetMentors = () =>
  UserAPI.get(
    "/mentor"
  );

/* =========================================================
   AUTH
========================================================= */

export const apiUserRegister = (
  data = {}
) =>
  UserAPI.post(
    "/auth/register",
    data
  );

export const apiUserLogin = (
  data = {}
) =>
  UserAPI.post(
    "/auth/login",
    data
  );

export const apiForgotPassword = (
  email = ""
) =>
  UserAPI.post(
    "/auth/forgot-password",
    {
      email,
    }
  );

export const apiResetPassword = (
  token = "",
  password = ""
) =>
  UserAPI.post(
    "/auth/reset-password",
    {
      token,
      password,
    }
  );

/* =========================================================
   OTP
========================================================= */

export const apiSendOTP = (
  phoneNumber = ""
) =>
  UserAPI.post(
    "/admin/send-otp",
    {
      phoneNumber,
    }
  );

export const apiResendOTP = (
  phoneNumber = ""
) =>
  UserAPI.post(
    "/admin/resend-otp",
    {
      phoneNumber,
    }
  );

export const apiVerifyOTP = (
  phoneNumber = "",
  otp = ""
) =>
  UserAPI.post(
    "/admin/verify-otp",
    {
      phoneNumber,
      otp,
    }
  );

/* =========================================================
   CITY DETECTION
========================================================= */

export const apiDetectUserCity = () =>
  UserAPI.get(
    "/cities/detect-user-city"
  );

export const apiDetectCity = (
  cityName = ""
) =>
  UserAPI.post(
    "/cities/detect-city",
    {
      cityName,
    }
  );

/* =========================================================
   EVENTS
========================================================= */

export const apiGetAllEvents = () =>
  UserAPI.get(
    "/pages/events"
  );

export const apiGetEventById = (
  id = ""
) =>
  UserAPI.get(
    `/pages/events/${encodeURIComponent(id)}`
  );

/* =========================================================
   DEFAULT EXPORT
========================================================= */

export default UserAPI;

