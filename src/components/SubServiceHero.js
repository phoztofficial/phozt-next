"use client";

import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { buildHeroHeadline } from "@/utils/heroHeadline";
import { apiCreatePublicLead } from "@/helper/api";

/**
 * SubServiceHero
 *
 * Reused from PackageDetailPage's hero section (banner image,
 * title, description, and the lead-capture booking form) so
 * subservice pages ([slugUrl]/page.js -> Service.js, when
 * isSubServicePage(slugUrl) is true) get the same hero design
 * as full package detail pages.
 *
 * Props:
 * - subServiceData: { title, description, bannerImage }
 * - serviceName: prefills the "Service Required" field in the form
 */
export default function SubServiceHero({
  subServiceData = {},
  serviceName = "",
}) {
  const title = subServiceData?.title || "Professional Services";
  const description = subServiceData?.description || "";
  const bannerImage = subServiceData?.bannerImage || "";
  const heroHeadline = buildHeroHeadline(title);

  const [form, setForm] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
    location: "",
    service: serviceName || title,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      // digits only, max 10 — matches the backend's contact number validation
      setForm((prev) => ({
        ...prev,
        phone: value.replace(/\D/g, "").slice(0, 10),
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(form.phone)) {
      toast.error("Please enter a valid 10-digit WhatsApp number");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        name: form.name,
        contact: form.phone,
        email: form.email,
        address: form.location,
        requirementDetails: `Interested in: ${form.service || title}`,
        eventBudget: "",
        // TODO: confirm the actual slug field on subServiceData
        // (e.g. subServiceData?.slug) if it differs from title
        serviceSlug: subServiceData?.slug || title,
      };

      const response = await apiCreatePublicLead(payload);

      if (response?.data?.success) {
        toast.success("Request submitted successfully!");

        setForm({
          name: "",
          countryCode: "+91",
          phone: "",
          email: "",
          location: "",
          service: serviceName || title,
        });

        // Open WhatsApp as well, same as before
        const waHref = `https://wa.me/919148721299?text=${encodeURIComponent(
          `Hi! I'm interested in the "${
            title || "Event Package"
          }" package. Could you please share more details?`
        )}`;
        window.open(waHref, "_blank");
      } else {
        toast.error(response?.data?.message || "Submission failed");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const underlineInputClass =
    "w-full bg-transparent border-0 border-b border-gray-300 px-0 py-2 sm:py-2.5 text-xs sm:text-sm text-black placeholder:text-gray-400 outline-none focus:border-blue-800 transition-colors";

  return (
    <section className="max-w-[1400px] mx-auto mt-4 sm:mt-10 md:mt-14 lg:mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 sm:gap-10 lg:gap-14 items-start px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 lg:py-14">
        {/* LEFT CONTENT */}
        <div className="text-left">
          {bannerImage && (
            <img
              src={bannerImage}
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

        {/* BOOKING FORM */}
        <div className="w-full max-w-[380px] mx-auto lg:mx-0 lg:ml-auto rounded-2xl bg-white p-4 sm:p-7 shadow-[0_-8px_24px_-4px_rgba(30,64,175,0.25),0_8px_24px_-4px_rgba(30,64,175,0.25)]">
          <p className="text-sm sm:text-lg font-bold text-black mb-4 sm:mb-6">
            Fill the Form And get call back by 5 Min
          </p>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className={underlineInputClass}
            />

            <div className="flex gap-2 items-end">
              <select
                name="countryCode"
                value={form.countryCode}
                onChange={handleChange}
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
                className={underlineInputClass}
              />
            </div>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className={underlineInputClass}
            />

            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Your Location"
              required
              className={underlineInputClass}
            />

            <input
              type="text"
              name="service"
              value={form.service}
              onChange={handleChange}
              placeholder="Service Required"
              className={underlineInputClass}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 sm:h-12 rounded-lg bg-blue-800 hover:bg-gray-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide shadow-lg shadow-blue-400/50 transition disabled:opacity-60"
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