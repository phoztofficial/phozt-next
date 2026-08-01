// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/components/FeaturedCoursesSection.jsx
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
  Users,
  Sparkles,
  Award,
} from 'lucide-react';
import LeadFormModal from "./LeadFormModal";

const PAGE_SIZE = 4;

const featureIcons = [CalendarCheck, BadgeCheck];

function getInitials(mentor) {
  if (mentor.initials) return mentor.initials;
  return (mentor.name || '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}


function CourseCard({ course, onEnquire }) {  return (
    <div className="border border-gray-300 rounded-xl p-5 flex flex-col bg-white text-black">
      <div className="flex items-start justify-between mb-4 bg-gray">
        <div className="w-11 h-11 rounded-lg border border-gray-300 flex items-center justify-center bg-gray-200">
          <Camera size={28} />
        </div>

        {course.featured ? (
          <span className="flex items-center gap-1 bg-gray-900 text-white text-xs px-3 py-1 rounded-full">
            <Flame size={11} />
            Featured
          </span>
        ) : null}
      </div>

      <h3 className="text-lg font-bold mb-1">{course.title}</h3>
      <div className="w-10 h-0.5 bg-gray-900 mb-3" />

      {course.description ? (
        <p className="text-gray-600 text-sm mb-3">{course.description}</p>
      ) : null}

      {course.rating > 0 ? (
        <div className="flex items-center gap-1.5 text-sm mb-4 pb-4 border-b border-gray-100">
          <Star size={15} fill="currentColor" />
          <span className="font-medium">{course.rating}</span>
          <span className="text-gray-400">({course.reviewCount} reviews)</span>
        </div>
      ) : null}

      <div className="flex flex-col gap-2.5 mb-5">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Clock size={15} />
          {course.durationWeeks} Weeks
        </div>

        <div className="flex items-center gap-2 text-sm font-medium ">
          <Monitor size={15} />
          {course.mode}
        </div>

        {(course.features || []).map((feature, i) => {
          const Icon = featureIcons[i % featureIcons.length];
          return (
            <div
              key={feature}
              className="flex items-center gap-2 text-sm font-medium"
            >
              <Icon size={15} />
              {feature}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-auto">
        <button
  onClick={onEnquire}
  className="flex-1 text-center border border-black rounded-full py-2 text-sm font-semibold hover:bg-black hover:text-white transition"
>
  Enquire Now
</button>

        <a
          href={course.detailsLink || '#'}
          className="flex-1 text-center border border-black rounded-full py-2 text-sm font-semibold hover:bg-black hover:text-white transition"
        >
          View Details
        </a>
      </div>
    </div>
  );
}

function MentorsPanel({ mentors }) {
  return (
    <div className="border border-gray-300 rounded-2xl p-6 h-full text-black ">
      <div className="w-12 h-12 rounded-xl border border-gray-300 flex items-center justify-center mb-4 bg-gray-200">
        <Users size={28} />
      </div>

      <h3 className="text-xl font-bold mb-4 text-black">
        1-on-1 with working professionals
      </h3>

      <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm font-medium">
        <div className="flex items-center gap-1.5">
          <Monitor size={15} />
          Learn from Industry Experts
        </div>
        <div className="flex items-center gap-1.5">
          <Sparkles size={15} />
          Personalized Guidance
        </div>
        <div className="flex items-center gap-1.5">
          <Award size={15} />
          Career Support
        </div>
      </div>

      <h4 className="text-lg font-bold mb-4">Our Mentors</h4>

      <div className="flex flex-col gap-5">
        {mentors.map((mentor) => (
          <div key={mentor._id} className="flex items-start gap-3">
            {mentor.avatarUrl ? (
              <img
                src={mentor.avatarUrl}
                alt={mentor.name}
                className="w-12 h-12 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-bold flex-shrink-0">
                {getInitials(mentor)}
              </div>
            )}

            <div className="min-w-0">
              <h5 className="font-bold">{mentor.name}</h5>

              <div className="flex items-center gap-1.5 text-sm mt-0.5">
                <Star size={13} fill="currentColor" />
                <span className="font-medium">{mentor.rating}</span>
                <span className="text-gray-400">
                  ({mentor.reviewCount} reviews)
                </span>
              </div>

              {mentor.role ? (
                <p className="text-sm text-gray-600 mt-0.5">{mentor.role}</p>
              ) : null}

              <div className="flex items-center gap-1.5 text-sm mt-0.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    mentor.isOnline ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                />
                <span className="font-medium">
                  {mentor.isOnline ? 'Online Now' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeaturedCoursesSection({
  courses = [],
  mentors = [],
}) {
  const [page, setPage] = useState(1);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
const [selectedCourse, setSelectedCourse] = useState("");

  if (!courses.length && !mentors.length) return null;

  const totalPages = Math.ceil(courses.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const visibleCourses = courses.slice(start, start + PAGE_SIZE);

  return (
    <section className="py-14 px-4 md:px-8 bg-white mt-">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-black">
        Explore Featured Courses
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {courses.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {visibleCourses.map((course) => (
  <CourseCard
    key={course._id}
    course={course}
    onEnquire={() => {
      setSelectedCourse(course.title);
      setIsLeadModalOpen(true);
    }}
  />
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

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (n) => (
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
                    ),
                  )}

                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center disabled:opacity-30"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              ) : null}
            </>
          ) : null}
        </div>

        {mentors.length > 0 ? (
          <div className="lg:col-span-1">
            <MentorsPanel mentors={mentors} />
          </div>
        ) : null}
      </div>
      <LeadFormModal
  isOpen={isLeadModalOpen}
  onClose={() => setIsLeadModalOpen(false)}
  prefillService={selectedCourse}
/>
    </section>
  );
}