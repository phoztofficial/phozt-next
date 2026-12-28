'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState, useRef, useCallback, useEffect } from 'react';
import './ReviewsSlider.css';

// Avatar Component
const AvatarCircle = ({ name, imageUrl }) => {
  const initial = name ? name.trim().charAt(0).toUpperCase() : 'A';

  if (imageUrl) {
    return (
      <img
        src={resolveImageUrl(imageUrl)}
        alt={name || 'User'}
        className="avatar-image"
      />
    );
  }

  return (
    <div className="avatar-placeholder flex items-center justify-center bg-gray-200 rounded-full h-10 w-10 text-sm font-bold text-black">
      {initial}
    </div>
  );
};

const AUTO_SCROLL_INTERVAL = 3000;

/* ---------------- Format Reviews ---------------- */

const formatReviews = (rawReviews = [], pageLocation = null) => {
  if (!Array.isArray(rawReviews) || rawReviews.length === 0) {
    return [];
  }

  return rawReviews
    .filter((review) => {
      // Only hide reviews explicitly disabled
      if (review?.display === false) return false;

      // If a specific pageLocation was requested, match that tag
      // (or fall back to legacy untagged records).
      if (pageLocation) {
        return (
          review.pageLocation === pageLocation ||
          !review.pageLocation
        );
      }

      // Default (no pageLocation prop passed): original home/service behavior
      return (
        review.pageLocation === 'home' ||
        review.pageLocation === 'service' ||
        !review.pageLocation
      );
    })
    .map((rev) => ({
      reviewerName:
        rev.reviewerName ||
        rev.name ||
        'Anonymous',

      reviewerContent:
        rev.reviewerContent ||
        rev.content ||
        rev.comment ||
        '',

      rating: Number(rev.rating) || 5,

      timeAgo:
        rev.timeAgo ||
        rev.date ||
        'Recently',

      city:
        rev.cityName ||
        rev.city ||
        'Local',

      tag:
        rev.eventType ||
        rev.category ||
        rev.tag ||
        'EVENT',

      avatar:
        rev.avatar ||
        rev.image ||
        null,
    }));
};

const ReviewsSlider = ({
  reviews: reviewsProp = [],
  pageLocation = null,
  sectionTitle = 'Our Customers Love Us',
  sectionDescription = '',
}) => {

  const [reviews, setReviews] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [direction, setDirection] = useState('left');

  const intervalRef = useRef(null);

  useEffect(() => {

    const formatted = formatReviews(reviewsProp, pageLocation);

    setReviews(formatted);

    setCurrentIndex(0);

  }, [reviewsProp, pageLocation]);

  const handlePrev = useCallback(() => {

    if (!reviews.length) return;

    setDirection('right');

    setCurrentIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );

  }, [reviews]);

  const handleNext = useCallback(() => {

    if (!reviews.length) return;

    setDirection('left');

    setCurrentIndex((prev) =>
      prev === reviews.length - 1 ? 0 : prev + 1
    );

  }, [reviews]);

  useEffect(() => {

    if (reviews.length <= 1) return;

    intervalRef.current = setInterval(() => {
      handleNext();
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      clearInterval(intervalRef.current);
    };

  }, [reviews, handleNext]);

  const resetAutoScroll = () => {

    clearInterval(intervalRef.current);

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

  if (!reviews.length) {
    return null;
  }

  const getReviewAt = (offset) =>
    reviews[
      (currentIndex + offset + reviews.length) %
        reviews.length
    ];

  const prevReview = getReviewAt(-1);
  const currentReview = getReviewAt(0);
  const nextReview = getReviewAt(1);

  return (
    <section className="reviews-section">
      <div className="reviews-inner-container">

        <h2 className="reviews-heading">
          {sectionTitle}
        </h2>

        {sectionDescription && (
          <p className="reviews-subheading">
            {sectionDescription}
          </p>
        )}

        <div className="reviews-slider-container">

          {/* Left Preview */}

          <div className="review-card side-card left-card">
            <div className="side-card-title">
              {prevReview.reviewerName}
            </div>

            <div className="side-card-text">
              {prevReview.reviewerContent}
            </div>
          </div>

          {/* Active Card */}

          <div
            key={currentIndex}
            className={`review-card active-card slide-${direction}`}
          >

            <div className="header-row">

              <div className="user-info">

                <AvatarCircle
                  name={currentReview.reviewerName}
                  imageUrl={currentReview.avatar}
                />

                <div>

                  <div className="user-name">
                    {currentReview.reviewerName}
                  </div>

                  <div className="meta-text">
                    {currentReview.timeAgo} · {currentReview.city}
                  </div>

                  <div className="stars">
                    {'★'.repeat(currentReview.rating)}
                    {'☆'.repeat(5 - currentReview.rating)}
                  </div>

                </div>

              </div>

              {currentReview.tag && (
                <span className="category-tag">
                  {currentReview.tag.toUpperCase()}
                </span>
              )}

            </div>

            <p className="review-content">
              {currentReview.reviewerContent}
            </p>

          </div>

          {/* Right Preview */}

          <div className="review-card side-card right-card">
            <div className="side-card-title">
              {nextReview.reviewerName}
            </div>

            <div className="side-card-text">
              {nextReview.reviewerContent}
            </div>
          </div>

          {/* Navigation */}

          <div className="nav-buttons-wrapper">

            <button
              onClick={onManualPrev}
              className="nav-btn prev-btn"
              aria-label="Previous"
            >
              &#8249;
            </button>

            <button
              onClick={onManualNext}
              className="nav-btn next-btn"
              aria-label="Next"
            >
              &#8250;
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ReviewsSlider;