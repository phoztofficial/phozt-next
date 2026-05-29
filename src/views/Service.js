'use client';

import React, {
  useState,
  useEffect,
} from 'react';

import { useParams, useRouter } from 'next/navigation';
import { ChevronUp } from 'lucide-react';

import ServiceHero from '../components/ServiceHero';

import {
  apiGetServicePageBySlugUrl,
} from '../helper/api';

import {
  buildFaqSchema,
  buildRatingSchema,
} from '../utils/seoSchema';


// 🔥 Lazy Components
import OurFinestServiceVendors from '../components/OurFinestServiceVendors';
import SeamlessProcess from '../components/SeamlessProcess';
import ServiceReviewsSlider from '../components/ServiceReviewsSlider';
import TopArticles from '../components/TopArticles';
import ServiceAboutUs from '../components/ServiceAboutUs';
import RelatedServiceLinks from '../components/RelatedServiceLinks';
import ServiceTopSearches from '../components/ServiceTopSearches';
import FaqSection from '../components/FaqSection';


function ServiceDynamic({ slugUrl: propSlugUrl, initialData = null }) {
  const params = useParams();
  const slugUrl = propSlugUrl || params?.slugUrl;
  const router = useRouter();

  const [serviceData, setServiceData] = useState(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    budget: null,
    location: null,
    experience: null,
    rating: null,
    serviceType: null,
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const fetchServicePage = async () => {
      if (initialData) return;
      if (!slugUrl) {
        setError('No service page specified');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        console.log('Fetching service page for slug:', slugUrl);
        const response = await apiGetServicePageBySlugUrl(slugUrl);

        if (response.data.success) {
          console.log('Service page data fetched:', response.data.data);
          setServiceData(response.data.data);
        } else {
          setError(response.data.message || 'Service page not found');
        }
      } catch (err) {
        console.error('Error fetching service page:', err);
        setError('Failed to load service page. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchServicePage();
  }, [slugUrl, initialData]);

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({ ...prev, [filterType]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      budget: null,
      location: null,
      experience: null,
      rating: null,
      serviceType: null,
    });
  };

  const handleApplyFilters = () => {
    console.log('Applying filters:', filters);
    alert(`Filters applied: ${JSON.stringify(filters, null, 2)}`);
  };

  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  // Loading State
  if (loading) {
  return (
    <div className="min-h-screen bg-gray-50 animate-pulsez-999">
      {/* HERO SHIMMER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-3 space-y-4">
              <div className="h-7 w-32 rounded-full bg-gray-300" />

              <div className="space-y-3">
                <div className="h-10 w-[90%] rounded-xl bg-gray-300" />
                <div className="h-10 w-[70%] rounded-xl bg-gray-300" />
              </div>

              <div className="space-y-2 pt-2">
                <div className="h-4 w-full rounded bg-gray-200" />
                <div className="h-4 w-[90%] rounded bg-gray-200" />
                <div className="h-4 w-[75%] rounded bg-gray-200" />
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                <div className="bg-gray-300 h-16 w-full" />

                <div className="p-5 space-y-3">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="h-11 rounded-xl bg-gray-200"
                    />
                  ))}

                  <div className="h-12 rounded-xl bg-gray-300 mt-2" />

                  <div className="h-3 w-40 mx-auto rounded bg-gray-200 mt-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VENDOR CARD SHIMMER */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 space-y-3">
          <div className="h-5 w-32 rounded-full bg-gray-200" />
          <div className="h-8 w-72 rounded-lg bg-gray-300" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white"
            >
              {/* image */}
              <div className="aspect-[4/3] bg-gray-200" />

              {/* body */}
              <div className="p-3 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="h-3 w-20 rounded bg-gray-200" />
                  <div className="h-5 w-12 rounded-full bg-gray-200" />
                </div>

                <div className="h-5 w-36 rounded bg-gray-300" />

                <div className="space-y-2">
                  <div className="h-3 w-full rounded bg-gray-200" />
                  <div className="h-3 w-[85%] rounded bg-gray-200" />
                </div>

                <div className="flex gap-2 flex-wrap">
                  <div className="h-5 w-16 rounded-md bg-gray-200" />
                  <div className="h-5 w-20 rounded-md bg-gray-200" />
                  <div className="h-5 w-14 rounded-md bg-gray-200" />
                </div>

                <div className="flex justify-between pt-2">
                  <div className="h-3 w-16 rounded bg-gray-200" />
                  <div className="h-4 w-20 rounded bg-gray-300" />
                </div>

                <div className="flex gap-2 pt-1">
                  <div className="h-9 flex-1 rounded-xl bg-gray-300" />
                  <div className="h-9 w-9 rounded-xl bg-gray-200" />
                  <div className="h-9 w-9 rounded-xl bg-gray-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Service Not Found
          </h2>
          <button
            onClick={() => router.push('/')}
            className="bg-gray-300 text-black px-6 py-2 rounded-lg hover:bg-[#F83482] hover:text-white"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  const {
    basicInfo,
    content,
    seo,
    services,
    blocks,
    internalLinks,
    otherVendors,
    reviews,
    topSearches,
    faqs,
    ratingSchema,
    metadata,
  } = serviceData;

  const metaTitle = seo?.metaTitle || basicInfo?.pageTitle || 'Phozt Services';
  const metaDescription =
    seo?.metaDescription ||
    `Find the best ${basicInfo?.pageTitle || 'photography'} services near you`;
  const focusedKeyword = seo?.focusedKeyword || '';
  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/${basicInfo?.slugUrl || slugUrl}`
      : `https://phozt.com/${basicInfo?.slugUrl || slugUrl}`;
  const faqSchema = buildFaqSchema(faqs);
  const aggregateRatingSchema = buildRatingSchema({
    ratingSchema,
    reviews,
    pageTitle: basicInfo?.pageTitle || 'Phozt Services',
    description: metaDescription,
    url: canonicalUrl,
    defaultType: 'Service',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {aggregateRatingSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }} />
      )}

      <ServiceHero
        serviceData={serviceData}
        basicInfo={basicInfo}
        content={content}
      />

      {/* Mobile Filter Toggle Button */}
      {/* <div className="lg:hidden bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <button
            onClick={toggleFilter}
            className="flex items-center justify-center w-full py-2 px-4 bg-[#BE1572] text-white rounded-lg hover:bg-[#a81265] transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
            <span className="ml-2 bg-white/20 text-xs px-2 py-1 rounded-full">
              {Object.values(filters).filter(Boolean).length}
            </span>
          </button>
        </div>
      </div> */}

      {/* Main Layout with Sidebar */}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Side Filter Bar */}
          <div className={`${isFilterOpen ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto">
              {/* <SideFilterBar ... /> */}
            </div>
          </div>

          {/* Right Side - All Other Components */}
          <div className="">
            {/* Active Filters Display */}
            {/* <div className="bg-white border-b p-4">
              <div className="max-w-7xl mx-auto">
                <div className="flex items-center justify-between">
                  {Object.values(filters).some(Boolean) && (
                    <button
                      onClick={handleClearFilters}
                      className="text-sm text-red-600 hover:text-red-800"
                    >
                      Clear All
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {Object.entries(filters)
                    .filter(([_, value]) => value)
                    .map(([key, value]) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full"
                      >
                        {key}: {value}
                        <button
                          onClick={() => handleFilterChange(key, null)}
                          className="text-blue-500 hover:text-blue-700 ml-1"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                </div>
              </div>
            </div> */}

            {/* All Other Components */}
            <div className="space-y-8 py-8">
              <OurFinestServiceVendors
                vendorsData={otherVendors}
                basicInfo={basicInfo}
                serviceTitle={basicInfo?.pageTitle || 'Our Service'}
              />

              <ServiceReviewsSlider
                reviews={reviews}
                averageRating={metadata?.stats?.averageRating}
                reviewsCount={metadata?.stats?.reviewsCount}
              />

              <SeamlessProcess
                serviceType={basicInfo?.pageTitle?.split(' ')[0] || 'Service'}
              />

              <TopArticles
                serviceName={basicInfo?.pageTitle || 'Service'}
                topSearches={topSearches}
              />

              <RelatedServiceLinks
                internalLinks={internalLinks}
                serviceName={basicInfo?.pageTitle || 'Service'}
                locationName="Bangalore"
              />

              <ServiceTopSearches
                topSearches={topSearches}
                serviceName={basicInfo?.pageTitle || 'Service'}
              />

              <ServiceAboutUs
                content={content}
                serviceName={basicInfo?.pageTitle || 'Service'}
              />

              <FaqSection
                faqs={faqs}
                title={`${basicInfo?.pageTitle || 'Service'} FAQs`}
              />

              {/* <VendorRegistration
                serviceName={basicInfo?.pageTitle || 'Service'}
                serviceSlug={basicInfo?.slugUrl}
              /> */}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 w-12 h-12 rounded-full
            backdrop-blur-md bg-gray-300
            border border-white/30
            shadow-xl
            flex items-center justify-center
            text-white
            z-50
            hover:bg-gray-400
            transition-all duration-300
          "
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default ServiceDynamic;
