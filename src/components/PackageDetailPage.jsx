"use client";

import React, { useState } from "react";
import { buildHeroHeadline } from "@/utils/heroHeadline";

export default function PackageDetailPage({
  packageData = {},
}) {
  /* =====================================================
     BASIC DATA
  ===================================================== */

  const title =
    packageData?.title ||
    packageData?.subServiceName ||
    packageData?.name ||
    "Professional Photography For Wedding";

  // FIX #1: no hardcoded fallback sentence anymore —
  // if description is empty, this stays empty and the
  // paragraph below simply doesn't render.
  const description =
    packageData?.description ||
    packageData?.subServiceDescription ||
    "";

  const serviceName =
    packageData?.serviceName ||
    packageData?.category ||
    title;

  // Dynamic H1: "Best professional photographer for the <event name>",
  // derived from the title with words like "Photography"/"Service"/
  // "Package" stripped out (e.g. "Naming Ceremony Photography" ->
  // "Best professional photographer for the Naming Ceremony").
  const heroHeadline = buildHeroHeadline(title);

  /* =====================================================
     ADMIN PANEL DATA
  ===================================================== */

  const basicInfo = packageData?.basicInfo || {};
  const gallery = packageData?.gallery || {};
  const pricingPackages =
    packageData?.pricingPackages || {};
  const internalLinks =
    packageData?.internalLinks || {};
  const detailReviews =
    packageData?.detailReviews || [];
  const articles =
    packageData?.articles || [];
  const faqs =
    packageData?.faqs || [];
  const content =
    packageData?.content || {};

  const galleryImages =
    Array.isArray(gallery?.images)
      ? gallery.images
      : [];

  const packages =
    Array.isArray(pricingPackages?.packages)
      ? pricingPackages.packages
      : [];

  const linkPairs =
    Array.isArray(internalLinks?.linkPairs)
      ? internalLinks.linkPairs
      : [];

  const contentSections =
    Array.isArray(content?.sections)
      ? content.sections
      : [];

  /* =====================================================
     DEBUG: has ANY below-hero content been filled in?
     This drives the dev-only empty-state banner below.
  ===================================================== */

  const hasAnyBelowHeroContent =
    galleryImages.length > 0 ||
    Boolean(pricingPackages?.sectionTitle) ||
    packages.length > 0 ||
    linkPairs.length > 0 ||
    detailReviews.length > 0 ||
    articles.length > 0 ||
    faqs.length > 0 ||
    Boolean(content?.mainHeading) ||
    Boolean(content?.mainTitle) ||
    Boolean(content?.mainDescription) ||
    Boolean(content?.subDescription) ||
    contentSections.length > 0;

  const isDev =
    process.env.NODE_ENV === "development";

  /* =====================================================
     FORM
  ===================================================== */

  const [form, setForm] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
    location: "",
    service: serviceName,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Package enquiry:", {
      ...form,
      package: title,
    });

    // Add API submission here
  };

  const underlineInputClass =
    "w-full bg-transparent border-0 border-b border-gray-300 px-0 py-2 sm:py-2.5 text-xs sm:text-sm text-black placeholder:text-gray-400 outline-none focus:border-blue-800 transition-colors";

  return (
    <main className="w-full bg-white">

      {/* =====================================================
          1. HERO
      ===================================================== */}

      <section className="max-w-[1400px] mx-auto mt-4 sm:mt-10 md:mt-14 lg:mt-16">

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 sm:gap-10 lg:gap-14 items-start px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 lg:py-14">

          {/* LEFT CONTENT */}

          <div className="text-left">

            {/* BANNER IMAGE — uploaded in admin panel under
                Page Settings > Banner Image. Was previously saved
                to basicInfo.bannerImage but never rendered. */}

            {basicInfo?.bannerImage && (
              <img
                src={basicInfo.bannerImage}
                alt={title}
                className="w-full h-56 sm:h-72 md:h-80 object-cover rounded-2xl mb-6"
              />
            )}

            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[44px] leading-tight font-extrabold tracking-tight text-blue-800 max-w-[950px]">
              {heroHeadline}
            </h1>

            {/* FIX #1: only renders if description was actually filled in */}
            {description && (
              <p className="mt-4 sm:mt-6 max-w-[700px] text-xs sm:text-base md:text-lg leading-relaxed text-slate-600">
                {description}
              </p>
            )}

            {basicInfo?.h1Description && (
              <p className="mt-4 max-w-[750px] text-sm sm:text-base leading-relaxed text-slate-500">
                {basicInfo.h1Description}
              </p>
            )}

          </div>

          {/* BOOKING FORM */}

          <div className="w-full max-w-[380px] mx-auto lg:mx-0 lg:ml-auto rounded-2xl bg-white p-4 sm:p-7 shadow-[0_-8px_24px_-4px_rgba(30,64,175,0.25),0_8px_24px_-4px_rgba(30,64,175,0.25)]">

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
                className={underlineInputClass}
              />

              {/* PHONE */}

              <div className="flex gap-2 items-end">

                <select
                  name="countryCode"
                  value={form.countryCode}
                  onChange={handleChange}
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
                  className={underlineInputClass}
                />

              </div>

              {/* EMAIL */}

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className={underlineInputClass}
              />

              {/* LOCATION */}

              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Your Location"
                required
                className={underlineInputClass}
              />

              {/* SERVICE */}

              <input
                type="text"
                name="service"
                value={form.service}
                onChange={handleChange}
                placeholder="Service Required"
                className={underlineInputClass}
              />

              {/* SUBMIT */}

              <button
                type="submit"
                className="w-full h-10 sm:h-12 rounded-lg bg-blue-800 hover:bg-gray-800 text-white font-bold text-xs sm:text-sm uppercase tracking-wide shadow-lg shadow-blue-400/50 transition"
              >
                Submit
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* =====================================================
          DEV-ONLY EMPTY STATE BANNER
      ===================================================== */}

      {isDev && !hasAnyBelowHeroContent && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-800">
            <p className="font-bold">
              Dev notice: no below-hero content found
            </p>
            <p className="mt-1">
              packageData was received, but gallery, pricingPackages,
              internalLinks, detailReviews, articles, faqs, and content
              are all empty. Fill these in from the admin panel, or
              check that this component is receiving the latest fetch
              response (no stale cache).
            </p>
          </div>
        </section>
      )}

      {/* =====================================================
          2. GALLERY
      ===================================================== */}

      {galleryImages.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
            {gallery?.sectionTitle || "Gallery"}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-7">

            {galleryImages.map((image, index) => (
              <div
                key={image?._id || index}
                className="overflow-hidden rounded-xl bg-gray-100"
              >

                {image?.url && (
                  <img
                    src={image.url}
                    alt={image.caption || title}
                    className="w-full h-48 sm:h-56 object-cover hover:scale-105 transition-transform duration-300"
                  />
                )}

                {image?.caption && (
                  <p className="p-3 text-sm text-gray-600">
                    {image.caption}
                  </p>
                )}

              </div>
            ))}

          </div>

        </section>
      )}

      {/* =====================================================
          3. PRICING PACKAGES
      ===================================================== */}

      {(pricingPackages?.sectionTitle ||
        packages.length > 0) && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          {pricingPackages?.sectionTitle && (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
              {pricingPackages.sectionTitle}
            </h2>
          )}

          {pricingPackages?.description && (
            <div
              className="mt-4 max-w-[1000px] text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html: pricingPackages.description,
              }}
            />
          )}

          {packages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

              {packages.map((pkg, index) => (
                <div
                  key={pkg?._id || index}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >

                  {pkg?.title && (
                    <h3 className="text-xl font-bold text-blue-800">
                      {pkg.title}
                    </h3>
                  )}

                  {pkg?.subtitle && (
                    <p className="mt-2 text-sm text-gray-500">
                      {pkg.subtitle}
                    </p>
                  )}

                  {pkg?.priceRange && (
                    <p className="mt-4 text-2xl font-bold text-gray-900">
                      {pkg.priceRange}
                    </p>
                  )}

                  {Array.isArray(pkg?.rows) &&
                    pkg.rows.length > 0 && (
                      <div className="mt-5 space-y-3">

                        {pkg.rows.map((row, rowIndex) => (
                          <div
                            key={row?._id || rowIndex}
                            className="border-b border-gray-100 pb-3"
                          >

                            {/* FIX #2: label only renders if present */}
                            {row?.label && (
                              <p className="font-semibold text-gray-800">
                                {row.label}
                              </p>
                            )}

                            {Array.isArray(row?.values) &&
                              row.values.length > 0 && (
                                <ul className="mt-1 space-y-1">

                                  {row.values.map(
                                    (value, valueIndex) => (
                                      <li
                                        key={valueIndex}
                                        className="text-sm text-gray-600"
                                      >
                                        {value}
                                      </li>
                                    )
                                  )}

                                </ul>
                              )}

                          </div>
                        ))}

                      </div>
                    )}

                  {pkg?.buttonText && (
                    <button
                      type="button"
                      className="mt-6 w-full rounded-lg bg-blue-800 px-4 py-3 text-sm font-bold text-white hover:bg-gray-800 transition"
                    >
                      {pkg.buttonText}
                    </button>
                  )}

                </div>
              ))}

            </div>
          )}

        </section>
      )}

      {/* =====================================================
          4. INTERNAL LINKS
      ===================================================== */}

      {linkPairs.filter((link) => link?.blockName && link?.linkUrl).length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl font-bold text-blue-800">
            Internal Links
          </h2>

          <div className="flex flex-wrap gap-3 mt-6">

            {/* FIX #3: only render links with both a name and a URL */}
            {linkPairs
              .filter((link) => link?.blockName && link?.linkUrl)
              .map((link, index) => (
              <a  
                  key={link?._id || index}
                  href={link.linkUrl}
                  className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800 hover:bg-blue-800 hover:text-white transition"
                >
                  {link.blockName}
                </a>
              ))}

          </div>

        </section>
      )}

      {/* =====================================================
          5. REVIEWS
      ===================================================== */}

      {detailReviews.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
            Customer Reviews
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

            {detailReviews
              .filter(
                (review) =>
                  review?.display !== false
              )
              .map((review, index) => (
                <div
                  key={review?._id || index}
                  className="rounded-2xl border border-gray-200 p-6 bg-white shadow-sm"
                >

                  <div className="flex items-center justify-between gap-4">

                    {/* FIX #4: reviewer name only renders if present */}
                    {review?.reviewerName && (
                      <h3 className="font-bold text-gray-900">
                        {review.reviewerName}
                      </h3>
                    )}

                    <span className="text-yellow-500">
                      {"★".repeat(
                        Math.min(
                          5,
                          Number(review?.rating) || 5
                        )
                      )}
                    </span>

                  </div>

                  {review?.reviewerContent && (
                    <p className="mt-4 text-sm sm:text-base leading-7 text-gray-600">
                      {review.reviewerContent}
                    </p>
                  )}

                </div>
              ))}

          </div>

        </section>
      )}

      {/* =====================================================
          6. ARTICLES
      ===================================================== */}

      {articles.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
            Articles
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {articles.map((article, index) => {

              const articleData =
                typeof article === "object"
                  ? article
                  : {};

              return (
                <article
                  key={
                    articleData?._id ||
                    article ||
                    index
                  }
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
                >

                  {articleData?.image && (
                    <img
                      src={articleData.image}
                      alt={
                        articleData?.title ||
                        title
                      }
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  )}

                  {articleData?.title && (
                    <h3 className="mt-4 text-lg font-bold text-gray-900">
                      {articleData.title}
                    </h3>
                  )}

                  {articleData?.description && (
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      {articleData.description}
                    </p>
                  )}

                  {articleData?.slugUrl && (
                 <a   
                      href={`/articles/${articleData.slugUrl}`}
                      className="inline-block mt-4 text-sm font-semibold text-blue-800 hover:underline"
                    >
                      Read More
                    </a>
                  )}

                </article>
              );
            })}

          </div>

        </section>
      )}

      {/* =====================================================
          7. FAQS
      ===================================================== */}

      {faqs.length > 0 && (
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
            Frequently Asked Questions
          </h2>

          <div className="mt-8 space-y-5">

            {faqs
              .filter(
                (faq) =>
                  faq?.display !== false
              )
              .sort(
                (a, b) =>
                  (a?.sortOrder || 0) -
                  (b?.sortOrder || 0)
              )
              .map((faq, index) => (
                <div
                  key={faq?._id || index}
                  className="border-b border-gray-200 pb-5"
                >

                  {/* FIX #5: question only renders if present */}
                  {faq?.question && (
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                  )}

                  {faq?.answer && (
                    <div
                      className="mt-2 text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
                      dangerouslySetInnerHTML={{
                        __html: faq.answer,
                      }}
                    />
                  )}

                </div>
              ))}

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
        <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 pb-20">

          {/* MAIN HEADING */}

          {content?.mainHeading && (
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-800">
              {content.mainHeading}
            </h2>
          )}

          {/* MAIN TITLE */}

          {content?.mainTitle && (
            <h3 className="mt-6 text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
              {content.mainTitle}
            </h3>
          )}

          {/* MAIN DESCRIPTION */}

          {content?.mainDescription && (
            <div
              className="mt-5 max-w-[1050px] text-sm sm:text-base lg:text-lg leading-8 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html:
                  content.mainDescription,
              }}
            />
          )}

          {/* SUB DESCRIPTION */}

          {content?.subDescription && (
            <div
              className="mt-5 max-w-[1050px] text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
              dangerouslySetInnerHTML={{
                __html:
                  content.subDescription,
              }}
            />
          )}

          {/* DYNAMIC CONTENT SECTIONS */}

          {contentSections.length > 0 && (
            <div className="mt-10 space-y-10">

              {contentSections.map(
                (section, index) => (
                  <div
                    key={
                      section?._id ||
                      index
                    }
                    className="border-b border-gray-100 pb-8 last:border-0"
                  >

                    {/* SECTION HEADING */}

                    {section?.heading && (
                      <h3 className="text-xl sm:text-2xl font-bold text-blue-800">
                        {section.heading}
                      </h3>
                    )}

                    {/* PARAGRAPH */}

                    {section?.paragraph && (
                      <div
                        className="mt-4 max-w-[1000px] text-sm sm:text-base leading-7 text-gray-600 prose prose-slate"
                        dangerouslySetInnerHTML={{
                          __html:
                            section.paragraph,
                        }}
                      />
                    )}

                    {/* POINTS */}

                    {Array.isArray(
                      section?.points
                    ) &&
                      section.points.length > 0 && (
                        <ul className="mt-5 space-y-3">

                          {section.points.map(
                            (
                              point,
                              pointIndex
                            ) => (
                              <li
                                key={
                                  pointIndex
                                }
                                className="flex gap-3 text-sm sm:text-base text-gray-700"
                              >

                                <span className="mt-2 w-2 h-2 rounded-full bg-blue-800 shrink-0" />

                                <span>
                                  {point}
                                </span>

                              </li>
                            )
                          )}

                        </ul>
                      )}

                  </div>
                )
              )}

            </div>
          )}

        </section>
      )}

    </main>
  );
}