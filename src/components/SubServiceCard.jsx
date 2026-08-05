import Image from 'next/image';
import { Star } from 'lucide-react'; // Or your icon library

export default function ServiceCard({ cardData }) {
  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      {/* Header Section */}
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold tracking-wide text-gray-800 uppercase">
          {cardData?.category || "CORPORATE"}
        </span>
        <div className="relative h-12 w-12">
          {/* Replace src with your rocket/service icon path */}
          <Image 
            src="/file.svg" 
            alt="Service Icon" 
            width={48} 
            height={48} 
          />
        </div>
      </div>

      {/* Title & Description */}
      <h3 className="mt-3 text-2xl font-bold tracking-tight text-gray-900">
        {cardData?.title || "Corporate Event Management"}
      </h3>
      <p className="mt-2 text-base text-gray-600">
        {cardData?.description || "End-to-end planning for corporate meetings, celebrations, conferences, and business events"}
      </p>

      {/* Key Metric Badges */}
      <div className="mt-4 flex flex-wrap gap-3">
        <span className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700">
          195+ Events
        </span>
        <span className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700">
          30-90 Days
        </span>
        <span className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700">
          From 1.5L
        </span>
      </div>

      <hr className="my-5 border-gray-100" />

      {/* Included Services Section */}
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          INCLUDED SERVICES
        </h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Photography", "Decoration", "Catering", "AV Systems", "Sound & LED"].map((service) => (
            <span
              key={service}
              className="rounded-full bg-gray-100 px-3.5 py-1.5 text-sm font-medium text-gray-700"
            >
              {service}
            </span>
          ))}
        </div>
      </div>

      {/* Ratings */}
      <div className="mt-4 flex items-center gap-1.5 text-sm">
        <Star className="h-4 w-4 fill-black text-black" />
        <span className="font-bold text-gray-900">4.9</span>
        <span className="text-gray-500">(130 Reviews)</span>
      </div>

      <hr className="my-5 border-gray-100" />

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button className="flex-1 rounded-xl bg-black py-3.5 text-center text-sm font-semibold text-white transition hover:bg-gray-800">
          TESTING SUB SERVICE
        </button>
        <button className="flex-1 rounded-xl border border-black bg-white py-3.5 text-center text-sm font-semibold text-black transition hover:bg-gray-50">
          Get Free Quote
        </button>
        <a
          href="https://wa.me/your-number"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-black bg-white transition hover:bg-gray-50"
        >
          {/* WhatsApp SVG Icon */}
          <svg className="h-6 w-6 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        </a>
      </div>
    </div>
  );
}