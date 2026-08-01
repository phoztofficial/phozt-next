// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/components/CoursesSection.jsx
'use client';

import React, { useState } from 'react';
import {
  Camera,
  Flame,
  Star,
  Clock,
  Monitor,
  CalendarCheck,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const PAGE_SIZE = 4;

const featureIcons = [CalendarCheck, BadgeCheck];

export default function CoursesSection({ courses = [] }) {
  const [page, setPage] = useState(1);

  if (!courses.length) return null;

  const totalPages = Math.ceil(courses.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visible = courses.slice(start, start + PAGE_SIZE);

  return (
    <section className="py-10 px-4 md:px-8 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {visible.map((course) => (
          <div
            key={course._id}
            className="border border-gray-300 rounded-2xl p-6 flex flex-col bg-white text-black"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl border border-gray-300 flex items-center justify-center">
                <Camera size={22} />
              </div>

              {course.featured ? (
                <span className="flex items-center gap-1 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full">
                  <Flame size={12} />
                  Featured
                </span>
              ) : null}
            </div>

            <h3 className="text-xl font-bold mb-2">{course.title}</h3>

            {course.description ? (
              <p className="text-gray-600 text-sm mb-3">
                {course.description}
              </p>
            ) : null}

            {course.rating > 0 ? (
              <div className="flex items-center gap-1.5 text-sm mb-4 pb-4 border-b border-gray-100">
                <Star size={16} fill="currentColor" />
                <span className="font-medium">{course.rating}</span>
                <span className="text-gray-400">
                  ({course.reviewCount} reviews)
                </span>
              </div>
            ) : null}

            <div className="flex flex-col gap-3 mb-6">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock size={16} />
                {course.durationWeeks} Weeks
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <Monitor size={16} />
                {course.mode}
              </div>

              {(course.features || []).map((feature, i) => {
                const Icon = featureIcons[i % featureIcons.length];
                return (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <Icon size={16} />
                    {feature}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
              <a
                href={course.enquireLink || '#'}
                className="flex-1 text-center border border-black rounded-full py-2.5 text-sm font-semibold hover:bg-black hover:text-white transition"
              >
                Enquire Now
              </a>

              <a
                href={course.detailsLink || '#'}
                className="flex-1 text-center border border-black rounded-full py-2.5 text-sm font-semibold hover:bg-black hover:text-white transition"
              >
                View Details
              </a>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 ? (
        <div className="flex items-center justify-center gap-3 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => setPage(n)}
              className={`w-8 h-8 rounded-full text-sm flex items-center justify-center ${
                page === n
                  ? 'bg-gray-900 text-white'
                  : 'border border-gray-300 text-gray-600'
              }`}
            >
              {n}
            </button>
          ))}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      ) : null}
    </section>
  );
}