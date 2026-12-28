"use client";

import { resolveImageUrl } from "../helper/imageUrl";
// src/components/GallerySection.jsx

import React from "react";

export default function GallerySection({
  sectionTitle = "Gallery",
  images = [],
}) {
  const hasImages =
    Array.isArray(images) && images.length > 0;

  /*
   * Supports:
   * - .jpg
   * - .jpeg
   * - .png
   * - .webp
   * - .gif
   * - .avif
   * - .svg
   * - Cloudinary URLs
   * - Absolute URLs
   * - Uploaded image objects
   */

  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    // Direct URL string
    if (typeof image === "string") {
      return image.trim();
    }

    // Object formats
    if (typeof image === "object") {
      return (
        image?.url ||
        image?.imageUrl ||
        image?.src ||
        image?.secure_url ||
        image?.secureUrl ||
        image?.path ||
        image?.fileUrl ||
        image?.image ||
        ""
      );
    }

    return "";
  };

  const getVendorName = (image) => {
    if (
      !image ||
      typeof image !== "object"
    ) {
      return "";
    }

    return (
      image?.vendorName ||
      image?.vendor ||
      image?.name ||
      ""
    );
  };

  const getCaption = (image) => {
    if (
      !image ||
      typeof image !== "object"
    ) {
      return "";
    }

    return (
      image?.caption ||
      image?.description ||
      ""
    );
  };

  const getAltText = (image, index) => {
    if (
      image &&
      typeof image === "object"
    ) {
      return (
        image?.alt ||
        image?.altText ||
        image?.title ||
        getCaption(image) ||
        getVendorName(image) ||
        `Gallery image ${index + 1}`
      );
    }

    return `Gallery image ${index + 1}`;
  };

  return (
    <section className="py-8 sm:py-16 px-4 max-w-7xl mx-auto">
      {/* Section Heading */}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 sm:mb-10">
        {sectionTitle || "Photography Gallery"}
      </h2>

      {/* Empty State */}
      {!hasImages && (
        <p className="text-sm text-gray-400">
          No gallery images added yet.
        </p>
      )}

      {/* Gallery */}
      {hasImages && (
        <div className="columns-1 sm:columns-3 lg:columns-5 gap-3 sm:gap-4">
          {images.map((image, index) => {
            const imageUrl = getImageUrl(image);

            const vendorName =
              getVendorName(image);

            const caption =
              getCaption(image);

            const altText =
              getAltText(image, index);

            /*
             * Skip invalid image entries
             */
            if (!imageUrl) {
              return null;
            }

            return (
              <div
                key={
                  image?._id ||
                  image?.id ||
                  imageUrl ||
                  index
                }
                className="mb-3 sm:mb-4 break-inside-avoid rounded-2xl border border-gray-200 overflow-hidden bg-gray-50"
              >
                <div className="relative">
                  {/* 
                    Native <img> supports:
                    JPG / JPEG / PNG / WebP /
                    GIF / AVIF / SVG and more.
                  */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveImageUrl(imageUrl)}
                    alt={altText}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover block"
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />

                  {/* Vendor Name */}
                  {vendorName && (
                    <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-gray-100/95 text-gray-800 text-[9px] sm:text-xs font-semibold uppercase tracking-wide px-2.5 sm:px-3 py-1 rounded-full shadow-sm">
                      {vendorName}
                    </span>
                  )}
                </div>

                {/* Caption */}
                {caption && (
                  <p className="px-3 py-2 text-sm text-gray-600">
                    {caption}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}