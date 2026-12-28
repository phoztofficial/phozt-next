"use client";
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { buildHeroHeadline } from "@/utils/heroHeadline";
import { apiCreatePublicLead } from "@/helper/api";

/**
 * SubServiceHero
 *
 * Submission flow:
 *
 * 1. User fills the form.
 * 2. Frontend sends the dynamic subservice information to backend.
 * 3. Backend saves the lead in PublicLead.
 * 4. Backend sends the same lead to the client WhatsApp.
 * 5. Success toast is shown ONLY when:
 *      - leadSaved === true
 *      - whatsappSent === true
 *
 * If WhatsApp fails after the lead is saved:
 * - The lead remains saved in Admin Portal.
 * - Success toast is NOT shown.
 */
export default function SubServiceHero({
  subServiceData = {},
  serviceName = "",
}) {
  /* =========================================================
     SUBSERVICE DATA
  ========================================================= */

  const title =
    subServiceData?.title ||
    subServiceData?.pageTitle ||
    subServiceData?.subServiceName ||
    subServiceData?.name ||
    subServiceData?.basicInfo?.pageTitle ||
    "Professional Services";

  const description =
    subServiceData?.description ||
    subServiceData?.subServiceDescription ||
    subServiceData?.basicInfo?.h1Description ||
    "";

  const bannerImage =
    subServiceData?.bannerImage ||
    subServiceData?.image ||
    subServiceData?.banner ||
    subServiceData?.basicInfo?.bannerImage ||
    "";

  const heroHeadline = buildHeroHeadline(title);

  /* =========================================================
     DYNAMIC SUBSERVICE SLUG
     
     Admin-created subservices can expose the slug in
     different fields depending on the API response.
  ========================================================= */

  const serviceSlug =
    subServiceData?.slug ||
    subServiceData?.slugUrl ||
    subServiceData?.subServiceSlug ||
    subServiceData?.basicInfo?.slugUrl ||
    subServiceData?.basicInfo?.slug ||
    "";

  /* =========================================================
     DYNAMIC SUBSERVICE ID
  ========================================================= */

  const subServiceId =
    subServiceData?._id ||
    subServiceData?.id ||
    subServiceData?.subServiceId ||
    subServiceData?.subService?._id ||
    subServiceData?.subService?.id ||
    "";

  /* =========================================================
     SERVICE NAME
  ========================================================= */

  const resolvedServiceName =
    serviceName ||
    subServiceData?.subServiceName ||
    subServiceData?.serviceName ||
    subServiceData?.name ||
    subServiceData?.basicInfo?.pageTitle ||
    title;

  /* =========================================================
     FORM STATE
  ========================================================= */

  const [form, setForm] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
    location: "",
    service: resolvedServiceName,
  });

  const [loading, setLoading] = useState(false);

  /* =========================================================
     HANDLE INPUT CHANGE
  ========================================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    /* Phone should contain numbers only */
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);

      setForm((prev) => ({
        ...prev,
        phone: digitsOnly,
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
      service: resolvedServiceName,
    });
  };

  /* =========================================================
     SUBMIT FORM
  ========================================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* Prevent duplicate submissions */
    if (loading) {
      return;
    }

    /* ---------------------------------------------------------
       VALIDATION
    --------------------------------------------------------- */

    if (!form.name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      toast.error("Please enter a valid 10-digit WhatsApp number");
      return;
    }

    if (!form.location.trim()) {
      toast.error("Please enter your location");
      return;
    }

    setLoading(true);

    try {
      /* -------------------------------------------------------
         GET THE CURRENT DYNAMIC SUBSERVICE

         This is important because the page may have been
         created by Admin and each page can represent a
         different subservice.
      ------------------------------------------------------- */

      const currentServiceSlug =
        serviceSlug ||
        subServiceData?.basicInfo?.slugUrl ||
        subServiceData?.slugUrl ||
        subServiceData?.slug ||
        "";

      const currentServiceName =
        form.service?.trim() ||
        resolvedServiceName ||
        title;

      /* -------------------------------------------------------
         PAYLOAD

         This is sent to the same backend public-lead API
         used by the working enquiry form.
      ------------------------------------------------------- */

      const payload = {
        name: form.name.trim(),

        /*
         * Backend currently validates the contact as a
         * 10-digit number, so we send the number without
         * country code.
         */
        contact: form.phone,

        email: form.email.trim(),

        address: form.location.trim(),

        requirementDetails:
          form.service?.trim() ||
          `Interested in: ${currentServiceName}`,

        eventBudget: "",

        /*
         * IMPORTANT:
         * Send the actual Admin-created subservice slug.
         */
        serviceSlug: currentServiceSlug || title,

        /*
         * Keep service name so Admin Portal and WhatsApp
         * notification contain meaningful information.
         */
        serviceName: currentServiceName,

        /*
         * Send the subservice ID whenever available.
         */
        ...(subServiceId
          ? {
              subServiceId,
            }
          : {}),

        /*
         * Helps identify that this lead came from a
         * dynamically generated subservice page.
         */
        source: "subservice-page",
      };

      console.log(
        "========================================"
      );
      console.log("SUBSERVICE LEAD SUBMISSION");
      console.log(
        "========================================"
      );
      console.log("Subservice ID:", subServiceId);
      console.log("Subservice slug:", currentServiceSlug);
      console.log("Subservice name:", currentServiceName);
      console.log("Payload:", payload);

      /* -------------------------------------------------------
         SEND TO BACKEND
      ------------------------------------------------------- */

      const response = await apiCreatePublicLead(payload);

      const responseData = response?.data;

      console.log(
        "SUBSERVICE LEAD BACKEND RESPONSE:",
        responseData
      );

      /* =======================================================
         SUCCESS

         Both operations must succeed:

         leadSaved === true
         whatsappSent === true
      ======================================================= */

      if (
        responseData?.success === true &&
        responseData?.leadSaved === true &&
        responseData?.whatsappSent === true
      ) {
        toast.success("Query Form Submitted Successfully");

        resetForm();

        return;
      }

      /* =======================================================
         LEAD SAVED BUT WHATSAPP FAILED

         Do NOT show success.

         The Admin Portal will still have the lead because
         the backend saved it before attempting WhatsApp.
      ======================================================= */

      if (
        responseData?.leadSaved === true &&
        responseData?.whatsappSent === false
      ) {
        toast.error(
          "Query was saved, but WhatsApp notification could not be sent. Please try again."
        );

        return;
      }

      /* =======================================================
         OTHER BACKEND FAILURE
      ======================================================= */

      toast.error(
        responseData?.message ||
          "Unable to submit the query. Please try again."
      );
    } catch (error) {
      console.error(
        "========================================"
      );
      console.error("SUBSERVICE LEAD SUBMISSION ERROR");
      console.error(
        "========================================"
      );
      console.error(error);

      /*
       * Backend returns HTTP 502 when:
       *
       * 1. Lead was successfully saved.
       * 2. WhatsApp notification failed.
       *
       * Axios therefore enters catch().
       *
       * We must inspect error.response.data.
       */

      const errorData = error?.response?.data;

      console.error(
        "Backend error response:",
        errorData
      );

      /* -------------------------------------------------------
         LEAD SAVED BUT WHATSAPP FAILED
      ------------------------------------------------------- */

      if (
        errorData?.leadSaved === true &&
        errorData?.whatsappSent === false
      ) {
        toast.error(
          "Query was saved, but WhatsApp notification could not be sent. Please try again."
        );

        return;
      }

      /* -------------------------------------------------------
         NORMAL ERROR
      ------------------------------------------------------- */

      toast.error(
        errorData?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     INPUT STYLE
  ========================================================= */

  const underlineInputClass =
    "w-full bg-transparent border-0 border-b border-gray-300 px-0 py-2 sm:py-2.5 text-xs sm:text-sm text-black placeholder:text-gray-400 outline-none focus:border-blue-800 transition-colors";

  /* =========================================================
     UI
  ========================================================= */

  return (
    <section className="max-w-[1400px] mx-auto mt-4 sm:mt-10 md:mt-14 lg:mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 sm:gap-10 lg:gap-14 items-start px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 lg:py-14">

        {/* ===================================================
            LEFT CONTENT
        =================================================== */}

        <div className="text-left">
          {bannerImage && (
            <img
              src={resolveImageUrl(bannerImage)}
              alt={title}
              className="w-full h-56 sm:h-72 md:h-80 object-cover rounded-2xl mb-6"
            />
          )}

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[44px] leading-tight font-extrabold tracking-tight text-blue-800 max-w-[950px]">
            {heroHeadline}
          </h1>

          {description && (
            <p className="mt-4 sm:mt-6 max-w-[700px] text-xs sm:text-base md:text-lg leading-relaxed text-slate-600">
              {description}
            </p>
          )}
        </div>

        {/* ===================================================
            BOOKING / QUERY FORM
        =================================================== */}

        <div className="w-full max-w-[380px] mx-auto lg:mx-0 lg:ml-auto rounded-2xl bg-white p-4 sm:p-7 shadow-[0_-8px_24px_-4px_rgba(30,64,175,0.25),0_8px_24px_-4px_rgba(30,64,175,0.25)]">

          <p className="text-sm sm:text-lg font-bold text-black mb-4 sm:mb-6">
            Fill the Form And get call back by 5 Min
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 sm:space-y-6"
          >
            {/* =================================================
                NAME
            ================================================= */}

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              disabled={loading}
              className={underlineInputClass}
            />

            {/* =================================================
                PHONE
            ================================================= */}

            <div className="flex gap-2 items-end">
              <select
                name="countryCode"
                value={form.countryCode}
                onChange={handleChange}
                disabled={loading}
                className="bg-transparent border-0 border-b border-gray-300 pb-2 sm:pb-2.5 text-xs sm:text-sm text-black outline-none focus:border-blue-800 transition-colors w-[60px] sm:w-[72px] shrink-0"
              >
                <option value="+91">IN +91</option>
                <option value="+1">US +1</option>
                <option value="+44">UK +44</option>
                <option value="+971">AE +971</option>
              </select>

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Mobile Number"
                required
                disabled={loading}
                inputMode="numeric"
                maxLength={10}
                className={underlineInputClass}
              />
            </div>

            {/* =================================================
                EMAIL
            ================================================= */}

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              disabled={loading}
              className={underlineInputClass}
            />

            {/* =================================================
                LOCATION
            ================================================= */}

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Your Location"
              required
              disabled={loading}
              className={underlineInputClass}
            />

            {/* =================================================
                SERVICE
            ================================================= */}

            <input
              type="text"
              name="service"
              value={form.service}
              onChange={handleChange}
              placeholder="Service Required"
              disabled={loading}
              className={underlineInputClass}
            />

            {/* =================================================
                SUBMIT
            ================================================= */}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 sm:h-12 rounded-lg bg-blue-800 hover:bg-gray-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide shadow-lg shadow-blue-400/50 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
}