
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const getInitials = (name) => {
  if (!name) return 'U';
  return name
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
};

const renderStars = (rating, size = 'h-5 w-5') => (
  <div className="flex gap-0.5 mt-30">
    {[...Array(5)].map((_, index) => (
      <svg
        key={index}
        className={`${size} ${index < Number(rating || 5) ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

const Avatar = ({ review }) => {
  if (review?.avatarUrl) {
    return (
      <img
        src={review.avatarUrl}
        alt={review.reviewerName || review.title || 'Customer'}
        loading="lazy"
        className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover flex-shrink-0"
      />
    );
  }
  return (
    <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-full bg-gray-200 text-gray-600 text-sm font-semibold flex items-center justify-center flex-shrink-0">
      {getInitials(review?.reviewerName || review?.title)}
    </div>
  );
};

const buildMetaLine = (review) => {
  const parts = [];
  if (review?.date || review?.createdAt) {
    parts.push(review.date || review.createdAt);
  }
  if (review?.city || review?.location) {
    parts.push(review.city || review.location);
  }
  return parts.join(' · ');
};

const CardBody = ({ review, customerLabel, compact = false }) => {
  const name = review?.reviewerName || review?.title || 'Customer';
  const metaLine = buildMetaLine(review);
  const category = review?.category || review?.serviceType;
  const text = review?.reviewerContent || review?.text || 'Great service!';

  return (
    <>
      <div className="flex items-start justify-between gap-4 mt-20">
        <div className="flex items-center gap-3">
          <Avatar review={review} />
          <div>
            <div className="text-xs sm:text-sm font-bold tracking-wide text-gray-900 uppercase">
              {name}
            </div>
            <div className="text-[11px] sm:text-xs text-gray-400 mt-0.5">
              {metaLine || customerLabel}
            </div>
            <div className="mt-1">{renderStars(review?.rating, 'h-3.5 w-3.5 sm:h-4 sm:w-4')}</div>
          </div>
        </div>
        {category && (
          <span className="flex-shrink-0 rounded-full bg-gray-100 px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-gray-600">
            {category}
          </span>
        )}
      </div>
      <div className="mt-5 sm:mt-6 border-l-2 border-gray-200 pl-4 sm:pl-5">
        <p
          className={`text-gray-700 leading-relaxed ${
            compact ? 'text-sm line-clamp-4' : 'text-sm sm:text-base'
          }`}
        >
          {text}
        </p>
      </div>
    </>
  );
};

const ReviewShowcase = ({
  reviews = [],
  title = 'Our Customers Loves us',
  subtitle = '',
  averageRating,
  reviewsCount,
  customerLabel = 'Verified Customer',
  showRatingSummary = true,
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

  const previousIndex = (active - 1 + normalizedReviews.length) % normalizedReviews.length;
  const nextIndex = (active + 1) % normalizedReviews.length;

  const goPrevious = () =>
    setActive((current) => (current === 0 ? normalizedReviews.length - 1 : current - 1));
  const goNext = () =>
    setActive((current) => (current === normalizedReviews.length - 1 ? 0 : current + 1));

  return (
<section className="w-full bg-white px-4 py-14 sm:py-16 md:px-8 lg:px-16 mt-12">      <div className="mx-auto max-w-6xl">
        <div className="mb-8 sm:mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-sm sm:text-base text-gray-600">{subtitle}</p>}
        </div>

        {showRatingSummary && (
          <div className="mb-8 sm:mb-10 flex justify-center">
            <div className="flex items-center gap-4 sm:gap-6 rounded-xl bg-gray-50 px-4 sm:px-6 py-3 sm:py-4">
              <div className="text-center">
                <div className="text-xl sm:text-2xl font-bold text-blue-600">{displayedCount}</div>
                <div className="text-xs sm:text-sm text-gray-600">Reviews</div>
              </div>
              <div className="h-9 sm:h-10 w-px bg-gray-300" />
              <div className="text-center">
                <div className="flex items-center gap-2">
                  <div className="text-xl sm:text-2xl font-bold text-gray-800">
                    {displayedAverage}
                  </div>
                  {renderStars(Math.round(Number(displayedAverage)), 'h-4 w-4 sm:h-5 sm:w-5')}
                </div>
                <div className="text-xs sm:text-sm text-gray-600">Average Rating</div>
              </div>
            </div>
          </div>
        )}

        <div className="relative flex items-center justify-center py-4 sm:py-8">
          {normalizedReviews.length > 1 && (
            <button
              type="button"
              onClick={goPrevious}
              className="absolute left-0 sm:left-4 md:left-10 top-1/2 z-20 flex h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-gray-800"
              aria-label="Previous review"
            >
              <FiChevronLeft size={20} />
            </button>
          )}

          <div className="relative flex w-full max-w-2xl items-center justify-center">
            {normalizedReviews.length > 1 && (
              <div className="hidden md:block absolute left-0 w-[88%] -translate-x-10 scale-[0.94] opacity-40 blur-[1.5px] pointer-events-none select-none">
                <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-lg">
                  <CardBody
                    review={normalizedReviews[previousIndex]}
                    customerLabel={customerLabel}
                    compact
                  />
                </div>
              </div>
            )}

            {normalizedReviews.length > 2 && (
              <div className="hidden md:block absolute right-0 w-[88%] translate-x-10 scale-[0.94] opacity-40 blur-[1.5px] pointer-events-none select-none">
                <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 shadow-lg">
                  <CardBody
                    review={normalizedReviews[nextIndex]}
                    customerLabel={customerLabel}
                    compact
                  />
                </div>
              </div>
            )}

            <article className="relative z-10 w-full rounded-3xl border border-gray-200 bg-white p-5 sm:p-7 md:p-8 shadow-xl">
              <CardBody review={normalizedReviews[active]} customerLabel={customerLabel} />
            </article>
          </div>

          {normalizedReviews.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              className="absolute right-0 sm:right-4 md:right-10 top-1/2 z-20 flex h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black text-white shadow-lg transition hover:bg-gray-800"
              aria-label="Next review"
            >
              <FiChevronRight size={20} />
            </button>
          )}
        </div>

        {normalizedReviews.length > 1 && (
          <div className="mt-6 sm:mt-8 flex justify-center gap-2">
            {normalizedReviews.map((review, index) => (
              <button
                type="button"
                key={review._id || index}
                onClick={() => setActive(index)}
                className={`h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full transition ${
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