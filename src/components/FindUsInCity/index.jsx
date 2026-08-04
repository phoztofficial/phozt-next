'use client';

import React, { useEffect, useState } from 'react';
import { apiGetPublicActiveCities } from '../../helper/api';

const FindUsInCity = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCities = async () => {
      try {
        const res = await apiGetPublicActiveCities();

        if (res.data?.success) {
          setCities(res.data.data || []);
        }
      } catch (error) {
        console.error('Error loading cities:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCities();
  }, []);

  if (loading) {
    return (
      <section className="w-full py-10 bg-white">
        <p className="text-center text-gray-500">Loading cities...</p>
      </section>
    );
  }

  if (!cities.length) {
    return (
      <section className="w-full py-10 bg-white">
        <h2 className="text-center text-3xl font-extrabold text-black mb-4">
          Find Us In Your City
        </h2>
        <p className="text-center text-gray-500">No cities available.</p>
      </section>
    );
  }

  // Split cities into two balanced halves for the two rows
  const halfLength = Math.ceil(cities.length / 2);
  const row1Cities = cities.slice(0, halfLength);
  const row2Cities = cities.slice(halfLength);

  // Duplicate each half array to form seamless 0% -> -50% infinite loops
  const displayRow1 = [...row1Cities, ...row1Cities];
  const displayRow2 = [...row2Cities, ...row2Cities];

  return (
    <section className="w-full py-10 bg-white overflow-hidden">
      {/* Keyframe styles for left & right scrolling */}
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-scroll-left {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marqueeLeft 35s linear infinite;
        }
        .animate-scroll-right {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marqueeRight 35s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-black text-center mb-10">
          Find Us In Your City
        </h2>

        {/* Viewport Wrapper with Gradient Edges */}
        <div className="relative w-full overflow-hidden flex flex-col gap-8">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />

          {/* ROW 1: Smooth Left Scroll */}
          <div className="animate-scroll-left hover:[animation-play-state:paused]">
            {displayRow1.map((city, index) => (
              <CityCard key={`row1-${city._id}-${index}`} city={city} />
            ))}
          </div>

          {/* ROW 2: Smooth Right Scroll */}
          <div className="animate-scroll-right hover:[animation-play-state:paused]">
            {displayRow2.map((city, index) => (
              <CityCard key={`row2-${city._id}-${index}`} city={city} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable City Card Component
const CityCard = ({ city }) => {
  return (
    <div className=" mt-10 flex flex-col items-center flex-shrink-0 w-28 sm:w-36 md:w-40 mx-3 sm:mx-4 cursor-pointer group">
      <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full overflow-hidden border border-gray-200 shadow-md transition-transform duration-300 group-hover:-translate-y-2">
        {city.cityImage ? (
          <img
            src={city.cityImage}
            alt={city.cityName}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500 text-2xl font-bold">
            {city.cityName?.charAt(0)}
          </div>
        )}
      </div>

      <div className="mt-3 text-sm sm:text-base font-bold text-gray-900 text-center">
        {city.cityName}
      </div>

      <div className="mt-1 text-xs sm:text-sm text-gray-500 text-center">
        {(city.proCount || 0).toLocaleString()} Pros
      </div>
    </div>
  );
};

export default FindUsInCity;