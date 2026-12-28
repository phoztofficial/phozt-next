'use client';
import { resolveImageUrl } from "../../helper/imageUrl";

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
      <section className="relative overflow-hidden py-10 bg-gradient-to-b from-[#2F3AF0] to-[#151C9C] text-white">
        <div className="container mx-auto px-4 text-center relative">
          Loading cities...
        </div>
      </section>
    );
  }

  if (!cities.length) {
    return (
      <section className="relative overflow-hidden py-10 bg-gradient-to-b from-[#2F3AF0] to-[#151C9C] text-white">
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-2xl font-bold text-white">
            Find Us In Your City
          </h2>

          <p className="mt-3 text-white/60">
            No cities available.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden py-14 bg-gradient-to-b from-[#2F3AF0] to-[#151C9C] text-white">
      {/* Soft warm accent blobs — purely decorative, sit behind the grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-[#FF9500]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-16 w-80 h-80 rounded-full bg-[#C6A15B]/15 blur-3xl"
      />

      <div className="container mx-auto px-4 relative">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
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
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white/10 ring-1 ring-[#FF9500]/50 flex items-center justify-center">
        {city.cityImage ? (
          <img
            src={resolveImageUrl(city.cityImage)}
            alt={city.cityName || 'City'}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-2xl font-bold text-white/80">
            {city.cityName?.charAt(0)}
          </span>
        )}
      </div>

      <div className="mt-3 text-sm sm:text-base font-bold text-white text-center">
        {city.cityName}
      </div>

      <div className="mt-1 text-xs sm:text-sm text-white/60 text-center">
        {(city.proCount || 0).toLocaleString()} Pros
      </div>
    </div>
  );
};

export default FindUsInCity;