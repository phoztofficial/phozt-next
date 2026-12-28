"use client";
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ArrowRight,
  Image as ImageIcon,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import dynamic from "next/dynamic";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { apiCreatePublicLead } from "@/helper/api";
import { buildHeroHeadline } from "@/utils/heroHeadline";
import SeamlessProcess from "@/components/SeamlessProcess";
import GallerySection from "@/components/GallerySection";

const ReviewsSlider = dynamic(
  () => import("@/components/ReviewsSlider"),
  {
    loading: () => (
      <div className="w-full py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5">
          <div className="h-8 w-64 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    ),
  }
);

/* =========================================================
   API BASE URL
========================================================= */

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://backend.phozt.com";

/* =========================================================
   PACKAGE DETAIL PAGE
========================================================= */

export default function PackageDetailPage({
  packageData = {},
}) {
  /* =========================================================
     NORMALIZE SUB-SERVICE DATA
  ========================================================= */

  const data =
    packageData?.data &&
    typeof packageData.data === "object"
      ? packageData.data
      : packageData;

  /* =========================================================
     BASIC INFORMATION
  ========================================================= */

  const basicInfo = data?.basicInfo || {};

  const title =
    basicInfo?.pageTitle ||
    data?.title ||
    data?.subServiceName ||
    data?.name ||
    "Professional Photography For Wedding";

  const description =
    basicInfo?.h1Description ||
    data?.description ||
    data?.subServiceDescription ||
    "";

  /* =========================================================
     SERVICE NAME
  ========================================================= */

  const serviceName =
    data?.subServiceName ||
    data?.serviceName ||
    data?.name ||
    title ||
    data?.category ||
    data?.navigationService?.name ||
    data?.parentService?.name ||
    "";

  const heroHeadline = buildHeroHeadline(title);

  /* =========================================================
     ADMIN-CREATED SUBSERVICE IDENTIFIERS
  ========================================================= */

  const serviceSlug =
    basicInfo?.slugUrl ||
    data?.slugUrl ||
    data?.slug ||
    data?.subServiceSlug ||
    data?.subserviceSlug ||
    data?.subService?.slugUrl ||
    data?.subService?.slug ||
    "";

  const subServiceId =
    data?._id ||
    data?.id ||
    data?.subServiceId ||
    data?.subService?._id ||
    data?.subService?.id ||
    null;

  const resolvedServiceSlug =
    serviceSlug ||
    basicInfo?.slugUrl ||
    "";

  const resolvedServiceName =
    data?.subServiceName ||
    data?.serviceName ||
    data?.name ||
    serviceName ||
    title;

  /* =========================================================
     ADMIN PANEL SECTIONS
  ========================================================= */

  const gallery = data?.gallery || {};

  const pricingPackages =
    data?.pricingPackages ||
    data?.pricing ||
    {};

  const internalLinks =
    data?.internalLinks ||
    {};

  const content =
    data?.content ||
    {};

  /* =========================================================
     REVIEWS
  ========================================================= */

  const rawReviewsSource = useMemo(() => {
    if (Array.isArray(data?.reviews)) {
      return data.reviews;
    }

    if (Array.isArray(data?.detailReviews)) {
      return data.detailReviews;
    }

    if (Array.isArray(data?.reviewSection?.reviews)) {
      return data.reviewSection.reviews;
    }

    if (Array.isArray(data?.reviewsSection?.reviews)) {
      return data.reviewsSection.reviews;
    }

    return [];
  }, [data]);

  /* =========================================================
     ARTICLES
  ========================================================= */

  const [fetchedArticles, setFetchedArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [articlesError, setArticlesError] = useState(false);

  useEffect(() => {
    if (!subServiceId) {
      setFetchedArticles([]);
      return;
    }

    let cancelled = false;

    const fetchArticles = async () => {
      try {
        setArticlesLoading(true);
        setArticlesError(false);

        const response = await fetch(
          `${API_BASE}/articles/by-subservice/${encodeURIComponent(
            subServiceId
          )}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error(
            `Articles request failed: ${response.status}`
          );
        }

        const json = await response.json();

        const list = Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json?.articles)
          ? json.articles
          : Array.isArray(json)
          ? json
          : [];

        if (!cancelled) {
          setFetchedArticles(list);
        }
      } catch (error) {
        console.error(
          "Failed to load articles for subservice:",
          error
        );

        if (!cancelled) {
          setFetchedArticles([]);
          setArticlesError(true);
        }
      } finally {
        if (!cancelled) {
          setArticlesLoading(false);
        }
      }
    };

    fetchArticles();

    return () => {
      cancelled = true;
    };
  }, [subServiceId]);

  /* =========================================================
     NORMALIZE ARTICLES
  ========================================================= */

  const articles = useMemo(() => {
    if (!Array.isArray(fetchedArticles)) {
      return [];
    }

    return fetchedArticles
      .map((article) => {
        if (!article || typeof article !== "object") {
          return null;
        }

        if (
          article?.status &&
          article.status !== "published"
        ) {
          return null;
        }

        const articleId =
          article?._id ||
          article?.id ||
          null;

        const slugUrl =
          article?.slugUrl ||
          article?.slug ||
          article?.articleSlug ||
          "";

        const rawUrl =
          article?.url ||
          article?.link ||
          article?.href ||
          "";

        const href =
          rawUrl ||
          (slugUrl
            ? `/articles/${slugUrl}`
            : articleId
            ? `/articles/${articleId}`
            : "");

        const image =
          article?.featuredImages?.[0] ||
          article?.image ||
          article?.imageUrl ||
          article?.thumbnail ||
          article?.featuredImage ||
          "";

        const articleTitle =
          article?.title ||
          article?.articleTitle ||
          article?.name ||
          "";

        const articleDescription =
          article?.excerpt ||
          article?.description ||
          article?.shortDescription ||
          article?.articleDescription ||
          "";

        const author =
          typeof article?.author === "string"
            ? article.author
            : article?.author?.name ||
              article?.author?.fullName ||
              "Phozt";

        const category =
          article?.pageCategory ||
          article?.category ||
          "ARTICLE";

        const formattedDate = article?.createdAt
          ? new Date(
              article.createdAt
            ).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            })
          : "";

        return {
          ...article,
          _id: articleId,
          title: articleTitle,
          description: articleDescription,
          image,
          href,
          author,
          category,
          formattedDate,
          display: article?.display !== false,
        };
      })
      .filter(Boolean)
      .filter(
        (article) => article.display !== false
      );
  }, [fetchedArticles]);

  /* =========================================================
     FAQS
  ========================================================= */

  const faqs = useMemo(() => {
    if (Array.isArray(data?.faqs)) {
      return data.faqs;
    }

    if (Array.isArray(data?.faqSection?.faqs)) {
      return data.faqSection.faqs;
    }

    if (Array.isArray(data?.faqsSection?.faqs)) {
      return data.faqsSection.faqs;
    }

    return [];
  }, [data]);

  const [openFaqIndex, setOpenFaqIndex] =
    useState(null);

  /* =========================================================
     GALLERY
  ========================================================= */

  const galleryImages =
    Array.isArray(gallery?.images)
      ? gallery.images
      : [];

  /* =========================================================
     PRICING PACKAGES
  ========================================================= */

  const packages =
    Array.isArray(pricingPackages?.packages)
      ? pricingPackages.packages
      : Array.isArray(data?.packages)
      ? data.packages
      : [];

  /* =========================================================
     INTERNAL LINKS
  ========================================================= */

  const linkPairs =
    Array.isArray(internalLinks?.linkPairs)
      ? internalLinks.linkPairs
      : [];

  const validInternalLinks =
    linkPairs.filter(
      (link) =>
        link?.blockName &&
        link?.linkUrl
    );

  /* =========================================================
     CONTENT SECTIONS
  ========================================================= */

  const contentSections =
    Array.isArray(content?.sections)
      ? content.sections
      : [];

  /* =========================================================
     SECTION TITLES
  ========================================================= */

  const galleryTitle =
    gallery?.sectionTitle || "";

  const pricingTitle =
    pricingPackages?.sectionTitle ||
    pricingPackages?.title ||
    "";

  const pricingDescription =
    pricingPackages?.description ||
    "";

  const internalLinksTitle =
    internalLinks?.sectionTitle ||
    internalLinks?.title ||
    "";

  const reviewsTitle =
    data?.reviewsSection?.title ||
    data?.reviewSection?.title ||
    data?.reviewsSectionTitle ||
    "Our Customers Love Us";

  const reviewsDescription =
    data?.reviewsSection?.description ||
    data?.reviewSection?.description ||
    data?.reviewsSectionDescription ||
    "";

  const articlesTitle =
    data?.articlesSection?.title ||
    data?.articleSection?.title ||
    data?.articlesSectionTitle ||
    data?.topArticlesSection?.title ||
    "Articles";

  const faqsTitle =
    data?.faqSection?.title ||
    data?.faqsSectionTitle ||
    "Frequently Asked Questions";

  const contentTitle =
    content?.sectionTitle ||
    content?.title ||
    content?.mainHeading ||
    "";

  /* =========================================================
     FORM
  ========================================================= */

  const [form, setForm] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
    location: "",
    service: "",
  });

  const [formLoading, setFormLoading] =
    useState(false);

  /* =========================================================
     FORM CHANGE
  ========================================================= */

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    if (name === "phone") {
      setForm((prev) => ({
        ...prev,
        phone: value
          .replace(/\D/g, "")
          .slice(0, 10),
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================================================
     RESET FORM
  ========================================================= */

  const resetForm = () => {
    setForm({
      name: "",
      countryCode: "+91",
      phone: "",
      email: "",
      location: "",
      service: "",
    });
  };
// =========================================================
// FORM SUBMIT
// =========================================================
//
// FLOW:
//
// User
//   ↓
// apiCreatePublicLead()
//   ↓
// Backend
//   ↓
// PublicLead.save()
//   ↓
// Meta WhatsApp notification
//
// IMPORTANT:
//
// leadSaved === true
// means the enquiry was successfully submitted.
//
// WhatsApp notification is only an internal notification.
// If WhatsApp fails, the customer should STILL see success.
//
// =========================================================

const handleSubmit = async e => {
  e.preventDefault();

  // -------------------------------------------------------
  // VALIDATION
  // -------------------------------------------------------

  const name = form.name.trim();
  const phone = form.phone.trim();
  const email = form.email.trim();
  const location = form.location.trim();
  const requirement = form.service.trim();

  if (!name) {
    toast.error("Please enter your name.");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    toast.error(
      "Please enter a valid 10-digit mobile number."
    );
    return;
  }

  if (!location) {
    toast.error("Please enter your location.");
    return;
  }

  if (!resolvedServiceSlug) {
    console.error(
      "Subservice lead submission stopped: slug is missing.",
      {
        packageData,
        data,
        basicInfo,
      }
    );

    toast.error(
      "Unable to identify this service. Please try again."
    );

    return;
  }

  // -------------------------------------------------------
  // BUILD PAYLOAD
  // -------------------------------------------------------

  const payload = {
    name,

    contact: phone,

    email,

    address: location,

    requirementDetails:
      requirement ||
      `Interested in ${resolvedServiceName}`,

    eventBudget: "",

    serviceSlug: resolvedServiceSlug,

    serviceName:
      requirement ||
      resolvedServiceName,

    ...(subServiceId
      ? {
          subServiceId,
        }
      : {}),

    countryCode: form.countryCode,

    // Backend PublicLead source enum.
    source: "service_page",
  };

  // -------------------------------------------------------
  // DEBUG
  // -------------------------------------------------------

  console.log(
    "========================================"
  );

  console.log(
    "SUBSERVICE LEAD SUBMISSION"
  );

  console.log(
    "========================================"
  );

  console.log(
    "Subservice slug:",
    resolvedServiceSlug
  );

  console.log(
    "Subservice ID:",
    subServiceId
  );

  console.log(
    "Subservice name:",
    resolvedServiceName
  );

  console.log(
    "Lead payload:",
    payload
  );

  console.log(
    "========================================"
  );

  // -------------------------------------------------------
  // START LOADING
  // -------------------------------------------------------

  setFormLoading(true);

  try {
    // -----------------------------------------------------
    // CALL BACKEND
    // -----------------------------------------------------

    const response =
      await apiCreatePublicLead(payload);

    console.log(
      "========================================"
    );

    console.log(
      "PUBLIC LEAD API RESPONSE"
    );

    console.log(
      response
    );

    console.log(
      "========================================"
    );

    // -----------------------------------------------------
    // Axios response handling
    //
    // apiCreatePublicLead() may return:
    //
    // response.data
    //
    // or
    //
    // response
    //
    // So support both.
    // -----------------------------------------------------

    const responseData =
      response?.data || response || {};

    console.log(
      "Public lead response data:",
      responseData
    );

    // -----------------------------------------------------
    // SUCCESS
    //
    // Lead saved = successful form submission.
    //
    // WhatsApp status does NOT affect customer success.
    // -----------------------------------------------------

    if (
      responseData?.leadSaved === true
    ) {
      toast.success(
        "Query Form Submitted Successfully",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );

      // ---------------------------------------------------
      // RESET FORM
      // ---------------------------------------------------

      resetForm();

      // ---------------------------------------------------
      // WhatsApp failure is only logged.
      //
      // The customer has already successfully submitted
      // their enquiry.
      // ---------------------------------------------------

      if (
        responseData?.whatsappSent === false
      ) {
        console.warn(
          "Lead saved successfully, but Meta WhatsApp notification failed:",
          responseData?.whatsappError
        );
      }

      return;
    }

    // -----------------------------------------------------
    // LEAD WAS NOT SAVED
    // -----------------------------------------------------

    toast.error(
      responseData?.message ||
        "Unable to submit your query. Please try again.",
      {
        position: "top-right",
        autoClose: 4000,
      }
    );
  } catch (error) {
    console.error(
      "========================================"
    );

    console.error(
      "SUBSERVICE LEAD SUBMISSION ERROR"
    );

    console.error(
      error
    );

    console.error(
      "========================================"
    );

    // -----------------------------------------------------
    // BACKEND ERROR RESPONSE
    // -----------------------------------------------------

    const errorData =
      error?.response?.data || {};

    console.error(
      "Backend error response:",
      errorData
    );

    // -----------------------------------------------------
    // IMPORTANT FALLBACK
    //
    // In case an older backend is still running and
    // returns an error status even though the lead was
    // already saved, still treat leadSaved=true as success.
    // -----------------------------------------------------

    if (
      errorData?.leadSaved === true
    ) {
      toast.success(
        "Query Form Submitted Successfully",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );

      resetForm();

      console.warn(
        "Lead was saved successfully. WhatsApp notification status:",
        errorData?.whatsappSent
      );

      if (
        errorData?.whatsappSent === false
      ) {
        console.warn(
          "Meta WhatsApp notification failed:",
          errorData?.whatsappError
        );
      }

      return;
    }

    // -----------------------------------------------------
    // REAL FAILURE
    //
    // leadSaved is not true.
    // -----------------------------------------------------

    toast.error(
      errorData?.message ||
        error?.message ||
        "Something went wrong. Please try again.",
      {
        position: "top-right",
        autoClose: 4000,
      }
    );
  } finally {
    setFormLoading(false);
  }
};

  /* =========================================================
     INPUT CLASS
  ========================================================= */

  const underlineInputClass =
    "w-full bg-transparent border-0 border-b border-gray-300 px-0 py-2 sm:py-2.5 text-xs sm:text-sm text-black placeholder:text-gray-400 outline-none focus:border-blue-800 transition-colors";

  /* =========================================================
     FAQ LIST
  ========================================================= */

  const visibleFaqs = useMemo(() => {
    return [...faqs]
      .filter(
        (faq) =>
          faq?.display !== false
      )
      .sort(
        (a, b) =>
          (Number(a?.sortOrder) || 0) -
          (Number(b?.sortOrder) || 0)
      );
  }, [faqs]);

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <main>

      {/* =====================================================
          1. HERO
      ===================================================== */}

      <section className="max-w-[1400px] mx-auto mt-4 sm:mt-10 md:mt-14 lg:mt-16">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 sm:gap-10 lg:gap-14 items-start px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 lg:py-14">

          {/* HERO CONTENT */}

          <div className="text-left">

            {basicInfo?.bannerImage && (
              <img
                src={resolveImageUrl(basicInfo.bannerImage)}
                alt={title}
                className="w-full h-56 sm:h-72 md:h-80 object-cover rounded-2xl mb-6"
              />
            )}

            {title && (
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[44px] leading-tight font-extrabold tracking-tight text-blue-800 max-w-[950px]">
                {heroHeadline}
              </h1>
            )}

            {description && (
              <div
                className="mt-4 sm:mt-6 max-w-[800px] text-xs sm:text-base md:text-lg leading-relaxed text-slate-600 prose prose-slate"
                dangerouslySetInnerHTML={{
                  __html: description,
                }}
              />
            )}

          </div>

          {/* =================================================
              BOOKING FORM
          ================================================= */}

          <div className="w-full max-w-[380px] mx-auto lg:mx-0 lg:ml-auto">

            <div className="rounded-2xl bg-white p-4 sm:p-7 shadow-[0_-8px_24px_-4px_rgba(30,64,175,0.25),0_8px_24px_-4px_rgba(30,64,175,0.25)]">

              <p className="text-sm sm:text-lg font-bold text-black mb-4 sm:mb-6">
                Fill the Form And get call back by 5 Min
              </p>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 sm:space-y-6"
              >

                {/* NAME */}

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  disabled={formLoading}
                  className={`${underlineInputClass} ${
                    formLoading
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                />

                {/* PHONE */}

                <div className="flex gap-2 items-end">

                  <select
                    name="countryCode"
                    value={form.countryCode}
                    onChange={handleChange}
                    disabled={formLoading}
                    className="bg-transparent border-0 border-b border-gray-300 pb-2 sm:pb-2.5 text-xs sm:text-sm text-black outline-none focus:border-blue-800 transition-colors w-[60px] sm:w-[72px] shrink-0"
                  >
                    <option value="+91">
                      IN +91
                    </option>

                    <option value="+1">
                      US +1
                    </option>

                    <option value="+44">
                      UK +44
                    </option>

                    <option value="+971">
                      AE +971
                    </option>
                  </select>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Mobile Number"
                    required
                    disabled={formLoading}
                    inputMode="numeric"
                    maxLength={10}
                    className={`${underlineInputClass} ${
                      formLoading
                        ? "opacity-60 cursor-not-allowed"
                        : ""
                    }`}
                  />

                </div>

                {/* EMAIL */}

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email"
                  disabled={formLoading}
                  className={`${underlineInputClass} ${
                    formLoading
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                />

                {/* LOCATION */}

                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Your Location"
                  required
                  disabled={formLoading}
                  className={`${underlineInputClass} ${
                    formLoading
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                />

                {/* REQUIREMENT */}

                <input
                  type="text"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  placeholder="Your Requirement"
                  disabled={formLoading}
                  className={`${underlineInputClass} ${
                    formLoading
                      ? "opacity-60 cursor-not-allowed"
                      : ""
                  }`}
                />

                {/* SUBMIT */}

                <button
                  type="submit"
                  disabled={formLoading}
                  className="w-full h-10 sm:h-12 rounded-lg bg-blue-800 hover:bg-gray-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide shadow-lg shadow-blue-400/50 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formLoading
                    ? "Submitting..."
                    : "Submit"}
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          2. GALLERY
      ===================================================== */}

      <GallerySection
        sectionTitle={galleryTitle}
        images={galleryImages}
      />

      {/* =====================================================
          2B. SEAMLESS PROCESS
      ===================================================== */}

      <SeamlessProcess
        serviceType={serviceName}
      />

      {/* =====================================================
          3. PRICING PACKAGES
      ===================================================== */}

      {(pricingTitle ||
        pricingDescription ||
        packages.length > 0) && (

        <section className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-12 py-8 sm:py-14 bg-gray-50">

          {pricingTitle && (
            <div className="text-center mb-6 sm:mb-8">

              <p className="text-xs sm:text-sm font-semibold text-gray-800 uppercase tracking-wide">
                Pricing
              </p>

              <h2 className="mt-2 text-xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {pricingTitle}
              </h2>

            </div>
          )}

          {pricingDescription && (
            <div
              className="mb-6 sm:mb-8 max-w-[1000px] mx-auto text-center text-xs sm:text-base leading-7 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html: pricingDescription,
              }}
            />
          )}

          {packages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

              {packages.map(
                (pkg, index) => {

                  const packageTitle =
                    pkg?.title ||
                    pkg?.name ||
                    `Package ${index + 1}`;

                  const packagePrice =
                    pkg?.priceRange ||
                    pkg?.price ||
                    "";

                  const packageRows =
                    Array.isArray(pkg?.rows)
                      ? pkg.rows
                      : [];

                  const maxColumns =
                    packageRows.reduce(
                      (max, row) => {

                        const values =
                          Array.isArray(
                            row?.values
                          )
                            ? row.values
                            : [];

                        return Math.max(
                          max,
                          values.length
                        );
                      },
                      0
                    );

                  const rawPackageColumns =
                    Array.isArray(
                      pkg?.columns
                    )
                      ? pkg.columns
                      : Array.from(
                          {
                            length:
                              maxColumns,
                          },
                          (_, columnIndex) =>
                            pkg?.columnHeaders?.[
                              columnIndex
                            ] || ""
                        );

                  const packageColumns =
                    rawPackageColumns.filter(
                      (column) =>
                        String(column)
                          .trim()
                          .toLowerCase() !==
                        "styles"
                    );

                  return (
                    <div
                      key={
                        pkg?._id ||
                        index
                      }
                      className="border border-gray-900 bg-white px-3 py-4 sm:px-6 sm:py-7 lg:px-8 lg:py-8"
                    >

                      <h3 className="text-sm sm:text-lg lg:text-xl font-bold text-gray-900 text-center leading-snug min-h-[44px] sm:min-h-[56px] flex items-center justify-center">
                        {packageTitle}
                      </h3>

                      {packagePrice && (
                        <p className="mt-2 sm:mt-3 text-sm sm:text-lg font-bold text-gray-900 text-center">
                          {packagePrice}
                        </p>
                      )}

                      <div className="border-t-2 border-gray-400 mt-4 sm:mt-6 mb-4 sm:mb-6" />

                      {packageRows.length > 0 && (
                        <div className="overflow-x-auto">

                          <table className="w-full border-collapse border border-gray-900 text-[11px] sm:text-sm">

                            <thead>
                              <tr>

                                {packageColumns.length > 0 ? (

                                  packageColumns.map(
                                    (
                                      column,
                                      columnIndex
                                    ) => (
                                      <th
                                        key={
                                          columnIndex
                                        }
                                        className="border border-gray-900 px-1.5 py-2 sm:px-3 sm:py-3 text-center font-semibold text-gray-900"
                                      >
                                        {column}
                                      </th>
                                    )
                                  )

                                ) : (
                                  <>
                                    <th className="border border-gray-900 px-1.5 py-2 sm:px-3 sm:py-3" />
                                    <th className="border border-gray-900 px-1.5 py-2 sm:px-3 sm:py-3" />
                                  </>
                                )}

                              </tr>
                            </thead>

                            <tbody>

                              {packageRows.map(
                                (
                                  row,
                                  rowIndex
                                ) => {

                                  const values =
                                    Array.isArray(
                                      row?.values
                                    )
                                      ? row.values
                                      : [];

                                  return (
                                    <tr
                                      key={
                                        row?._id ||
                                        rowIndex
                                      }
                                    >

                                      <td className="border border-gray-900 px-1.5 py-2 sm:px-3 sm:py-3 font-bold text-gray-900 align-middle">
                                        {row?.label ||
                                          ""}
                                      </td>

                                      {packageColumns.map(
                                        (
                                          _,
                                          columnIndex
                                        ) => (
                                          <td
                                            key={
                                              columnIndex
                                            }
                                            className="border border-gray-900 px-1.5 py-2 sm:px-3 sm:py-3 text-center font-semibold text-gray-900 align-middle"
                                          >
                                            {values[
                                              columnIndex
                                            ] || ""}
                                          </td>
                                        )
                                      )}

                                    </tr>
                                  );
                                }
                              )}

                            </tbody>

                          </table>

                        </div>
                      )}

                      {pkg?.buttonText && (
                        <button
                          type="button"
                          className="mt-4 sm:mt-6 w-full bg-blue-800 hover:bg-blue-900 text-white px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-bold transition rounded-md"
                        >
                          {pkg.buttonText}
                        </button>
                      )}

                    </div>
                  );
                }
              )}

            </div>
          )}

        </section>
      )}

      {/* =====================================================
          4. INTERNAL LINKS
      ===================================================== */}

      {validInternalLinks.length > 0 && (

        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">
            {internalLinksTitle ||
              "People Also Search For"}
          </h2>

          <div className="mt-6 border border-gray-300 rounded-md px-6 sm:px-8 py-8 sm:py-10">

            <div className="flex flex-col gap-6 sm:gap-7">

              {validInternalLinks.map(
                (link, index) => (
                  <Link
                    key={
                      link?._id ||
                      index
                    }
                    href={link.linkUrl}
                    className="text-base sm:text-lg font-extrabold text-gray-900 hover:text-blue-800 transition w-fit"
                  >
                    {link.blockName}
                  </Link>
                )
              )}

            </div>

          </div>

        </section>
      )}

      {/* =====================================================
          5. REVIEWS
      ===================================================== */}

      <ReviewsSlider
        reviews={rawReviewsSource}
        pageLocation="subservice"
        sectionTitle={reviewsTitle}
        sectionDescription={
          reviewsDescription
        }
      />

      {/* =====================================================
          6. ARTICLES
      ===================================================== */}

      {!articlesLoading &&
        !articlesError &&
        articles.length > 0 && (

          <section className="bg-white py-10 sm:py-14 lg:py-16">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

              <div className="mb-8 sm:mb-10">

                <p className="text-sm sm:text-base font-semibold text-gray-500 uppercase tracking-wide">
                  Planning Tips
                </p>

                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900">
                  {articlesTitle}
                </h2>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">

                {articles.map(
                  (article) => {

                    const cardInner = (
                      <div className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">

                          {article.image ? (
                            <img
                              src={resolveImageUrl(
                                article.image
                              )}
                              alt={
                                article.title ||
                                "Article image"
                              }
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-gray-400">

                              <ImageIcon
                                className="h-8 w-8"
                                strokeWidth={1.5}
                              />

                              <span className="text-[10px] font-medium uppercase tracking-wide">
                                Image
                              </span>

                            </div>
                          )}

                        </div>

                        <div className="flex flex-1 flex-col p-4 sm:p-6">

                          <span className="mb-3 inline-flex w-fit rounded-md border border-gray-300 bg-gray-50 px-2.5 py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wide text-gray-700">
                            {article.category}
                          </span>

                          {article.title && (
                            <h3 className="line-clamp-2 text-lg sm:text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                              {article.title}
                            </h3>
                          )}

                          {article.description && (
                            <p className="mt-2 sm:mt-3 flex-1 line-clamp-3 text-sm sm:text-base leading-6 text-gray-600">
                              {article.description}
                            </p>
                          )}

                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 px-4 sm:px-6 py-4 sm:py-5">

                          <div>

                            <p className="text-xs sm:text-base font-semibold text-gray-900">
                              {article.author}
                            </p>

                            {article.formattedDate && (
                              <p className="text-[10px] sm:text-sm text-gray-500">
                                {
                                  article.formattedDate
                                }
                              </p>
                            )}

                          </div>

                          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-base font-semibold text-gray-900 transition-colors group-hover:text-blue-600">

                            <span>
                              Read Article
                            </span>

                            <ArrowRight
                              className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1"
                            />

                          </div>

                        </div>

                      </div>
                    );

                    return (
                      <article
                        key={
                          article?._id ||
                          article?.href ||
                          article?.title
                        }
                        className="flex h-full"
                      >

                        {article?.href ? (
                          <Link
                            href={
                              article.href
                            }
                            className="flex flex-1"
                          >
                            {cardInner}
                          </Link>
                        ) : (
                          cardInner
                        )}

                      </article>
                    );
                  }
                )}

              </div>

            </div>

          </section>
        )}

      {/* =====================================================
          ARTICLE LOADING
      ===================================================== */}

      {articlesLoading && (

        <section className="bg-white py-10 sm:py-14">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <div className="mb-8">

              <div className="h-4 w-32 rounded bg-gray-200 animate-pulse" />

              <div className="mt-3 h-8 w-64 rounded bg-gray-200 animate-pulse" />

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">

              {[1, 2, 3].map(
                (item) => (

                  <div
                    key={item}
                    className="overflow-hidden rounded-xl border border-gray-200"
                  >

                    <div className="aspect-[16/10] bg-gray-200 animate-pulse" />

                    <div className="p-5">

                      <div className="h-3 w-20 bg-gray-200 rounded animate-pulse" />

                      <div className="mt-4 h-6 w-full bg-gray-200 rounded animate-pulse" />

                      <div className="mt-2 h-4 w-4/5 bg-gray-200 rounded animate-pulse" />

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </section>
      )}

      {/* =====================================================
          7. FAQS
      ===================================================== */}

      {visibleFaqs.length > 0 && (

        <section className="w-full bg-gray-50 py-12 sm:py-16 lg:py-20">

          <div className="max-w-[1000px] mx-auto px-5 sm:px-8">

            <div className="text-center mb-8 sm:mb-10">

              <p className="text-sm sm:text-base font-semibold text-gray-500 uppercase tracking-wide">
                FAQs
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {faqsTitle}
              </h2>

            </div>

            <div className="space-y-3">

              {visibleFaqs.map(
                (faq, index) => {

                  const isOpen =
                    openFaqIndex === index;

                  const question =
                    faq?.question ||
                    faq?.faqQuestion ||
                    faq?.q ||
                    faq?.title ||
                    "";

                  const answer =
                    faq?.answer ||
                    faq?.faqAnswer ||
                    faq?.a ||
                    faq?.description ||
                    faq?.content ||
                    "";

                  if (!question) {
                    return null;
                  }

                  return (
                    <div
                      key={
                        faq?._id ||
                        faq?.id ||
                        index
                      }
                      className={`bg-white rounded-xl border transition-all duration-300 ${
                        isOpen
                          ? "border-gray-300 shadow-md"
                          : "border-gray-100 shadow-sm"
                      }`}
                    >

                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqIndex(
                            isOpen
                              ? null
                              : index
                          )
                        }
                        className="w-full flex items-start justify-between gap-3 px-4 py-4 sm:px-5 sm:py-5 text-left"
                      >

                        <span
                          className={`text-sm sm:text-base font-semibold leading-relaxed ${
                            isOpen
                              ? "text-black"
                              : "text-gray-800"
                          }`}
                        >
                          {question}
                        </span>

                        <span
                          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 ${
                            isOpen
                              ? "bg-black rotate-180"
                              : "bg-gray-100"
                          }`}
                        >

                          <ChevronDown
                            className={`w-4 h-4 ${
                              isOpen
                                ? "text-white"
                                : "text-gray-500"
                            }`}
                          />

                        </span>

                      </button>

                      <div
                        className={`grid transition-all duration-300 ${
                          isOpen
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >

                        <div className="overflow-hidden">

                          <div className="px-4 sm:px-5 pb-5">

                            <div className="h-px bg-gray-100 mb-4" />

                            <div
                              className="text-sm sm:text-base text-gray-600 leading-relaxed prose prose-slate max-w-none"
                              dangerouslySetInnerHTML={{
                                __html: answer,
                              }}
                            />

                          </div>

                        </div>

                      </div>

                    </div>
                  );
                }
              )}

            </div>

          </div>

        </section>
      )}

      {/* =====================================================
          8. CONTENT
      ===================================================== */}

      {(content?.mainHeading ||
        content?.mainTitle ||
        content?.mainDescription ||
        content?.subDescription ||
        contentSections.length > 0) && (

        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">

          {(contentTitle ||
            content?.mainHeading) && (

            <div className="text-left">

              <p className="text-sm sm:text-base font-semibold text-gray-500 uppercase tracking-wide">
                {content?.eyebrow || " "}
              </p>

              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {contentTitle ||
                  content.mainHeading}
              </h2>

            </div>
          )}

          {content?.mainTitle && (
            <h3 className="mt-10 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              {content.mainTitle}
            </h3>
          )}

          {content?.mainDescription && (
            <div
              className="mt-5 max-w-[1050px] mx-auto text-sm sm:text-base lg:text-lg leading-8 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html:
                  content.mainDescription,
              }}
            />
          )}

          {content?.subDescription && (
            <div
              className="mt-5 max-w-[1050px] mx-auto text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html:
                  content.subDescription,
              }}
            />
          )}

          {contentSections.length > 0 && (

            <div className="mt-12 space-y-10">

              {contentSections.map(
                (
                  section,
                  index
                ) => (

                  <article
                    key={
                      section?._id ||
                      index
                    }
                    className="border-b border-gray-100 pb-10 last:border-0"
                  >

                    {section?.heading && (
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black">
                        {section.heading}
                      </h3>
                    )}

                    {section?.paragraph && (
                      <div
                        className="mt-4 max-w-[1050px] text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
                        dangerouslySetInnerHTML={{
                          __html:
                            section.paragraph,
                        }}
                      />
                    )}

                    {section?.description && (
                      <div
                        className="mt-4 max-w-[1050px] text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
                        dangerouslySetInnerHTML={{
                          __html:
                            section.description,
                        }}
                      />
                    )}

                    {Array.isArray(
                      section?.points
                    ) &&
                      section.points.length >
                        0 && (

                        <ul className="mt-6 space-y-3">

                          {section.points.map(
                            (
                              point,
                              pointIndex
                            ) => (

                              <li
                                key={
                                  pointIndex
                                }
                                className="flex gap-3 text-sm sm:text-base text-gray-700 leading-7"
                              >

                                <span className="mt-3 w-2 h-2 rounded-full bg-blue-800 shrink-0" />

                                <span>
                                  {point}
                                </span>

                              </li>
                            )
                          )}

                        </ul>
                      )}

                    {section?.image && (
                      <div className="mt-6">

                        <img
                          src={resolveImageUrl(
                            section.image
                          )}
                          alt={
                            section?.heading ||
                            title
                          }
                          className="w-full max-h-[500px] object-cover rounded-2xl"
                        />

                      </div>
                    )}

                  </article>
                )
              )}

            </div>
          )}

        </section>
      )}

      {/* =====================================================
          FLOATING WHATSAPP BUTTON

          This is only for direct user chat.

          Lead notification is handled by backend.
      ===================================================== */}

      <a
        href={`https://wa.me/919148721299?text=${encodeURIComponent(
          `Hi! I'm interested in the ${title} package. Could you please share more details?`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="
          fixed
          bottom-5
          right-5
          sm:bottom-6
          sm:right-6
          z-50
          w-12
          h-12
          sm:w-14
          sm:h-14
          rounded-full
          bg-[#25d366]
          hover:bg-[#1ebe5d]
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          hover:scale-110
          transition-all
          duration-300
        "
      >
        <FaWhatsapp className="w-7 h-7 sm:w-8 sm:h-8" />
      </a>

      {/* =====================================================
          TOASTER

          Success:
          "Query Form Submitted Successfully"

          Error:
          Actual submission failure only.
      ===================================================== */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

    </main>
  );
}