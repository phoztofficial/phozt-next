import { resolveImageUrl } from "../../../../helper/imageUrl";
import React from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';

// Fetch vendor page data directly on the server (Server Component)
async function getServicePageData(vendorSlug) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080'}/pages/service-page?slug=${vendorSlug}`,
      { cache: 'no-store' } // Ensure fresh data on request
    );

    if (!res.ok) return null;
    const data = await res.json();
    return data.data || null;
  } catch (error) {
    console.error('Failed to fetch service page data:', error);
    return null;
  }
}

export default async function VendorServicePage({ params }) {
  const { vendorSlug } = params;
  const pageData = await getServicePageData(vendorSlug);

  // Trigger 404 page if vendor page data is not found
  if (!pageData) {
    notFound();
  }

  // Extract relevant tab sections with fallback empty arrays/objects
  const basicInfo = pageData?.basicInfo || {};
  const hero = pageData?.hero || {};
  const packages = pageData?.packages || [];

  return (
    <main className="min-h-screen bg-gray-50 pb-16">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
              {basicInfo.location || 'Verified Partner'}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold mt-2 leading-tight">
              {hero.heading || basicInfo.pageTitle || 'Event Photography & Videography'}
            </h1>
            <p className="text-gray-300 mt-4 text-base md:text-lg">
              {hero.subheading || basicInfo.h1Description || 'Book top-tier professional creative teams.'}
            </p>
          </div>

          {basicInfo.bannerImage && (
            <div className="relative w-full md:w-80 h-48 rounded-xl overflow-hidden shadow-lg border border-slate-700">
              <Image
                src={resolveImageUrl(basicInfo.bannerImage)}
                alt={basicInfo.pageTitle || 'Vendor Banner'}
                fill
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Dynamic Service Packages / Category Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Available Packages & Services</h2>
            <p className="text-sm text-gray-500 mt-1">
              Select a service tier below to request a quote or book directly.
            </p>
          </div>
        </div>

        {packages.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl text-center border text-gray-500">
            No active packages available for this service page yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map((pkg, index) => (
              <div
                key={pkg._id || index}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-bold px-3 py-1 bg-amber-50 text-amber-700 rounded-full tracking-wide uppercase">
                      {pkg.category || 'General'}
                    </span>
                    {pkg.rating && (
                      <span className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                        ★ {pkg.rating} ({pkg.reviewCount || 0})
                      </span>
                    )}
                  </div>

                  {/* Card Main Info */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{pkg.description}</p>

                  {/* Package Metadata */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg">
                    <div>
                      <span className="block text-gray-400">Events Completed</span>
                      <span className="font-semibold text-gray-800">{pkg.eventsCount || '100+'}</span>
                    </div>
                    <div>
                      <span className="block text-gray-400">Timeline</span>
                      <span className="font-semibold text-gray-800">{pkg.durationRange || pkg.timeline || '30-90 Days'}</span>
                    </div>
                  </div>

                  {/* Included Services Tags */}
                  {pkg.includedServices && pkg.includedServices.length > 0 && (
                    <div className="mb-6">
                      <span className="text-xs font-semibold text-gray-700 block mb-2">
                        Included Deliverables:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {pkg.includedServices.map((service, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                          >
                            ✓ {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer & Pricing */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <div>
                    <span className="text-xs text-gray-400 block">Starting from</span>
                    <span className="text-lg font-extrabold text-gray-900">
                      {pkg.startingPrice || 'On Request'}
                    </span>
                  </div>
                  <button className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors">
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}