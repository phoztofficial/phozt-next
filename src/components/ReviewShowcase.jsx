'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import './ReviewsSlider.css';

// Helper component to render profile image or initial
const AvatarCircle = ({ name, imageUrl }) => {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'A';

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name || 'User'}
        className="avatar-image text-black bg-gray"
      />
    );
  }

  return (
    <div className="avatar-placeholder flex items-center justify-center text-black bg-gray-200 rounded-full h-10 w-10 text-sm font-bold">
      <span className="avatar-initial bg-gray-200 align-center">{initial}</span>
    </div>
  );
};

const AUTO_SCROLL_INTERVAL = 3000; // 3 seconds

const formatReviews = (rawReviews = []) => {
  if (!Array.isArray(rawReviews) || rawReviews.length === 0) return [];

  return rawReviews
    .filter(
      (review) => review?.display !== false && review?.pageLocation === 'home'
    )
    .map((rev) => ({
      reviewerName: rev.reviewerName || rev.name || 'Anonymous',
      reviewerContent:
        rev.reviewerContent || rev.content || rev.comment || '',
      rating: rev.rating || 5,
      timeAgo: rev.timeAgo || rev.date || 'Recently',
      city: rev.cityName || rev.city || 'Local',
      tag: rev.eventType || rev.category || rev.tag || 'EVENT',
      avatar: rev.avatar || rev.image || null,
    }));
};

// reviews come exclusively from the homepages collection via Home.js -> homeData.reviews
// No hardcoded fallback content — if the database has no reviews, none are shown.
const ReviewsSlider = ({ reviews: reviewsProp = [] }) => {
  const [reviews, setReviews] = useState(() => formatReviews(reviewsProp));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('left'); // 'left' = auto/next, 'right' = prev

  const intervalRef = useRef(null);

  // Re-sync whenever the parent passes new reviews (e.g. city switch)
  useEffect(() => {
    setReviews(formatReviews(reviewsProp));
    setCurrentIndex(0);
  }, [reviewsProp]);

  const handlePrev = useCallback(() => {
    setDirection('right');
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  }, [reviews.length]);

  const handleNext = useCallback(() => {
    setDirection('left');
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  }, [reviews.length]);

  // Auto-scroll every 3 seconds (moves left, i.e. advances to next review)
  useEffect(() => {
    if (reviews.length <= 1) return undefined;

    intervalRef.current = setInterval(() => {
      handleNext();
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [reviews.length, handleNext]);

  // Restart the auto-scroll timer after a manual interaction
  const resetAutoScroll = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    if (reviews.length > 1) {
      intervalRef.current = setInterval(() => {
        handleNext();
      }, AUTO_SCROLL_INTERVAL);
    }
  };

  const onManualPrev = () => {
    handlePrev();
    resetAutoScroll();
  };

  const onManualNext = () => {
    handleNext();
    resetAutoScroll();
  };

  const getReviewAt = (offset) => {
    const index = (currentIndex + offset + reviews.length) % reviews.length;
    return reviews[index];
  };

  // No reviews in the database for this homepage — render nothing.
  if (reviews.length === 0) {
    return null;
  }

  const prevReview = getReviewAt(-1);
  const currentReview = getReviewAt(0);
  const nextReview = getReviewAt(1);

  return (
    <section className="reviews-section">
      <div className="reviews-inner-container">
        <h2 className="reviews-heading">Our Customers Loves us</h2>

        <div className="reviews-slider-container">
          {/* Left Side Background Preview Card (Desktop Only) */}
          <div className="review-card side-card left-card">
            <div className="side-card-title">{prevReview.reviewerName}</div>
            <div className="side-card-text">{prevReview.reviewerContent}</div>
          </div>

          {/* Center Active Card */}
          <div
            key={currentIndex}
            className={`review-card active-card -mt-10 slide-${direction}`}
          >
            <div className="header-row">
              <div className="user-info ">
                <AvatarCircle
                  name={currentReview.reviewerName}
                  imageUrl={currentReview.avatar}
                  className="bg-gray-200"
                />
                <div>
                  <div className="user-name">{currentReview.reviewerName}</div>
                  <div className="meta-text ">
                    {currentReview.timeAgo} · {currentReview.city || 'Local'}
                  </div>
                  <div className="stars">
                    {'★'.repeat(currentReview.rating || 5)}
                    {'☆'.repeat(5 - (currentReview.rating || 5))}
                  </div>
                </div>
              </div>

              {currentReview.tag && (
                <span className="category-tag bg-gray-200">{currentReview.tag.toUpperCase()}</span>
              )}
            </div>

            <p className="review-content">{currentReview.reviewerContent}</p>
          </div>

          {/* Right Side Background Preview Card (Desktop Only) */}
          <div className="review-card side-card right-card">
            <div className="side-card-title">{nextReview.reviewerName}</div>
            <div className="side-card-text">{nextReview.reviewerContent}</div>
          </div>

          {/* Navigation Controls */}
          <div className="nav-buttons-wrapper">
            <button
              onClick={onManualPrev}
              className="nav-btn prev-btn"
              aria-label="Previous Review"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              onClick={onManualNext}
              className="nav-btn next-btn"
              aria-label="Next Review"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSlider;