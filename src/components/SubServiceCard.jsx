import React from 'react';
import { Star, MessageCircle } from 'lucide-react';

export default function ServiceCard({ service }) {
  return (
    <div className="border border-gray-200 rounded-2xl p-6 bg-white shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between">
      <div>
        {/* Category Tag & Top Right Icon */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold uppercase px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md">
            {service.category}
          </span>
          <div className="w-8 h-8 text-gray-800">🚀</div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.description}</p>

        {/* Metrics Pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs border border-gray-200 rounded-md px-2.5 py-1 text-gray-600">
            {service.eventsCount}
          </span>
          <span className="text-xs border border-gray-200 rounded-md px-2.5 py-1 text-gray-600">
            {service.timeline}
          </span>
          <span className="text-xs border border-gray-200 rounded-md px-2.5 py-1 text-gray-600">
            {service.startingPrice}
          </span>
        </div>

        {/* Included Services */}
        <div className="mb-4">
          <p className="text-[10px] font-bold uppercase text-gray-400 mb-2">INCLUDED SERVICES</p>
          <div className="flex flex-wrap gap-1.5 items-center">
            {service.includedServices.slice(0, 4).map((item, idx) => (
              <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">
                {item}
              </span>
            ))}
            {service.includedServices.length > 4 && (
              <span className="text-xs font-semibold text-gray-800 underline ml-1 cursor-pointer">
                +{service.includedServices.length - 4} More
              </span>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm font-semibold mb-6">
          <Star className="w-4 h-4 fill-black text-black" />
          <span>{service.rating || '4.9'}</span>
          <span className="text-gray-400 font-normal">({service.reviewCount || 0} Reviews)</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button className="flex-1 bg-black text-white font-semibold text-sm py-2.5 rounded-lg hover:bg-gray-800">
          Explore Packages
        </button>
        <button className="flex-1 border border-gray-300 font-semibold text-sm py-2.5 rounded-lg hover:bg-gray-50">
          Get Free Quote
        </button>
        <button className="border border-gray-300 p-2.5 rounded-lg hover:bg-gray-50 text-gray-700">
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}