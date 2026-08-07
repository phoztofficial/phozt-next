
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
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 text-center">
          Loading cities...
        </div>
      </section>
    );
  }

  if (!cities.length) {
    return (
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900">
            Find Us In Your City
          </h2>

          <p className="mt-3 text-gray-500">
            No cities available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-10">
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
    <div className="flex flex-col items-center">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
        {city.cityImage ? (
          <img
            src={city.cityImage}
            alt={city.cityName || 'City'}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-2xl font-bold text-gray-500">
            {city.cityName?.charAt(0)}
          </span>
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

