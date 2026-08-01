
'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { apiGetHomePageByLocation } from '../helper/api';

const defaultReviews = [
  {
    reviewerName: 'ANANYA',
    reviewerContent:
      'Nullam Sapien Elit, Dignissim Eu Viverra Et, Scelerisque Et Felis. Aliquam Egestas Dui Elit, Quis Tincidunt Lacus Aliquam Et. Duis Nulla Velit, Dignissim Ut Odio Ac, Eleifend Luctus Leo. Ut Ac Imperdiet Velit. Aliquam Semper Ex In Volutpat Rutrum.',
    rating: 5,
    timeAgo: '1 Week Ago',
    city: 'Mumbai',
    tag: 'WEDDING',
  },
  {
    reviewerName: 'ROHIT',
    reviewerContent:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.',
    rating: 5,
    timeAgo: '2 Weeks Ago',
    city: 'Delhi',
    tag: 'BIRTHDAY',
  },
  {
    reviewerName: 'PRIYA',
    reviewerContent:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    rating: 4,
    timeAgo: '1 Month Ago',
    city: 'Bengaluru',
    tag: 'CORPORATE',
  },
];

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

const ReviewsSlider = () => {
  const [reviews, setReviews] = useState(defaultReviews);
  const [cityData, setCityData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('left'); // 'left' = auto/next, 'right' = prev

  const intervalRef = useRef(null);

  useEffect(() => {
    const loadCityData = async () => {
      const savedCityData = localStorage.getItem('selectedCityData');
      if (!savedCityData) {
        setReviews(defaultReviews);
        return;
      }

      try {
        const city = JSON.parse(savedCityData);
        setCityData(city);
        const response = await apiGetHomePageByLocation(city._id || city.id);
        const data = response.data?.data;
        const visibleReviews = Array.isArray(data?.reviews)
          ? data.reviews.filter(
              (review) => review.display !== false && review.pageLocation === 'home',
            )
          : [];

        if (visibleReviews.length > 0) {
          const formattedReviews = visibleReviews.map((rev) => ({
            reviewerName: rev.reviewerName || rev.name || 'Anonymous',
            reviewerContent: rev.reviewerContent || rev.content || rev.comment || '',
            rating: rev.rating || 5,
            timeAgo: rev.timeAgo || rev.date || 'Recently',
            city: rev.cityName || city.cityName || 'Local',
            tag: rev.eventType || rev.category || rev.tag || 'EVENT',
            avatar: rev.avatar || rev.image || null,
          }));
          setReviews(formattedReviews);
        } else {
          setReviews(defaultReviews);
        }
      } catch (error) {
        console.error('Error loading home reviews:', error);
        setReviews(defaultReviews);
      }
    };

    loadCityData();
    window.addEventListener('cityChanged', loadCityData);
    return () => window.removeEventListener('cityChanged', loadCityData);
  }, []);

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

  const prevReview = getReviewAt(-1);
  const currentReview = getReviewAt(0);
  const nextReview = getReviewAt(1);

  return (
    <>
      <section className="reviews-section">
        <div className="reviews-inner-container">
          <h2 className="reviews-heading">Our Customers Loves us</h2>

          <div className="reviews-slider-container">
            {/* Left Side Background Preview Card (Desktop Only) */}
            <div className="review-card side-card left-card">
              <div className="side-card-title">{prevReview.reviewerName || 'LOREM IPSUM'}</div>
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
                      {currentReview.timeAgo} · {currentReview.city || cityData?.cityName || 'Local'}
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
              <div className="side-card-title">{nextReview.reviewerName || 'LOREM IPSUM'}</div>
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

      {/* Embedded CSS */}
      <style jsx>{`
        .reviews-section {
          background-color: #ffffff !important;
          width: 100%;
          padding: 40px 16px;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .reviews-inner-container {
          max-width: 1280px;
          margin: 0 auto;
        }

        .reviews-heading {
          font-size: 28px;
          font-weight: 700;
          text-align: center;
          margin-bottom: 32px;
          color: #000000;
        }

        @media (min-width: 768px) {
          .reviews-section {
            padding: 60px 20px;
          }
          .reviews-heading {
            font-size: 36px;
            margin-bottom: 50px;
          }
        }

        .reviews-slider-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 320px;
        }

        .review-card {
          border-radius: 16px;
          padding: 24px;
          background-color: #ffffff;
        }

        @media (min-width: 768px) {
          .review-card {
            padding: 32px;
          }
        }
        .active-card {
          width: 100%;
          max-width: 560px;
          z-index: 3;
          border: 1px solid #dcdcdc;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          position: relative;
          overflow: hidden;
        }
        .active-card::before {
          content: '';
          align: center;
          position: absolute;
          top: 30;
          bottom: 4;
          left: 15px;
          width: 2px;
          height: 70%;
          background-color: #000000;
          z-index: 1;
        }

        /* Smooth slide + fade transition when the active card content changes */
        @keyframes slideFromRight {
          from {
            opacity: 0;
            transform: translateX(40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideFromLeft {
          from {
            opacity: 0;
            transform: translateX(-40px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .slide-left {
          animation: slideFromRight 0.5s ease;
        }

        .slide-right {
          animation: slideFromLeft 0.5s ease;
        }

        .side-card {
          display: none;
          position: absolute;
          width: 450px;
          background-color: #f5f5f5;
          border: 1px solid #e2e2e2;
          opacity: 0.5;
          z-index: 1;
          height: 240px;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          transition: opacity 0.4s ease;
        }

        @media (min-width: 1024px) {
          .side-card {
            display: flex;
          }
        }

        .left-card {
          left: 2%;
          transform: scale(0.9);
        }

        .right-card {
          right: 2%;
          transform: scale(0.9);
        }

        .side-card-title {
          font-weight: 700;
          color: gray;
          font-size: 18px;
          margin-bottom: 12px;
        }

        .side-card-text {
          color: #a0a0a0;
          font-size: 13px;
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          gap: 12px;
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .avatar-placeholder {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: #dcdcdc;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .avatar-initial {
          color: #4a4a4a;
          font-weight: 700;
          font-size: 18px;
          text-transform: uppercase;
        }

        .avatar-image {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          flex-shrink: 0;
        }

        .user-name {
          font-weight: 700;
          font-size: 15px;
          letter-spacing: 0.5px;
          color: #111111;
        }

        .meta-text {
          font-size: 12px;
          color: #777777;
          margin-top: 2px;
        }

        .stars {
          color: #000000;
          font-size: 13px;
          letter-spacing: 2px;
          margin-top: 4px;
        }

        .category-tag {
          background-color: #f0f0f0;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.8px;
          color: #333333;
          white-space: nowrap;
        }

        .review-content {
          font-size: 13.5px;
          line-height: 1.6;
          color: #555555;
          margin: 0;
        }

        @media (min-width: 768px) {
          .user-name {
            font-size: 16px;
          }
          .meta-text {
            font-size: 13px;
          }
          .category-tag {
            padding: 6px 14px;
            font-size: 11px;
          }
          .review-content {
            font-size: 14px;
            line-height: 1.7;
          }
        }

        /* Navigation Buttons */
        .nav-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background-color: #000000;
          color: #ffffff;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
          transition: transform 0.2s ease;
        }

        .nav-btn:active {
          transform: scale(0.92);
        }

        /* Mobile Layout */
        @media (max-width: 1023px) {
          .nav-buttons-wrapper {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 20px;
            width: 100%;
          }
          .reviews-slider-container {
            flex-direction: column;
          }
        }

        /* Desktop Layout */
        @media (min-width: 1024px) {
          .nav-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            z-index: 10;
          }
          .prev-btn {
            left: 20%;
          }
          .next-btn {
            right: 21%;
          }
        }
      `}</style>
    </>
  );
};

export default ReviewsSlider;