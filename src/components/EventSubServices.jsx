'use client';

import React, { useEffect, useState } from 'react';
import { Star, MessageSquare } from 'lucide-react';
import { apiGetPublicSubServices } from '../helper/api';

export default function EventSubServices({ serviceId }) {
  const [subServices, setSubServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubServices = async () => {
      try {
        const res = await apiGetPublicSubServices(serviceId);
        if (res.data?.success) {
          setSubServices(res.data.subServices || []);
        }
      } catch (err) {
        console.error('Failed to load sub services:', err);
      } finally {
        setLoading(false);
      }
    };

    if (serviceId) fetchSubServices();
  }, [serviceId]);

  if (loading) return <div className="py-12 text-center text-gray-500">Loading services...</div>;
  if (!subServices.length) return null;

  return (
    <section className="py-12 bg-white w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {subServices.map((card) => (
            <div
              key={card._id}
              className="border border-gray-200 rounded-2xl p-5 sm:p-7 bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Header Badge & Icon */}
                <div className="flex justify-between items-start gap-2">
                  <span className="inline-block px-3 py-1 bg-gray-100 text-[10px] sm:text-[11px] font-bold text-gray-700 tracking-wider uppercase rounded-md">
                    {card.category || 'CORPORATE'}
                  </span>
                  
                  <div className="w-8 h-8 text-gray-700 flex-shrink-0">
                    {card.iconUrl ? (
                      <img src={card.iconUrl} alt={card.title} className="w-full h-full object-contain" />
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-full h-full">
                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.5-2.5" />
                        <path d="M12 12l9-9" />
                        <path d="M15 3h6v6" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-4">{card.title}</h3>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-relaxed">
                  {card.description}
                </p>

                {/* Metadata Badges */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg bg-gray-50">
                    {card.eventCount || '100+ Events'}
                  </span>
                  <span className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg bg-gray-50">
                    {card.duration || '30-90 Days'}
                  </span>
                  <span className="px-3 py-1 text-xs border border-gray-200 text-gray-600 rounded-lg bg-gray-50">
                    {card.startingPrice || 'From 2.5L'}
                  </span>
                </div>

                {/* Included Services Tags */}
                <div className="mt-6 border-t border-gray-100 pt-4">
                  <p className="text-[10px] font-semibold tracking-wider text-gray-400 uppercase mb-2">
                    INCLUDED SERVICES
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {card.includedServices?.map((item, idx) => (
                      <span key={idx} className="px-2.5 py-1 text-xs bg-gray-100 text-gray-700 rounded-md">
                        {item}
                      </span>
                    ))}
                    <span className="text-xs font-bold text-gray-800 cursor-pointer">+4 More</span>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1.5 mt-4 text-xs font-semibold text-gray-800">
                  <Star size={14} className="fill-black text-black" />
                  <span>{card.rating || '4.9'}</span>
                  <span className="text-gray-400 font-normal">
                    ({card.reviewsCount || '230'} Reviews)
                  </span>
                </div>
              </div>

              {/* Action Buttons: Stacks on mobile, side-by-side on tablet+ */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-4 border-t border-gray-100">
                <button className="flex-1 bg-black text-white text-xs sm:text-sm font-semibold py-3 rounded-xl hover:bg-gray-800 transition">
                  Explore Packages
                </button>
                <button className="flex-1 border border-gray-300 text-gray-900 text-xs sm:text-sm font-semibold py-3 rounded-xl hover:bg-gray-50 transition">
                  Get Free Quote
                </button>
                <button className="w-full sm:w-12 h-11 sm:h-auto border border-gray-300 rounded-xl flex items-center justify-center hover:bg-gray-50 transition">
                  <MessageSquare size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}