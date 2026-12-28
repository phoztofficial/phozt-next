import { resolveImageUrl } from "../helper/imageUrl";
import React from "react";
import { useSlug } from "../context/SlugContext";

const PopularEvents = ({ blocks = [] }) => {
  const { navigateToSlug } = useSlug();

  const handleEventClick = (block) => {
    if (!block?.linkPage) return;

    navigateToSlug(block.linkPage, block);
  };

  if (!blocks.length) {
    return null;
  }

  return (
    <section className="w-full bg-white py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            Popular Events
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blocks.map((block) => (
            <div
              key={block._id}
              onClick={() => handleEventClick(block)}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-white border border-gray-200 hover:border-[#DF0E77] hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={resolveImageUrl(block.imageUrl)}
                  alt={block.serviceName}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-lg text-gray-900 line-clamp-1 group-hover:text-[#DF0E77] transition-colors">
                    {block.serviceName}
                  </h3>

                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-[#DF0E77] flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>

                <p className="mt-3 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                  {block.serviceDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
      );
};

export default PopularEvents;