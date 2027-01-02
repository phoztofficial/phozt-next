"use client";

import { resolveImageUrl } from "../helper/imageUrl";
// src/components/GallerySection.jsx

import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function GallerySection({ images = [] }) {
  /*
   * Supports:
   * - .jpg, .jpeg, .png, .webp, .gif, .avif, .svg
   * - Cloudinary URLs
   * - Absolute URLs
   * - Uploaded image objects
   */
  const getImageUrl = (image) => {
    if (!image) return "";

    // Direct URL string
    if (typeof image === "string") return image.trim();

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
    if (!image || typeof image !== "object") return "";
    return image?.vendorName || image?.vendor || image?.name || "";
  };

  const getCaption = (image) => {
    if (!image || typeof image !== "object") return "";
    return image?.caption || image?.description || "";
  };

  const getAltText = (image, index) => {
    if (image && typeof image === "object") {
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

  /* Skip invalid image entries */
  const photos = (Array.isArray(images) ? images : []).filter((image) =>
    getImageUrl(image)
  );

  const hasImages = photos.length > 0;

  /* =========================================================
     PHOTO VIEWER
  ========================================================= */

  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null && activeIndex < photos.length;
  const total = photos.length;

  const close = () => setActiveIndex(null);
  const showPrevious = () =>
    setActiveIndex((i) => (i - 1 + total) % total);
  const showNext = () => setActiveIndex((i) => (i + 1) % total);

  // Keyboard controls and page scroll lock while the viewer is open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, total]);

  const arrowClass =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2 sm:p-3 text-white hover:bg-white/30";

  return (
    <section className="py-8 sm:py-16 px-4 max-w-7xl mx-auto">
      {/* Section Heading */}
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 sm:mb-10">
        Explore Our Work
      </h2>

      {/* Empty State */}
      {!hasImages && (
        <p className="text-sm text-gray-400">No gallery images added yet.</p>
      )}

      {/* Gallery */}
      {hasImages && (
        <div className="columns-1 sm:columns-3 lg:columns-5 gap-3 sm:gap-4">
          {photos.map((image, index) => {
            const imageUrl = getImageUrl(image);
            const vendorName = getVendorName(image);
            const caption = getCaption(image);
            const altText = getAltText(image, index);

            return (
              <div
                key={image?._id || image?.id || imageUrl || index}
                className="mb-3 sm:mb-4 break-inside-avoid rounded-2xl border border-gray-200 overflow-hidden bg-gray-50"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View ${altText}`}
                  className="relative block w-full cursor-zoom-in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveImageUrl(imageUrl)}
                    alt={altText}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover block"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Vendor Name */}
                  {vendorName && (
                    <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-gray-100/95 text-gray-800 text-[9px] sm:text-xs font-semibold uppercase tracking-wide px-2.5 sm:px-3 py-1 rounded-full shadow-sm">
                      {vendorName}
                    </span>
                  )}
                </button>

                {/* Caption */}
                {caption && (
                  <p className="px-3 py-2 text-sm text-gray-600">{caption}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Full-screen viewer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={close}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-4"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveImageUrl(getImageUrl(photos[activeIndex]))}
            alt={getAltText(photos[activeIndex], activeIndex)}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
          />

          <button
            type="button"
            autoFocus
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 rounded-full bg-white/15 p-2 text-white hover:bg-white/30"
          >
            <X className="h-6 w-6" />
          </button>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrevious();
                }}
                aria-label="Previous photo"
                className={arrowClass + " left-2 sm:left-5"}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className={arrowClass + " right-2 sm:right-5"}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}