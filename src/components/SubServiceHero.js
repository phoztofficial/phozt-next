"use client";
import { resolveImageUrl } from "../helper/imageUrl";

import React from "react";

import { buildHeroHeadline } from "@/utils/heroHeadline";

/**
 * SubServiceHero
 *
 * Shows the subservice banner image, headline and description.
 */
export default function SubServiceHero({ subServiceData = {} }) {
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
     UI
  ========================================================= */

  return (
    <section className="max-w-[1400px] mx-auto">
      <div className="px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 lg:py-14">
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
      </div>
    </section>
  );
}