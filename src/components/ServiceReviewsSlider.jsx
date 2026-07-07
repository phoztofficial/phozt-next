'use client';

import React from 'react';
import ReviewShowcase from './ReviewShowcase';

const ServiceReviewsSlider = ({ reviews = [], averageRating, reviewsCount }) => (
  <ReviewShowcase
    reviews={reviews.filter((review) => review?.display !== false)}
    averageRating={averageRating}
    reviewsCount={reviewsCount}
    customerLabel="Verified Customer"
  />
);

export default ServiceReviewsSlider;
