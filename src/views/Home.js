'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ChevronUp } from 'lucide-react';

import { useCity } from '../context/CityContext';
import { apiGetHomePageByLocation, apiGetCourses, apiGetMentors } from '../helper/api';
import { buildFaqSchema, buildRatingSchema } from '../utils/seoSchema';
import Hero from '../components/Hero';

// Critical static components
const PlanHub = dynamic(() => import('@/components/PlanHub'), { loading: () => null });
const FeaturedCoursesSection = dynamic(() => import('@/components/FeaturedCoursesSection'), { loading: () => null });

// Dynamic Imports for below-the-fold components
const ReviewsSlider = dynamic(() => import('../components/ReviewsSlider'), { loading: () => null });
const TopArticles = dynamic(() => import('../components/TopArticles'), { loading: () => null });
const FindUsInCity = dynamic(() => import('../components/FindUsInCity'), { loading: () => null });
const FaqSection = dynamic(() => import('../components/FaqSection'), { loading: () => null });
const AboutUs = dynamic(() => import('../components/AboutUs'), { loading: () => null });

// Reusable IntersectionObserver container to prevent rendering hidden nodes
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

export default function Home({ initialData = null, initialCity = null }) {
  const { selectedCity, mounted } = useCity();

  const city = mounted ? selectedCity || initialCity : initialCity;

  const [homeData, setHomeData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const [courses, setCourses] = useState([]);
  const [mentors, setMentors] = useState([]);

  // ==========================
  // FETCH CITY CHANGE DATA
  // ==========================
  useEffect(() => {
    if (!city?._id) return;
    if (initialData && city._id === initialCity?._id) return;

    let isMounted = true;

    const loadHome = async () => {
      try {
        setLoading(true);
        const response = await apiGetHomePageByLocation(city._id);
        const fetchedData = response?.data?.data;

        if (
          isMounted &&
          response?.data?.success &&
          fetchedData &&
          fetchedData.hasHomepage !== false &&
          fetchedData.basicInfo
        ) {
          setHomeData(fetchedData);
        }
      } catch (error) {
        console.error('Homepage fetch error:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadHome();

    return () => {
      isMounted = false;
    };
  }, [city?._id, initialData, initialCity?._id]);

  // ==========================
  // FETCH COURSES & MENTORS
  // ==========================
  useEffect(() => {
    let isMounted = true;

    const loadCoursesAndMentors = async () => {
      try {
        const [coursesRes, mentorsRes] = await Promise.all([
          apiGetCourses(),
          apiGetMentors(),
        ]);

        if (isMounted) {
          if (coursesRes?.data?.success) {
            setCourses(coursesRes.data.data || []);
          }
          if (mentorsRes?.data?.success) {
            setMentors(mentorsRes.data.data || []);
          }
        }
      } catch (error) {
        console.error('Courses/Mentors fetch error:', error);
      }
    };

    loadCoursesAndMentors();

    return () => {
      isMounted = false;
    };
  }, []);

  // ==========================
  // PASSIVE SCROLL LISTENER
  // ==========================
  useEffect(() => {
    const scrollHandler = () => {
      setShowScrollButton(window.scrollY > 600);
    };

    window.addEventListener('scroll', scrollHandler, { passive: true });
    return () => window.removeEventListener('scroll', scrollHandler);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Safe schema memoization
  const metaDescription = useMemo(
    () => homeData?.seo?.metaDescription || 'Find photographers and event professionals',
    [homeData?.seo?.metaDescription]
  );

  const globalFaqs = useMemo(
    () => (initialData?.faqs?.length ? initialData.faqs : homeData?.faqs || []),
    [initialData?.faqs, homeData?.faqs]
  );

  const faqSchema = useMemo(() => {
    if (!globalFaqs.length) return null;
    try {
      return buildFaqSchema(globalFaqs);
    } catch (err) {
      console.error('Error generating FAQ schema:', err);
      return null;
    }
  }, [globalFaqs]);

  const ratingSchema = useMemo(() => {
    try {
      return buildRatingSchema({
        ratingSchema: homeData?.ratingSchema || {},
        reviews: homeData?.reviews || [],
        pageTitle: homeData?.basicInfo?.pageTitle || 'Phozt',
        description: metaDescription,
        url: 'https://phozt.com',
        defaultType: 'LocalBusiness',
      });
    } catch (err) {
      console.error('Error generating Rating schema:', err);
      return null;
    }
  }, [homeData, metaDescription]);

  const reviews = useMemo(
    () => (initialData?.reviews?.length ? initialData.reviews : homeData?.reviews || []),
    [initialData?.reviews, homeData?.reviews]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-500 font-semibold">
        Loading...
      </div>
    );
  }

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

      {/* HERO SECTION */}
      <Hero homeData={homeData} city={city} />

      {/* ADMIN SERVICE BLOCKS */}
      {homeData?.blocks?.length > 0 && (
        <section className="py-10 px-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {homeData.blocks.map((block, index) => (
              <div key={index} className="rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                <Image
                  src={block.imageUrl}
                  alt={block.serviceName || 'Service Block'}
                  width={500}
                  height={350}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <h3 className="text-center font-semibold py-3 text-gray-900">
                  {block.serviceName}
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PLAN HUB */}
      <PlanHub />

      {/* FEATURED COURSES */}
      <FeaturedCoursesSection courses={courses} mentors={mentors} />

      {/* REVIEWS */}
      <LazySection height="550px">
        <ReviewsSlider reviews={reviews} />
      </LazySection>

      {/* TOP ARTICLES */}
      <LazySection height="500px">
        <TopArticles />
      </LazySection>

      {/* FIND US IN CITY */}
      <LazySection height="400px">
        <FindUsInCity />
      </LazySection>

      {/* FAQS */}
      <LazySection height="500px">
        <FaqSection faqs={globalFaqs} title="Frequently Asked Questions" />
      </LazySection>

      {/* ABOUT US */}
      <LazySection height="600px">
        <AboutUs content={homeData?.content || initialData?.content} />
      </LazySection>

      {/* SCROLL TO TOP BUTTON */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-black/60 hover:bg-black/80 transition-colors text-white flex items-center justify-center z-50 shadow-lg"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}