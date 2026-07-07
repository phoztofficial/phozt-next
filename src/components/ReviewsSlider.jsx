'use client';

import React, { useEffect, useState } from 'react';
import { apiGetHomePageByLocation } from '../helper/api';
import ReviewShowcase from './ReviewShowcase';

const defaultReviews = [
  { reviewerName: 'John Doe', reviewerContent: 'A smooth and professional experience from start to finish.', rating: 5 },
  { reviewerName: 'Jane Smith', reviewerContent: 'The team understood our requirements and delivered beautiful results.', rating: 4 },
  { reviewerName: 'Robert Johnson', reviewerContent: 'Reliable service, clear communication, and excellent quality.', rating: 5 },
];

const ReviewsSlider = () => {
  const [reviews, setReviews] = useState(defaultReviews);
  const [cityData, setCityData] = useState(null);
  const [stats, setStats] = useState(null);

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
        setReviews(visibleReviews.length > 0 ? visibleReviews : defaultReviews);
        setStats(data?.metadata?.stats || null);
      } catch (error) {
        console.error('Error loading home reviews:', error);
        setReviews(defaultReviews);
      }
    };

    loadCityData();
    window.addEventListener('cityChanged', loadCityData);
    return () => window.removeEventListener('cityChanged', loadCityData);
  }, []);

  return (
    <ReviewShowcase
      reviews={reviews}
      reviewsCount={stats?.reviewsCount}
      averageRating={stats?.averageRating}
      subtitle={cityData?.cityName ? `Real reviews from people in ${cityData.cityName}` : ''}
      customerLabel={`${cityData?.cityName || 'Local'} Customer`}
    />
  );
};

export default ReviewsSlider;
