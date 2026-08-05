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

  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-black text-center mb-12">
          Find Us In Your City
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-10">
          {cities.map((city) => (
            <CityCard key={city._id} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
};

const CityCard = ({ city }) => {
  return (
    <div className="flex flex-col items-center cursor-pointer group">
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