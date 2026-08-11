// src/components/GallerySection.jsx
"use client";

import React from "react";

export default function GallerySection({
  sectionTitle = "Gallery",
  images = [],
}) {
  const hasImages = Array.isArray(images) && images.length > 0;

  return (
    <section className="py-8 sm:py-16 px-4 max-w-7xl mx-auto">
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 sm:mb-10">
        {sectionTitle || "Photography Gallery"}
      </h2>

      {!hasImages && (
        <p className="text-sm text-gray-400">No gallery images added yet.</p>
      )}

      {hasImages && (
<div className="columns-1 sm:columns-3 lg:columns-5 gap-3 sm:gap-4">          {images.map((image, index) => {
            const imageUrl =
              typeof image === "string"
                ? image
                : image?.url || image?.imageUrl || image?.src;

            const vendorName =
              typeof image === "object"
                ? image?.vendorName || image?.vendor || image?.name
                : null;

            const caption =
              typeof image === "object" ? image?.caption || "" : "";

            const altText =
              (typeof image === "object" && (image?.alt || image?.title)) ||
              caption ||
              vendorName ||
              `Gallery image ${index + 1}`;

            if (!imageUrl) return null;

            return (
              <div
                key={image?._id || image?.id || index}
                className="mb-3 sm:mb-4 break-inside-avoid rounded-2xl border border-gray-200 overflow-hidden bg-gray-50"
              >
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt={altText}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover block"
                  />

                  {vendorName && (
                    <span
                      className="
                        absolute
                        bottom-2
                        left-2
                        sm:bottom-3
                        sm:left-3
                        bg-gray-100/95
                        text-gray-800
                        text-[9px]
                        sm:text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        px-2.5
                        sm:px-3
                        py-1
                        rounded-full
                        shadow-sm
                      "
                    >
                      {vendorName}
                    </span>
                  )}
                </div>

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