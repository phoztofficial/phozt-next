'use client';

import { resolveImageUrl } from "../helper/imageUrl";
// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/components/MentorsSection.jsx

import React from 'react';
import { Users, Monitor, Sparkles, Award, Star } from 'lucide-react';

function getInitials(mentor) {
  if (mentor.initials) return mentor.initials;
  return (mentor.name || '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function MentorsSection({ mentors = [] }) {
  if (!mentors.length) return null;

  return (
    <section className="py-10 px-4 md:px-8 bg-white">
      <div className="max-w-2xl mx-auto border border-gray-300 rounded-2xl p-6 sm:p-8">
        <div className="w-14 h-14 rounded-xl border border-gray-300 flex items-center justify-center mb-4">
          <Users size={26} />
        </div>

        <h2 className="text-2xl font-bold mb-4 bg-black text-white">
          1-on-1 with working professionals
        </h2>

        <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Monitor size={16} />
            Learn from Industry Experts
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <Sparkles size={16} />
            Personalized Guidance
          </div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <Award size={16} />
            Career Support
          </div>
        </div>

        <h3 className="text-xl font-bold mb-4">Our Mentors</h3>

        <div className="flex flex-col gap-6">
          {mentors.map((mentor) => (
            <div key={mentor._id} className="flex items-start gap-4">
              {mentor.avatarUrl ? (
                <img
                  src={resolveImageUrl(mentor.avatarUrl)}
                  alt={mentor.name}
                  className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center font-bold text-lg flex-shrink-0">
                  {getInitials(mentor)}
                </div>
              )}

              <div className="min-w-0">
                <h4 className="font-bold text-lg">{mentor.name}</h4>

                <div className="flex items-center gap-1.5 text-sm mt-0.5">
                  <Star size={14} fill="currentColor" />
                  <span className="font-medium">{mentor.rating}</span>
                  <span className="text-gray-400">
                    ({mentor.reviewCount} reviews)
                  </span>
                </div>

                {mentor.role && (
                  <p className="text-sm text-gray-600 mt-1">{mentor.role}</p>
                )}

                <div className="flex items-center gap-1.5 text-sm mt-1">
                  <span
                    className={`w-2 h-2 rounded-full ${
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
    </section>
  );
}