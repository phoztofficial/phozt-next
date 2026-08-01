'use client';

import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import dynamic from 'next/dynamic';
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
const SeamlessProcess = dynamic(() => import('../components/SeamlessProcess'), { loading: () => null });
const ServiceReviewsSlider = dynamic(() => import('../components/ServiceReviewsSlider'), { loading: () => null });
const ServicePricingPackages = dynamic(() => import('../components/ServicePricingPackages'), { loading: () => null });
const TopArticles = dynamic(() => import('../components/TopArticles'), { loading: () => null });
const ServiceAboutUs = dynamic(() => import('../components/ServiceAboutUs'), { loading: () => null });
const RelatedServiceLinks = dynamic(() => import('../components/RelatedServiceLinks'), { loading: () => null });
const ServiceTopSearches = dynamic(() => import('../components/ServiceTopSearches'), { loading: () => null });
const FaqSection = dynamic(() => import('../components/FaqSection'), { loading: () => null });

const LazySection = ({ children, height = '560px' }) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isVisible) return;
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={sectionRef}
      style={!isVisible ? { contentVisibility: 'auto', containIntrinsicSize: `0 ${height}` } : undefined}
    >
      {isVisible ? children : null}
    </div>
  );
};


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
console.log("========== SERVICE PAGE ==========");
console.log("Route Params:", params);
console.log("Slug:", slugUrl);
console.log("=================================");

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
    pricingPackages,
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
    businessName: "Phozt",
  areaServed: "Bangalore",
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
       

            {/* All Other Components */}
            <div className="space-y-8 py-8">
              <OurFinestServiceVendors
                vendorsData={otherVendors}
                basicInfo={basicInfo}
                serviceTitle={basicInfo?.pageTitle || 'Our Service'}
              />

              <LazySection height="420px">
                <ServiceReviewsSlider
                  reviews={reviews}
                  averageRating={metadata?.stats?.averageRating}
                  reviewsCount={metadata?.stats?.displayReviewsCount ?? reviews?.length}
                />
              </LazySection>

              <LazySection height="640px">
                <ServicePricingPackages pricingPackages={pricingPackages} />
              </LazySection>

              <LazySection height="420px">
                <SeamlessProcess
                  serviceType={basicInfo?.pageTitle?.split(' ')[0] || 'Service'}
                />
              </LazySection>

              <LazySection height="520px">
                <TopArticles
                  serviceName={basicInfo?.pageTitle || 'Service'}
                  topSearches={topSearches}
                />
              </LazySection>

              <LazySection height="360px">
                <RelatedServiceLinks
                  internalLinks={internalLinks}
                  serviceName={basicInfo?.pageTitle || 'Service'}
                  locationName="Bangalore"
                />
              </LazySection>

              <LazySection height="320px">
                <ServiceTopSearches
                  topSearches={topSearches}
                  serviceName={basicInfo?.pageTitle || 'Service'}
                />
              </LazySection>

              <LazySection height="520px">
                <ServiceAboutUs
                  content={content}
                  serviceName={basicInfo?.pageTitle || 'Service'}
                />
              </LazySection>

              <LazySection height="420px">
                <FaqSection
                  faqs={faqs}
                  title={`${basicInfo?.pageTitle || 'Service'} FAQs`}
                />
              </LazySection>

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
