'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ReviewShowcase = ({
  reviews = [],
  title = 'What Our Customers Say',
  subtitle = '',
  averageRating,
  reviewsCount,
  customerLabel = 'Verified Customer',
}) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
  }, [reviews]);

  const normalizedReviews = useMemo(
    () => reviews.filter((review) => review?.display !== false),
    [reviews],
  );

  if (normalizedReviews.length === 0) return null;

  const calculatedAverage =
    normalizedReviews.reduce((sum, review) => sum + Number(review.rating || 5), 0) /
    normalizedReviews.length;
  const displayedAverage = Number(averageRating || calculatedAverage || 5).toFixed(1);
  const displayedCount = Number(reviewsCount) || normalizedReviews.length;

  const previousIndex =
    (active - 1 + normalizedReviews.length) % normalizedReviews.length;
  const nextIndex = (active + 1) % normalizedReviews.length;
  const visibleIndexes =
    normalizedReviews.length === 1
      ? [active]
      : normalizedReviews.length === 2
        ? [active, nextIndex]
        : [previousIndex, active, nextIndex];

  const renderStars = (rating) => (
    <div className="flex justify-center gap-0.5">
      {[...Array(5)].map((_, index) => (
        <svg
          key={index}
          className={`h-5 w-5 ${index < Number(rating || 5) ? 'text-yellow-400' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  const goPrevious = () =>
    setActive((current) =>
      current === 0 ? normalizedReviews.length - 1 : current - 1,
    );
  const goNext = () =>
    setActive((current) =>
      current === normalizedReviews.length - 1 ? 0 : current + 1,
    );

  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-50 px-4 py-16 md:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-gray-800 md:text-3xl">{title}</h2>
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-6 rounded-xl bg-gray-50 px-6 py-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{displayedCount}</div>
              <div className="text-sm text-gray-600">Reviews</div>
            </div>
            <div className="h-10 w-px bg-gray-300" />
            <div className="text-center">
              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-gray-800">{displayedAverage}</div>
                {renderStars(Math.round(Number(displayedAverage)))}
              </div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center justify-center overflow-hidden px-12">
          {normalizedReviews.length > 1 && (
            <button
              type="button"
              onClick={goPrevious}
              className="absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-gray-800"
              aria-label="Previous review"
            >
              <FiChevronLeft size={24} />
            </button>
          )}

          <div className="flex w-full items-stretch justify-center gap-6">
            {visibleIndexes.map((reviewIndex, position) => {
              const review = normalizedReviews[reviewIndex];
              const isActive = reviewIndex === active;
              return (
                <article
                  key={review._id || `${reviewIndex}-${position}`}
                  className={`${
                    isActive
                      ? 'flex bg-white opacity-100 shadow-2xl md:scale-105'
                      : 'hidden bg-gray-50 opacity-80 shadow-lg md:flex md:scale-95'
                  } w-full max-w-[380px] flex-col justify-between rounded-xl border border-gray-100 p-8 transition-all duration-500`}
                >
                  <div>
                    {renderStars(review.rating)}
                    <p className="my-6 text-center leading-relaxed text-gray-700 italic">
                      “{review.reviewerContent || review.text || 'Great service!'}”
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-gray-800">
                      {review.reviewerName || review.title || 'Customer'}
                    </div>
                    <div className="mt-1 text-sm text-gray-500">{customerLabel}</div>
                  </div>
                </article>
              );
            })}
          </div>

          {normalizedReviews.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              className="absolute right-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-gray-800"
              aria-label="Next review"
            >
              <FiChevronRight size={24} />
            </button>
          )}
        </div>

        {normalizedReviews.length > 1 && (
          <div className="mt-8 flex justify-center gap-2">
            {normalizedReviews.map((review, index) => (
              <button
                type="button"
                key={review._id || index}
                onClick={() => setActive(index)}
                className={`h-3 w-3 rounded-full transition ${
                  index === active ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to review ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewShowcase;
