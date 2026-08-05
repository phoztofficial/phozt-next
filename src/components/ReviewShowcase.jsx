"use client";

import React, { memo, useMemo } from "react";
import "./ReviewsSlider.css";

function ReviewsSlider({ reviews = [] }) {
  const reviewList = useMemo(() => {
    if (!Array.isArray(reviews)) return [];
    return reviews;
  }, [reviews]);

  if (reviewList.length === 0) {
    return (
      <section className="max-w-7xl mx-auto py-10 text-center">
        <h2 className="text-2xl font-semibold">
          No Reviews Found
        </h2>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="mb-10 text-center text-4xl font-bold">
        Our Customers Love Us
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviewList.map((review) => {
          const name = review.reviewerName || "Anonymous";
          const city = review.city || "Local";
          const content = review.reviewerContent || "";
          const rating = Math.max(
            1,
            Math.min(5, Number(review.rating) || 5)
          );

          return (
            <article
              key={review._id || review.id || name}
              className="rounded-2xl border bg-white p-6 shadow-lg"
            >
              <div className="mb-4 flex items-center gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 font-bold text-pink-600"
                  aria-hidden="true"
                >
                  {name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h3 className="font-bold">{name}</h3>

                  <p className="text-sm text-gray-500">
                    {city}
                  </p>
                </div>
              </div>

              <div
                className="mb-3 text-lg text-yellow-500"
                aria-label={`${rating} out of 5 stars`}
              >
                {Array.from({ length: rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              <p className="leading-7 text-gray-700">
                {content}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default memo(ReviewsSlider);