// [FRONTEND] src/views/Service.js
'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';
import dynamic from 'next/dynamic';
import { useParams, useRouter } from 'next/navigation';
import { ChevronUp } from 'lucide-react';
import { useCity } from '@/context/CityContext';
import Hero from '../components/Hero';
import SubServiceHero from '../components/SubServiceHero';
import GallerySection from '../components/GallerySection';

import { apiGetServicePageBySlugUrl } from '../helper/api';
import { buildFaqSchema, buildRatingSchema } from '../utils/seoSchema';

// Dynamic component imports grouped together
const DynamicOtherServices = dynamic(() => import('@/components/OtherServices'), { loading: () => null });
const DynamicServicePackages = dynamic(() => import('../components/ServicePackages'), { loading: () => null });
const DynamicReviewsSlider = dynamic(() => import('../components/ReviewsSlider'), { loading: () => null });
const DynamicTopArticles = dynamic(() => import('../components/TopArticles'), { loading: () => null });
const DynamicFaqSection = dynamic(() => import('../components/FaqSection'), { loading: () => null });
const DynamicAboutUs = dynamic(() => import('../components/AboutUs'), { loading: () => null });
const DynamicPeopleAlsoSearch = dynamic(
  () => import("@/components/PeopleAlsoSearch"),
  { ssr: true }
);

// Reusable standalone Lazy Container to avoid recreation on render
const LazySection = ({ children, height = '450px' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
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
      { rootMargin: '400px' }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.disconnect();
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{
        minHeight: visible ? 'auto' : height,
        contentVisibility: 'auto',
        containIntrinsicSize: height,
      }}
    >
      {visible ? children : null}
    </div>
  );
};

// City-matching helpers
function getItemCityName(item) {
  return (
    item?.city ||
    item?.cityName ||
    item?.location ||
    item?.city?.cityName ||
    item?.city?.name ||
    null
  );
}

function sortByCity(items, selectedCity) {
  if (!Array.isArray(items) || items.length === 0) return items;

  const isGenericSelection =
    !selectedCity ||
    selectedCity.isGeneric ||
    selectedCity.cityName === 'All Cities' ||
    selectedCity.cityName === 'Your City';

  if (isGenericSelection) return items;

  const target = selectedCity.cityName.toLowerCase();
  const matched = [];
  const rest = [];

  items.forEach((item) => {
    const itemCity = getItemCityName(item);
    if (itemCity && itemCity.toString().toLowerCase() === target) {
      matched.push(item);
    } else {
      rest.push(item);
    }
  });

  return [...matched, ...rest];
}

/**
 * Returns a stable identifier for a package/subservice item so
 * the same underlying record can be recognized whether it shows
 * up in `serviceData.packages` or `eventServices` (subServices).
 * Falls back through id fields, then slug fields, then a
 * slugified title, in that order.
 */
function getItemIdentifier(item) {
  if (!item) return null;

  const raw =
    item?._id ||
    item?.id ||
    item?.basicInfo?.slugUrl ||
    item?.slugUrl ||
    item?.slug ||
    item?.title ||
    item?.name ||
    null;

  if (!raw) return null;

  return raw
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Top-level service slugs (the ones in the main nav bar).
 * Any slug NOT in this list is treated as a subservice/package
 * page and shows SubServiceHero instead of Hero.
 *
 * This is slug-based rather than data-based because the
 * servicepages collection currently has no published records,
 * so there's no backend field to read a "page type" from yet.
 * Once real service-page documents exist with a reliable type
 * field (e.g. pageType / parentService), switch this to read
 * that field instead of matching against this hardcoded list.
 */
const TOP_LEVEL_SERVICE_SLUGS = [
  'event-management',
  'photography',
  'make-up',
  'decoration',
  'plan-hub',
];

function isSubServicePage(slugUrl) {
  if (!slugUrl) return false;
  return !TOP_LEVEL_SERVICE_SLUGS.includes(slugUrl.toLowerCase());
}

export default function ServiceDynamic({
  slugUrl: propSlugUrl,
  initialData = null,
  subServices = [],
}) {
  const params = useParams();
  const router = useRouter();
  const { selectedCity } = useCity();

  const slugUrl = propSlugUrl || params?.slugUrl;

  const [serviceData, setServiceData] = useState(initialData);
  const [eventServices, setEventServices] = useState(subServices);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // Passive scroll listener for smooth performance
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync subServices prop updates
  useEffect(() => {
    if (Array.isArray(subServices) && subServices.length > 0) {
      setEventServices(subServices);
    }
  }, [subServices]);

  // Fetch Service Data if initialData is not available
  useEffect(() => {
    if (initialData) {
      setLoading(false);
      if (Array.isArray(initialData.subServices) && initialData.subServices.length > 0) {
        setEventServices(initialData.subServices);
      }
      return;
    }

    let isMounted = true;

    const fetchService = async () => {
      try {
        setLoading(true);
        const response = await apiGetServicePageBySlugUrl(slugUrl);

        if (isMounted) {
          if (response?.data?.success) {
            const fetchedData = response.data.data;
            setServiceData(fetchedData);

            if (Array.isArray(fetchedData?.subServices) && fetchedData.subServices.length > 0) {
              setEventServices(fetchedData.subServices);
            }
          } else {
            setError(response?.data?.message || 'Service not found');
          }
        }
      } catch (err) {
        if (isMounted) {
          console.error('Failed to load service page:', err);
          setError('Failed to load service page');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (slugUrl) {
      fetchService();
    }

    return () => {
      isMounted = false;
    };
  }, [slugUrl, initialData]);

  // Extract variables with defaults
  const {
    basicInfo = {},
    content = {},
    seo = {},
    reviews = [],
    topSearches = [],
    faqs = [],
    ratingSchema = {},
  } = serviceData || {};
  console.log("FULL serviceData:", serviceData);

  const packages = useMemo(
    () => serviceData?.packages || serviceData?.pricing?.packages || [],
    [serviceData]
  );

  /**
   * Dedup fix: when a package is created via the admin's
   * "Add Service" form, it can end up represented both as a
   * package (serviceData.packages, rendered by ServicePackages)
   * AND as a subservice (eventServices, rendered by
   * DynamicEventSubServices). Without this filter, the same
   * event package card shows up twice on the page.
   *
   * We remove any package whose identifier (id/slug/slugified
   * title) matches an existing subservice, so it's only shown
   * once — under Services, not duplicated under Packages.
   */
  const dedupedPackages = useMemo(() => {
    if (!Array.isArray(eventServices) || eventServices.length === 0) {
      return packages;
    }

    const subServiceIds = new Set(
      eventServices.map(getItemIdentifier).filter(Boolean)
    );

    return packages.filter((pkg) => {
      const id = getItemIdentifier(pkg);
      return !id || !subServiceIds.has(id);
    });
  }, [packages, eventServices]);

  const sortedReviews = useMemo(
    () => sortByCity(reviews, selectedCity),
    [reviews, selectedCity]
  );

  const sortedPackages = useMemo(
    () => sortByCity(dedupedPackages, selectedCity),
    [dedupedPackages, selectedCity]
  );

  const canonicalUrl = `https://phozt.com/${basicInfo?.slugUrl || slugUrl || ''}`;
  const metaDescription = seo?.metaDescription || `Find the best ${basicInfo?.pageTitle || 'Service'}`;

  const showSubServiceHero = useMemo(
    () => isSubServicePage(slugUrl),
    [slugUrl]
  );

  // Memoized Schema Generators
  const faqSchema = useMemo(() => {
    if (!faqs || faqs.length === 0) return null;
    try {
      return buildFaqSchema(faqs);
    } catch (err) {
      console.error('Error generating FAQ Schema:', err);
      return null;
    }
  }, [faqs]);

  const aggregateRatingSchema = useMemo(() => {
    if (!serviceData) return null;
    try {
      const safeRatingValue = typeof ratingSchema === 'object' ? ratingSchema?.value || 4.9 : ratingSchema;
      const safeReviewCount = typeof ratingSchema === 'object' ? ratingSchema?.reviews || reviews.length : reviews.length;

      return buildRatingSchema({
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
      console.error('Error generating Rating Schema:', err);
      return null;
    }
  }, [serviceData, ratingSchema, reviews, basicInfo?.pageTitle, metaDescription, canonicalUrl]);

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
            className="px-6 py-3 rounded-lg bg-pink-500 text-white hover:bg-pink-600 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {aggregateRatingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
        />
      )}

      {showSubServiceHero ? (
        <SubServiceHero
          subServiceData={{
            title: basicInfo?.pageTitle,
            description: seo?.metaDescription || content?.description,
            bannerImage: basicInfo?.bannerImage,
          }}
          serviceName={basicInfo?.pageTitle}
        />
      ) : (
        <Hero homeData={serviceData} />
      )}

      {serviceData?.gallery?.images?.length > 0 && (
        <LazySection height="500px">
          <GallerySection
            sectionTitle={serviceData?.gallery?.sectionTitle}
            images={serviceData?.gallery?.images}
          />
        </LazySection>
      )}

      {sortedPackages.length > 0 && (
        <LazySection height="450px">
          <DynamicServicePackages
            packages={sortedPackages}
            sectionTitle={
              serviceData?.packagesSection?.title ||
              serviceData?.packageSection?.title ||
              serviceData?.pricingPackages?.sectionTitle ||
              "Find the Perfect Event Planning Solution"
            }
            sectionDescription={
              serviceData?.packagesSection?.description ||
              serviceData?.packageSection?.description ||
              serviceData?.pricingPackages?.description ||
              "Whether you're planning a wedding, birthday celebration, corporate conference, or intimate family gathering, discover tailored event planning solutions with verified professionals."
            }
          />
        </LazySection>
      )}

      {/*
        EventSubServices intentionally removed from this page.
        It rendered cards for whatever was submitted via the admin's
        "subservice" form (with generic fallback stats when fields
        were left blank), which duplicated what the "Add Service"
        packages already show above via DynamicServicePackages.
        Only the blue package cards should appear on the service page.
      */}

      <LazySection height="450px">
        <DynamicOtherServices />
      </LazySection>

      <LazySection height="300px">
        <DynamicPeopleAlsoSearch internalLinks={serviceData?.internalLinks} />
      </LazySection>

      <LazySection height="550px">
        <DynamicReviewsSlider
          reviews={sortedReviews}
          sectionTitle={
            serviceData?.reviewsSection?.title ||
            serviceData?.reviewSection?.title ||
            serviceData?.reviewsSectionTitle ||
            "Our Customers Love Us"
          }
          sectionDescription={
            serviceData?.reviewsSection?.description ||
            serviceData?.reviewSection?.description ||
            serviceData?.reviewsSectionDescription ||
            ""
          }
        />
      </LazySection>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <LazySection height="500px">
          <DynamicTopArticles
            serviceName={basicInfo?.pageTitle}
            topSearches={topSearches}
          />
        </LazySection>
      </div>

      <div className="max-w-7xl mx-auto py-8 px-4">
        <LazySection height="500px">
          <DynamicFaqSection
            faqs={faqs}
            title={`${basicInfo?.pageTitle || 'Service'} FAQs`}
          />
        </LazySection>
      </div>

      <div className="max-w-7xl mx-auto pb-20 px-4">
        <LazySection height="700px">
          <DynamicAboutUs content={content} />
        </LazySection>
      </div>

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gray-800 shadow-lg flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-300 z-50"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}