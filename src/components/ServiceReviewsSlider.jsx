import React, { useState, useEffect, useRef } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
 
const ServiceReviewsSlider = ({ reviews = [], averageRating, reviewsCount }) => {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef(null);
 
  // Auto-play
  useEffect(() => {
    if (reviews.length <= 1) return;
    intervalRef.current = setInterval(() => goNext(), 5000);
    return () => clearInterval(intervalRef.current);
  }, [active, reviews.length]);
 
  const goTo = (index) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActive(index);
    setTimeout(() => setIsAnimating(false), 350);
    clearInterval(intervalRef.current);
  };
 
  const goPrev = () => goTo(active === 0 ? reviews.length - 1 : active - 1);
  const goNext = () => goTo(active === reviews.length - 1 ? 0 : active + 1);
 
  const renderStars = (rating) => (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}`}
        />
      ))}
    </div>
  );
 
  if (reviews.length === 0) {
    return (
      <section className="max-w-6xl mx-auto px-4 py-14 text-center">
        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-3">What Our Clients Say</h2>
        <p className="text-gray-400 text-sm">No reviews yet for this service.</p>
      </section>
    );
  }
 
  const currentReview = reviews[active];
 
  return (
    <section className="w-full bg-gradient-to-br from-[#F83482]/5 to-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
 
        {/* Header + aggregate stats */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#F83482] uppercase tracking-widest">Testimonials</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-2 mb-4">
            What Our Clients Say
          </h2>
 
          {(averageRating || reviewsCount) && (
            <div className="inline-flex items-center gap-3 bg-white border border-gray-100 rounded-full px-5 py-2 shadow-sm">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              {averageRating && (
                <span className="font-bold text-gray-900">{averageRating}</span>
              )}
              {reviewsCount && (
                <span className="text-sm text-gray-500">from {reviewsCount} reviews</span>
              )}
            </div>
          )}
        </div>
 
        {/* Slider */}
        <div className="relative flex items-center justify-center gap-4">
          {/* Prev */}
          <button
            onClick={goPrev}
            className="hidden sm:flex w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center hover:bg-[#F83482] hover:border-[#F83482] hover:text-white text-gray-600 transition-all flex-shrink-0"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
 
          {/* Card */}
          <div
            className={`
              bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-lg
              transition-all duration-350
              ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
            `}
          >
            {/* Quote icon */}
            <div className="w-10 h-10 bg-[#F83482]/10 rounded-full flex items-center justify-center mb-5">
              <Quote className="w-5 h-5 text-[#F83482]" />
            </div>
 
            {/* Stars */}
            <div className="mb-4">
              {renderStars(currentReview?.rating || 5)}
            </div>
 
            {/* Review text */}
            <blockquote className="text-gray-700 text-sm sm:text-base leading-relaxed italic mb-6">
              "{currentReview?.reviewerContent || currentReview?.text}"
            </blockquote>
 
            {/* Reviewer info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F83482] to-[#BE1572] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {currentReview?.reviewerName?.charAt(0)?.toUpperCase() || 'C'}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">
                  {currentReview?.reviewerName || 'Happy Client'}
                </p>
                <p className="text-xs text-gray-400">Verified Customer</p>
              </div>
            </div>
          </div>
 
          {/* Next */}
          <button
            onClick={goNext}
            className="hidden sm:flex w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center hover:bg-[#F83482] hover:border-[#F83482] hover:text-white text-gray-600 transition-all flex-shrink-0"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
 
        {/* Mobile arrows */}
        <div className="flex sm:hidden justify-center gap-4 mt-5">
          <button onClick={goPrev} className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-[#F83482] hover:text-white text-gray-600 transition-all">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={goNext} className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-[#F83482] hover:text-white text-gray-600 transition-all">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
 
        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`rounded-full transition-all duration-300 ${
                index === active
                  ? 'w-6 h-2.5 bg-[#F83482]'
                  : 'w-2.5 h-2.5 bg-gray-200 hover:bg-gray-300'
              }`}
              aria-label={`Review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default ServiceReviewsSlider;