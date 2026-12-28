// [FRONTEND] src/components/ReviewsSlider.jsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CircleUserRound } from "lucide-react";
import { Mulish } from "next/font/google";

const mulish = Mulish({ subsets: ["latin"] });

const STAR =
  "M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7.1L12 17.5l-6.2 3.8 1.6-7.1L2 9.500l7.100-.6z";

const StarIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d={STAR} />
  </svg>
);

const Stars = ({ rating, className = "" }) => (
  <div className={`flex gap-0.5 ${className}`} role="img" aria-label={`${rating} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const fill = Math.max(0, Math.min(1, rating - i));
      // Partial stars are drawn as half stars
      const width = fill >= 0.9 ? 100 : fill >= 0.25 ? 50 : 0;

      return (
        <span key={i} className="relative h-4 w-4">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <path d={STAR} />
          </svg>
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${width}%` }}>
            <StarIcon className="h-4 w-4 max-w-none" />
          </span>
        </span>
      );
    })}
  </div>
);

const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const ReviewsSlider = ({
  reviews = [],
  sectionTitle = "We build a relationship with our customer stories: be inspired by them",
  sectionDescription = "",
  averageRating,
  totalReviews,
  viewAllHref,
}) => {
  const trackRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [reviews, showAll]);

  const slide = (direction) => {
    const el = trackRef.current;
    if (!el?.firstElementChild) return;
    const step = el.firstElementChild.offsetWidth + 12;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  if (!reviews?.length) {
    return (
      <div className="py-10 text-center">
        <h2>No Reviews Found</h2>
      </div>
    );
  }

  const average = Number(
    averageRating ??
      reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / reviews.length
  );
  const count = totalReviews ?? reviews.length;

  const buttonClass =
    "inline-flex h-10 items-center rounded-lg bg-[#C45788] px-7 text-sm font-medium text-white hover:bg-[#AE4676]";

  const arrowClass = (disabled) =>
    `flex h-10 w-[76px] items-center justify-center rounded-lg border-2 border-[#C45788] transition ${
      disabled ? "bg-white text-[#C45788]" : "bg-[#C45788] text-white"
    }`;

  return (
    <section className={`${mulish.className} w-full bg-white px-5 py-12 sm:px-8 lg:py-16`}>
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl font-extrabold leading-tight text-[#950E42] lg:text-3xl">
          {sectionTitle}
        </h2>

        {sectionDescription && (
          <p className="mt-2 text-sm text-gray-600">{sectionDescription}</p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          {viewAllHref ? (
            <a href={viewAllHref} className={buttonClass}>
              Check All Reviews
            </a>
          ) : (
            <button type="button" onClick={() => setShowAll((v) => !v)} className={buttonClass}>
              {showAll ? "Show Less" : "Check All Reviews"}
            </button>
          )}

          {!showAll && (
            <div className="flex gap-2">
              <button type="button" aria-label="Previous reviews" onClick={() => slide(-1)} disabled={edges.start} className={arrowClass(edges.start)}>
                <ArrowLeft size={20} />
              </button>
              <button type="button" aria-label="Next reviews" onClick={() => slide(1)} disabled={edges.end} className={arrowClass(edges.end)}>
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-col gap-5 md:flex-row md:items-stretch">
          {/* Rating summary */}
          <div className="flex shrink-0 flex-col justify-center rounded bg-[#950E42] p-5 text-white md:w-[150px] md:self-start md:h-[250px]">
            <p className="font-serif font-bold">
              <span className="text-6xl">{average.toFixed(1).replace(".", ",")}</span>
              <span className="text-2xl">/5</span>
            </p>
            <Stars rating={average} className="mt-2" />
            <p className="mt-6 text-xs">{count} reviews</p>
          </div>

          {/* Review cards */}
          <div
            ref={trackRef}
            onScroll={updateEdges}
            className={
              showAll
                ? "grid min-w-0 flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                : "flex min-w-0 flex-1 snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            {reviews.map((review, index) => (
              <article
                key={review._id || index}
                className="flex min-h-[250px] shrink-0 basis-[85%] snap-start flex-col rounded bg-[#F2EDE4] p-5 sm:basis-[calc((100%-12px)/2)] lg:basis-[calc((100%-36px)/4)]"
              >
                <Stars rating={Number(review.rating || 5)} className="text-[#950E42]" />

                <p className="mt-5 text-sm leading-relaxed text-black">
                  {review.reviewerContent}
                </p>

                <div className="mt-auto flex items-center gap-2.5 pt-6">
                  <CircleUserRound size={20} className="shrink-0 text-[#950E42]" />
                  <div className="text-xs text-black">
                    <p className="font-extrabold">{review.reviewerName || "Anonymous"}</p>
                    <p>{formatDate(review.date || review.createdAt) || review.city}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSlider;