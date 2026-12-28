'use client';
import { resolveImageUrl } from "../../helper/imageUrl";

import React, { useEffect, useState } from 'react';
import { Cormorant_Garamond } from 'next/font/google';
import { apiGetPublicActiveCities } from '../../helper/api';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
});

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
      <section className="relative overflow-hidden py-10 bg-[#100D0B] text-[#F3E6D0]">
        <div className="container mx-auto px-4 text-center relative">
          Loading cities...
        </div>
      </section>
    );
  }

  if (!cities.length) {
    return (
      <section className="relative overflow-hidden py-10 bg-[#100D0B] text-[#F3E6D0]">
        <div className="container mx-auto px-4 text-center relative">
          <h2 className={`${serif.className} text-3xl font-medium text-[#F3E6D0]`}>
            Find Us In Your City
          </h2>

          <p className="mt-3 text-[#A89A86]">
            No cities available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-14 bg-[#100D0B] text-[#F3E6D0]">
      <div className="container mx-auto px-4 relative">
        <h2 className={`${serif.className} text-3xl sm:text-5xl font-medium text-[#F3E6D0] text-center mb-10`}>
          Find Us In Your <em className="text-[#D2AC73]">City</em>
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
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-[#1C1815] ring-1 ring-[#D2AC73]/70 flex items-center justify-center">
        {city.cityImage ? (
          <img
            src={resolveImageUrl(city.cityImage)}
            alt={city.cityName || 'City'}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={`${serif.className} text-3xl font-semibold text-[#D2AC73]`}>
            {city.cityName?.charAt(0)}
          </span>
        )}
      </div>

      <div className={`${serif.className} mt-3 text-lg sm:text-xl font-semibold text-[#F3E6D0] text-center`}>
        {city.cityName}
      </div>

      <div className="mt-1 text-xs sm:text-sm text-[#A89A86] text-center">
        {(city.proCount || 0).toLocaleString()} Pros
      </div>
    </div>
  );
};

export default FindUsInCity;