// [FRONTEND] src/components/ReviewsSlider.jsx
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CircleUserRound } from "lucide-react";
import { Mulish, Noto_Serif } from "next/font/google";

const mulish = Mulish({ subsets: ["latin"] });
const notoSerif = Noto_Serif({ subsets: ["latin"], weight: "700" });

const STAR =
  "M12 1.5l3.1 6.9 7.4.8-5.5 5 1.5 7.4L12 17.8l-6.5 3.8 1.5-7.4-5.5-5 7.4-.8z";

const Star = ({ fill }) => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true">
    <path d={STAR} fill={fill === "full" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    {fill === "half" && (
      <path d="M12 1.5v16.3l-6.5 3.8 1.5-7.4-5.5-5 7.4-.8z" fill="currentColor" />
    )}
  </svg>
);

const Stars = ({ rating, className = "" }) => (
  <div className={`flex gap-1.5 ${className}`} role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const value = rating - i;
      return <Star key={i} fill={value >= 0.9 ? "full" : value >= 0.25 ? "half" : "empty"} />;
    })}
  </div>
);

const formatDate = (value) => {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return value || "";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const formatReviews = (raw, pageLocation) =>
  (Array.isArray(raw) ? raw : [])
    .filter((r) => {
      if (!r || r.display === false) return false;
      if (!r.pageLocation) return true;
      return pageLocation
        ? r.pageLocation === pageLocation
        : ["home", "service"].includes(r.pageLocation);
    })
    .map((r, i) => ({
      id: r._id || i,
      name: r.reviewerName || r.name || "Anonymous",
      content: r.reviewerContent || r.content || r.comment || "",
      rating: Math.max(0, Math.min(5, Number(r.rating) || 5)),
      date: formatDate(r.date || r.createdAt) || r.timeAgo || "",
    }));

export default function ReviewsSlider({
  reviews: reviewsProp,
  pageLocation = null,
  sectionTitle = "We build a relationship with our customer stories: be inspired by them",
  sectionDescription = "",
  averageRating,
  totalReviews,
  viewAllHref,
}) {
  const reviews = useMemo(() => formatReviews(reviewsProp, pageLocation), [reviewsProp, pageLocation]);
  const trackRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    updateEdges();
    return () => observer.disconnect();
  }, [reviews, showAll, updateEdges]);

  const slide = (direction) => {
    const el = trackRef.current;
    if (!el?.firstElementChild) return;
    el.scrollBy({ left: direction * (el.firstElementChild.offsetWidth + 16), behavior: "smooth" });
  };

  if (!reviews.length) return null;

  const average = Number(averageRating ?? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length);
  const count = totalReviews ?? reviews.length;

  const buttonClass =
    "inline-flex h-10 items-center rounded-lg bg-[#C45788] px-8 text-base text-white transition-colors hover:bg-[#AE4676] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#950E42]";

  const arrowClass = (disabled) =>
    `flex h-10 w-[88px] items-center justify-center rounded-lg border-2 border-[#C45788] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#950E42] ${
      disabled ? "cursor-default bg-white text-[#C45788]" : "bg-[#C45788] text-white"
    }`;

  return (
    <section className={`${mulish.className} w-full bg-white px-5 py-10 lg:py-14`}>
      <div className="mx-auto max-w-[1200px]">
        <h2 className="m-0 text-2xl font-extrabold leading-tight text-[#950E42] lg:text-[32px]">
          {sectionTitle}
        </h2>
        {sectionDescription && <p className="mt-2 text-sm text-gray-600">{sectionDescription}</p>}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {viewAllHref ? (
            <a href={viewAllHref} className={buttonClass}>Check All Reviews</a>
          ) : (
            <button type="button" onClick={() => setShowAll((v) => !v)} className={buttonClass}>
              {showAll ? "Show Less" : "Check All Reviews"}
            </button>
          )}

          {!showAll && (
            <div className="flex gap-2">
              <button type="button" aria-label="Previous reviews" onClick={() => slide(-1)} disabled={edges.start} className={arrowClass(edges.start)}>
                <ArrowLeft size={22} strokeWidth={1.75} />
              </button>
              <button type="button" aria-label="Next reviews" onClick={() => slide(1)} disabled={edges.end} className={arrowClass(edges.end)}>
                <ArrowRight size={22} strokeWidth={1.75} />
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
          {/* Rating summary */}
          <div className="flex w-full shrink-0 flex-col justify-center rounded bg-[#950E42] p-6 text-white md:h-[280px] md:w-[168px]">
            <p className={`${notoSerif.className} m-0 whitespace-nowrap leading-none`}>
              <span className="text-[64px]">{average.toFixed(1).replace(".", ",")}</span>
              <span className="text-2xl">/5</span>
            </p>
            <Stars rating={average} className="mt-4" />
            <p className="mb-0 mt-8 text-sm">{count} reviews</p>
          </div>

          {/* Review cards */}
          <div
            ref={trackRef}
            onScroll={updateEdges}
            className={
              showAll
                ? "grid min-w-0 flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                : "flex w-full min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] md:flex-1 [&::-webkit-scrollbar]:hidden"
            }
          >
            {reviews.map((review) => (
              <article
                key={review.id}
                className={`flex min-h-[280px] snap-start flex-col rounded bg-[#F2EDE4] p-6 text-black ${
                  showAll ? "" : "w-[85%] shrink-0 sm:w-[280px]"
                }`}
              >
                <Stars rating={review.rating} className="text-[#950E42]" />
                <p className="mb-0 mt-6 break-words text-base leading-5">{review.content}</p>

                <div className="mt-auto flex items-center gap-2.5 pt-6">
                  <CircleUserRound size={22} className="shrink-0 text-[#950E42]" />
                  <div className="text-xs leading-4">
                    <p className="m-0 font-extrabold">{review.name}</p>
                    <p className="m-0">{review.date}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}