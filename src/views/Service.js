'use client';

import React, {
  useState,
  useEffect,
  useRef,
} from 'react';

import dynamic from 'next/dynamic';
import {
  useParams,
  useRouter,
} from 'next/navigation';

import { ChevronUp } from 'lucide-react';

import Hero from '../components/Hero';
const OtherServices = dynamic(
  () => import('@/components/OtherServices'),
  {
    loading: () => null,
  }
);
const ServicePackages = dynamic(
  () => import('../components/ServicePackages'),
  {
    loading: () => null,
  }
);

import {
  apiGetServicePageBySlugUrl,
} from '../helper/api';

import {
  buildFaqSchema,
  buildRatingSchema,
} from '../utils/seoSchema';

const EventSubServices = dynamic(
  () => import('../components/EventSubServices'),
  {
    loading: () => null,
  }
);

const ReviewsSlider = dynamic(
  () => import('../components/ReviewsSlider'),
  {
    loading: () => null,
  }
);

const TopArticles = dynamic(
  () => import('../components/TopArticles'),
  {
    loading: () => null,
  }
);

const FaqSection = dynamic(
  () => import('../components/FaqSection'),
  {
    loading: () => null,
  }
);

const AboutUs = dynamic(
  () => import('../components/AboutUs'),
  {
    loading: () => null,
  }
);

const LazySection = ({
  children,
  height = '450px',
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{
        minHeight: visible ? 'auto' : height,
      }}
    >
      {visible && children}
    </div>
  );
};

function ServiceDynamic({
  slugUrl: propSlugUrl,
  initialData = null,
  subServices = [],
}) {
  const params = useParams();
  const router = useRouter();

  const slugUrl = propSlugUrl || params?.slugUrl;

  const [serviceData, setServiceData] = useState(initialData);
  const [eventServices, setEventServices] = useState(subServices);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (initialData) {
      setLoading(false);
      if (Array.isArray(initialData.subServices) && initialData.subServices.length > 0) {
        setEventServices(initialData.subServices);
      }
      return;
    }

    const fetchService = async () => {
      try {
        setLoading(true);
        const response = await apiGetServicePageBySlugUrl(slugUrl);

        if (response?.data?.success) {
          const fetchedData = response.data.data;
          setServiceData(fetchedData);

          // Populate subServices from fetched data if prop subServices is empty
          if (Array.isArray(fetchedData?.subServices) && fetchedData.subServices.length > 0) {
            setEventServices(fetchedData.subServices);
          }
        } else {
          setError(response?.data?.message || 'Service not found');
        }
      } catch (err) {
        console.error('Failed to load service page:', err);
        setError('Failed to load service page');
      } finally {
        setLoading(false);
      }
    };

    if (slugUrl) {
      fetchService();
    }
  }, [slugUrl, initialData]);

  useEffect(() => {
    if (Array.isArray(subServices) && subServices.length > 0) {
      setEventServices(subServices);
    }
  }, [subServices]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-500">Loading...</h2>
      </div>
    );
  }

  if (error || !serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Service Not Found</h2>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-3 rounded-lg bg-pink-500 text-white"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const {
    basicInfo = {},
    content = {},
    seo = {},
    reviews = [],
    topSearches = [],
    faqs = [],
    ratingSchema = {},
  } = serviceData;

  const packages =
    serviceData?.packages ||
    serviceData?.pricing?.packages ||
    [];

  const canonicalUrl = `https://phozt.com/${basicInfo?.slugUrl || slugUrl}`;

  const metaDescription =
    seo?.metaDescription ||
    `Find the best ${basicInfo?.pageTitle || 'Service'}`;

  // Safe schema execution to avoid passing non-primitive objects to JSON-LD script
  let faqSchema = null;
  try {
    faqSchema = buildFaqSchema(faqs);
  } catch (err) {
    console.error("Error generating FAQ Schema:", err);
  }

  let aggregateRatingSchema = null;
  try {
    // Standardize rating values for schema payload
    const safeRatingValue = typeof ratingSchema === 'object' ? ratingSchema?.value || 4.9 : ratingSchema;
    const safeReviewCount = typeof ratingSchema === 'object' ? ratingSchema?.reviews || reviews.length : reviews.length;

    aggregateRatingSchema = buildRatingSchema({
      ratingSchema: {
        value: safeRatingValue,
        reviews: safeReviewCount,
      },
      reviews,
      pageTitle: basicInfo?.pageTitle || 'Phozt Services',
      description: metaDescription,
      url: canonicalUrl,
      businessName: 'Phozt',
      areaServed: 'Bangalore',
    });
  } catch (err) {
    console.error("Error generating Rating Schema:", err);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      {aggregateRatingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(aggregateRatingSchema),
          }}
        />
      )}

      <Hero homeData={serviceData} />

{packages.length > 0 && (
  <LazySection height="450px">
    <ServicePackages packages={packages} />
  </LazySection>
)}

      {eventServices.length > 0 && (
        <EventSubServices
          title={`${basicInfo?.pageTitle || 'Event'} Services`}
          description="Explore our professional services designed for your event needs."
          services={eventServices}
        />
      )}

     <LazySection height="450px">
  <OtherServices />
</LazySection>

      <LazySection height="550px">
        <ReviewsSlider reviews={reviews} />
      </LazySection>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <LazySection height="500px">
          <TopArticles
            serviceName={basicInfo?.pageTitle || 'Service'}
            topSearches={topSearches}
          />
        </LazySection>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <LazySection height="500px">
          <FaqSection
            faqs={faqs}
            title={`${basicInfo?.pageTitle || 'Service'} FAQs`}
          />
        </LazySection>
      </div>

      <div className="max-w-7xl mx-auto pb-20 px-4">
        <LazySection height="700px">
          <AboutUs content={content} />
        </LazySection>
      </div>

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gray-300 shadow-lg flex items-center justify-center text-white hover:bg-gray-400 transition-all duration-300 z-50"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

export default ServiceDynamic;