// [CLIENT] /Users/personal/Desktop/phozt-next/phozt-next/src/views/Home.js
'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ChevronUp } from 'lucide-react';

import { useCity } from '../context/CityContext';
import { apiGetHomePageByLocation, apiGetCourses, apiGetMentors } from '../helper/api';
import { buildFaqSchema, buildRatingSchema } from '../utils/seoSchema';

import Hero from '../components/Hero';

// ==========================
// CODE-SPLIT BELOW-THE-FOLD SECTIONS
// Cuts initial JS bundle -> improves FCP/TBT.
// Each gets a fixed-height skeleton to avoid CLS as it loads in.
// ==========================
const PlanHub = dynamic(() => import('@/components/PlanHub'), {
  loading: () => <div className="h-64 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const FeaturedCoursesSection = dynamic(() => import('@/components/FeaturedCoursesSection'), {
  loading: () => <div className="h-96 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const ReviewsSlider = dynamic(() => import('../components/ReviewsSlider'), {
  ssr: false,
  loading: () => <div className="h-72 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const TopArticles = dynamic(() => import('../components/TopArticles'), {
  loading: () => <div className="h-80 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const FindUsInCity = dynamic(() => import('../components/FindUsInCity'), {
  loading: () => <div className="h-64 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const FaqSection = dynamic(() => import('../components/FaqSection'), {
  loading: () => <div className="h-96 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

const AboutUs = dynamic(() => import('../components/AboutUs'), {
  loading: () => <div className="h-64 w-full animate-pulse bg-gray-100 rounded-xl" />,
});

// ==========================
// SCROLL-TO-TOP BUTTON
// Isolated + memoized so it never re-renders the rest of the page.
// ==========================
const ScrollToTopButton = React.memo(function ScrollToTopButton({ visible, onClick }) {
  if (!visible) return null;
  return (
    <button
      onClick={onClick}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-black/40 text-white flex items-center justify-center z-50"
    >
      <ChevronUp />
    </button>
  );
});

function Home({ initialData = null, initialCity = null }) {
  const { selectedCity, mounted } = useCity();
  const city = mounted ? (selectedCity || initialCity) : initialCity;

  const [homeData, setHomeData] = useState(initialData);
  const [courses, setCourses] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [showScrollButton, setShowScrollButton] = useState(false);

  // ==========================
  // FETCH CITY CHANGE DATA
  // No blocking "Loading..." screen anymore — homeData just stays as-is
  // until the new city's data resolves, so there's no LCP/CLS hit.
  // ==========================
  useEffect(() => {
    if (!city?._id) return;
    if (initialData && city._id === initialCity?._id) return;

    let cancelled = false;

    const loadHome = async () => {
      try {
        const response = await apiGetHomePageByLocation(city._id);
        const fetchedData = response.data?.data;

        if (
          !cancelled &&
          response.data?.success &&
          fetchedData &&
          fetchedData.hasHomepage !== false &&
          fetchedData.basicInfo
        ) {
          setHomeData(fetchedData);
        }
      } catch (error) {
        // Swallow silently in production; keep last known good homeData.
      }
    };

    loadHome();
    return () => {
      cancelled = true;
    };
  }, [city?._id, initialCity?._id, initialData]);

  // ==========================
  // FETCH COURSES & MENTORS (ADMIN-DRIVEN, NOT CITY-DEPENDENT)
  // ==========================
  useEffect(() => {
    let cancelled = false;

    const loadCoursesAndMentors = async () => {
      try {
        const [coursesRes, mentorsRes] = await Promise.all([
          apiGetCourses(),
          apiGetMentors(),
        ]);

        if (!cancelled && coursesRes?.data?.success) {
          setCourses(coursesRes.data.data || []);
        }
        if (!cancelled && mentorsRes?.data?.success) {
          setMentors(mentorsRes.data.data || []);
        }
      } catch (error) {
        // Swallow silently in production.
      }
    };

    loadCoursesAndMentors();
    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================
  // SCROLL BUTTON — rAF-throttled + passive listener
  // Avoids firing a state update on every scroll event.
  // ==========================
  const tickingRef = useRef(false);

  useEffect(() => {
    const scrollHandler = () => {
      if (tickingRef.current) return;
      tickingRef.current = true;
      window.requestAnimationFrame(() => {
        setShowScrollButton(window.scrollY > 600);
        tickingRef.current = false;
      });
    };

    window.addEventListener('scroll', scrollHandler, { passive: true });
    return () => window.removeEventListener('scroll', scrollHandler);
  }, []);

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // ==========================
  // DERIVED / MEMOIZED DATA
  // ==========================
  const metaDescription =
    homeData?.seo?.metaDescription || 'Find photographers and event professionals';

  const globalFaqs = useMemo(
    () => (initialData?.faqs?.length ? initialData.faqs : homeData?.faqs || []),
    [initialData?.faqs, homeData?.faqs]
  );

  const reviews = useMemo(
    () => (initialData?.reviews?.length ? initialData.reviews : homeData?.reviews || []),
    [initialData?.reviews, homeData?.reviews]
  );

  const aboutContent = homeData?.content || initialData?.content;

  const faqSchema = useMemo(() => buildFaqSchema(globalFaqs), [globalFaqs]);

  const ratingSchema = useMemo(
    () =>
      buildRatingSchema({
        ratingSchema: homeData?.ratingSchema || {},
        reviews: homeData?.reviews || [],
        pageTitle: homeData?.basicInfo?.pageTitle || 'Phozt',
        description: metaDescription,
        url: 'https://phozt.com',
        defaultType: 'LocalBusiness',
      }),
    [homeData?.ratingSchema, homeData?.reviews, homeData?.basicInfo?.pageTitle, metaDescription]
  );

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {ratingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingSchema) }}
        />
      )}

      {/* ======================
       HERO FROM ADMIN — LCP element, keep this eager (no dynamic import)
      ====================== */}
      <Hero homeData={homeData} city={city} />

      {/* ======================
       SERVICE BLOCKS FROM ADMIN
      ====================== */}
      {homeData?.blocks?.length > 0 && (
        <section className="py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {homeData.blocks.map((block, index) => (
              <div key={block._id || block.serviceName || index} className="rounded-xl overflow-hidden">
                <Image
                  src={block.imageUrl}
                  alt={block.serviceName}
                  width={500}
                  height={350}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                  quality={70}
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <h3 className="text-center font-semibold mt-3">{block.serviceName}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PLAN HUB */}
      <PlanHub />

      <FeaturedCoursesSection courses={courses} mentors={mentors} />

      {/* REVIEWS */}
      <ReviewsSlider reviews={reviews} />

      {/* ARTICLES */}
      <TopArticles />

      <FindUsInCity />

      {/* FAQ */}
      <FaqSection faqs={globalFaqs} title="Frequently Asked Questions" />

      <AboutUs content={aboutContent} />

      <ScrollToTopButton visible={showScrollButton} onClick={handleScrollToTop} />
    </>
  );
}

export default React.memo(Home);