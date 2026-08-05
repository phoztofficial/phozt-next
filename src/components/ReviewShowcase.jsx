'use client';

import React from 'react';
import './ReviewsSlider.css';

const ReviewsSlider = ({ reviews = [] }) => {
  console.log("ReviewsSlider received:", reviews);

  if (!reviews || reviews.length === 0) {
    return (
      <div className="max-w-7xl mx-auto py-10 text-center">
        <h2>No Reviews Found</h2>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-16 px-4">
      <h2 className="text-4xl font-bold text-center mb-10">
        Our Customers Love Us
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg p-6 border"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center font-bold text-pink-600">
                {(review.reviewerName || "A").charAt(0).toUpperCase()}
              </div>

              <div>
                <h3 className="font-bold">
                  {review.reviewerName}
                </h3>

                <p className="text-sm text-gray-500">
                  {review.city || "Local"}
                </p>
              </div>
            </div>

            <div className="text-yellow-500 text-lg mb-3">
              {"★".repeat(Number(review.rating || 5))}
            </div>

            <p className="text-gray-700 leading-7">
              {review.reviewerContent}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ReviewsSlider;