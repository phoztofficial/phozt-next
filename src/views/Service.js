'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import { ChevronUp } from 'lucide-react';

import Hero from '../components/Hero';
import { apiGetServicePageBySlugUrl } from '../helper/api';

import {
  buildFaqSchema,
  buildRatingSchema,
} from '../utils/seoSchema';

/* ---------------- Dynamic Components ---------------- */

const ReviewsSlider = dynamic(
  () => import('../components/ReviewsSlider'),
  { loading: () => null }
);

const TopArticles = dynamic(
  () => import('../components/TopArticles'),
  { loading: () => null }
);

const FaqSection = dynamic(
  () => import('../components/FaqSection'),
  { loading: () => null }
);

const AboutUs = dynamic(
  () => import('../components/AboutUs'),
  { loading: () => null }
);

/* ---------------- Lazy Wrapper ---------------- */

const LazySection = ({ children, height = '450px' }) => {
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
      {
        rootMargin: '500px',
      }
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
      {visible ? children : null}
    </div>
  );
};

/* ---------------- Main Component ---------------- */

function ServiceDynamic({
  slugUrl: propSlugUrl,
  initialData = null,
}) {
  const params = useParams();
  const router = useRouter();

  const slugUrl = propSlugUrl || params?.slugUrl;

  const [serviceData, setServiceData] =
    useState(initialData);

  const [loading, setLoading] =
    useState(!initialData);

  const [error, setError] =
    useState(null);

  const [showScrollButton, setShowScrollButton] =
    useState(false);

  /* Scroll Button */

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener(
      'scroll',
      handleScroll
    );

    return () =>
      window.removeEventListener(
        'scroll',
        handleScroll
      );
  }, []);

  const scrollToTop = () =>
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

  /* Fetch Service */

  useEffect(() => {
    if (initialData) return;

    const fetchService = async () => {
      try {
        setLoading(true);

        const response =
          await apiGetServicePageBySlugUrl(slugUrl);

        if (response.data.success) {
          setServiceData(response.data.data);
        } else {
          setError(
            response.data.message ||
              'Service not found'
          );
        }
      } catch (err) {
        console.error(err);
        setError(
          'Failed to load service page.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (slugUrl) {
      fetchService();
    }
  }, [slugUrl, initialData]);

  /* Loading */

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-500">
          Loading...
        </h2>
      </div>
    );
  }

  /* Error */

  if (error || !serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">

        <div className="text-center">

          <h2 className="text-3xl font-bold mb-4">
            Service Not Found
          </h2>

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

  /* Data */

  const {
    basicInfo,
    content,
    seo,
    reviews,
    topSearches,
    faqs,
    ratingSchema,
  } = serviceData;

  const canonicalUrl = `https://phozt.com/${
    basicInfo?.slugUrl || slugUrl
  }`;

  const metaDescription =
    seo?.metaDescription ||
    `Find the best ${
      basicInfo?.pageTitle || 'Service'
    }`;

  const faqSchema =
    buildFaqSchema(faqs);

  const aggregateRatingSchema =
    buildRatingSchema({
      ratingSchema,
      reviews,
      pageTitle:
        basicInfo?.pageTitle ||
        'Phozt Services',
      description: metaDescription,
      url: canonicalUrl,
      businessName: 'Phozt',
      areaServed: 'Bangalore',
    });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* SEO */}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              faqSchema
            ),
          }}
        />
      )}

      {aggregateRatingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              aggregateRatingSchema
            ),
          }}
        />
      )}

      {/* Hero */}

      <Hero homeData={serviceData} />
            {/* Reviews */}

      <LazySection height="550px">
        <ReviewsSlider reviews={reviews} />
      </LazySection>

      {/* Top Articles */}

      <div className="max-w-7xl mx-auto py-8 px-4">

        <LazySection height="500px">
          <TopArticles
            serviceName={basicInfo?.pageTitle || "Service"}
            topSearches={topSearches}
          />
        </LazySection>

      </div>

      {/* FAQ */}

      <div className="max-w-7xl mx-auto py-8 px-4">

        <LazySection height="500px">
          <FaqSection
            faqs={faqs}
            title={`${basicInfo?.pageTitle || "Service"} FAQs`}
          />
        </LazySection>

      </div>

      {/* About */}

      <div className="max-w-7xl mx-auto pb-20 px-4">

        <LazySection height="700px">
          <AboutUs
            content={content}
          />
        </LazySection>

      </div>

      {/* Scroll To Top */}

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="
            fixed
            bottom-6
            right-6
            h-12
            w-12
            rounded-full
            bg-gray-300
            shadow-lg
            flex
            items-center
            justify-center
            text-white
            hover:bg-gray-400
            transition-all
            duration-300
            z-50
          "
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}

    </div>
  ); 
}

export default ServiceDynamic;