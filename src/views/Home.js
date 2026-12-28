'use client';

import { resolveImageUrl } from "../helper/imageUrl";
// [CLIENT] /phozt-next/src/views/Home.js

import React, {
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from 'react';

import dynamic from 'next/dynamic';
import Image from 'next/image';

import { useCity } from '../context/CityContext';

import {
  apiGetHomePageByLocation,
  apiGetCourses,
  apiGetMentors,
} from '../helper/api';

import {
  buildFaqSchema,
  buildRatingSchema,
} from '../utils/seoSchema';

import LeadFormModal from '@/components/LeadFormModal';
import Hero from '../components/Hero';

// =====================================================
// CODE-SPLIT BELOW-THE-FOLD SECTIONS
// =====================================================

const PlanHub = dynamic(
  () => import('@/components/PlanHub'),
  {
    loading: () => null,
  }
);

const FeaturedCoursesSection = dynamic(
  () => import('@/components/FeaturedCoursesSection'),
  {
    loading: () => null,
  }
);

const ReviewsSlider = dynamic(
  () => import('../components/ReviewsSlider'),
  {
    ssr: false,
    loading: () => null,
  }
);

const TopArticles = dynamic(
  () => import('../components/TopArticles'),
  {
    loading: () => null,
  }
);

const FindUsInCity = dynamic(
  () => import('../components/FindUsInCity'),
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

// =====================================================
// SCROLL TO TOP BUTTON
// =====================================================

const ScrollToTopButton = React.memo(
  function ScrollToTopButton({ visible, onClick }) {
    if (!visible) return null;

    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Scroll to top"
        className="
          fixed
          bottom-6
          right-6
          z-40
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-full
          bg-black
          text-white
          shadow-lg
          transition
          hover:bg-gray-800
          active:scale-95
        "
      >
        ↑
      </button>
    );
  }
);

// =====================================================
// HOME PAGE
// =====================================================

function Home({
  initialData = null,
  initialCity = null,
}) {
  // ===================================================
  // CITY
  // ===================================================

  const {
    selectedCity,
    mounted,
  } = useCity();

  const city = mounted
    ? selectedCity || initialCity
    : initialCity;

  // ===================================================
  // HOME DATA
  // ===================================================

  const [homeData, setHomeData] = useState(
    initialData
  );

  // ===================================================
  // COURSES / MENTORS
  // ===================================================

  const [courses, setCourses] = useState([]);
  const [mentors, setMentors] = useState([]);

  // ===================================================
  // SCROLL BUTTON
  // ===================================================

  const [showScrollButton, setShowScrollButton] =
    useState(false);

  // ===================================================
  // LEAD FORM
  // ===================================================

  const [isLeadFormOpen, setIsLeadFormOpen] =
    useState(false);

  // ===================================================
  // FETCH HOME DATA WHEN CITY CHANGES
  // ===================================================

  useEffect(() => {
    if (!city?._id) return;

    if (
      initialData &&
      city._id === initialCity?._id
    ) {
      return;
    }

    let cancelled = false;

    const loadHome = async () => {
      try {
        const response =
          await apiGetHomePageByLocation(
            city._id
          );

        const fetchedData =
          response?.data?.data;

        if (
          !cancelled &&
          response?.data?.success &&
          fetchedData &&
          fetchedData.hasHomepage !== false &&
          fetchedData.basicInfo
        ) {
          setHomeData(fetchedData);
        }
      } catch (error) {
        // Keep the existing homeData if request fails.
        console.error(
          'Failed to load homepage data:',
          error
        );
      }
    };

    loadHome();

    return () => {
      cancelled = true;
    };
  }, [
    city?._id,
    initialCity?._id,
    initialData,
  ]);

  // ===================================================
  // FETCH COURSES AND MENTORS
  // These are not city dependent.
  // ===================================================

  useEffect(() => {
    let cancelled = false;

    const loadCoursesAndMentors =
      async () => {
        try {
          const [
            coursesRes,
            mentorsRes,
          ] = await Promise.all([
            apiGetCourses(),
            apiGetMentors(),
          ]);

          if (
            !cancelled &&
            coursesRes?.data?.success
          ) {
            setCourses(
              coursesRes.data.data || []
            );
          }

          if (
            !cancelled &&
            mentorsRes?.data?.success
          ) {
            setMentors(
              mentorsRes.data.data || []
            );
          }
        } catch (error) {
          console.error(
            'Failed to load courses and mentors:',
            error
          );
        }
      };

    loadCoursesAndMentors();

    return () => {
      cancelled = true;
    };
  }, []);

  // ===================================================
  // SCROLL BUTTON
  // ===================================================

  const tickingRef = useRef(false);

  useEffect(() => {
    const scrollHandler = () => {
      if (tickingRef.current) return;

      tickingRef.current = true;

      window.requestAnimationFrame(() => {
        setShowScrollButton(
          window.scrollY > 600
        );

        tickingRef.current = false;
      });
    };

    window.addEventListener(
      'scroll',
      scrollHandler,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        scrollHandler
      );
    };
  }, []);

  // ===================================================
  // SCROLL TO TOP
  // ===================================================

  const handleScrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  // ===================================================
  // OPEN LEAD FORM
  // ===================================================

  const handleOpenLeadForm = useCallback(() => {
    setIsLeadFormOpen(true);
  }, []);

  // ===================================================
  // CLOSE LEAD FORM
  // ===================================================

  const handleCloseLeadForm = useCallback(() => {
    setIsLeadFormOpen(false);
  }, []);

  // ===================================================
  // META DESCRIPTION
  // ===================================================

  const metaDescription =
    homeData?.seo?.metaDescription ||
    'Find photographers and event professionals';

  // ===================================================
  // FAQS
  // ===================================================

  const globalFaqs = useMemo(
    () =>
      initialData?.faqs?.length
        ? initialData.faqs
        : homeData?.faqs || [],
    [
      initialData?.faqs,
      homeData?.faqs,
    ]
  );

  // ===================================================
  // REVIEWS
  // ===================================================

  const reviews = useMemo(
    () =>
      initialData?.reviews?.length
        ? initialData.reviews
        : homeData?.reviews || [],
    [
      initialData?.reviews,
      homeData?.reviews,
    ]
  );

  // ===================================================
  // ABOUT CONTENT
  // ===================================================

  const aboutContent =
    homeData?.content ||
    initialData?.content;

  // ===================================================
  // FAQ SCHEMA
  // ===================================================

  const faqSchema = useMemo(
    () => buildFaqSchema(globalFaqs),
    [globalFaqs]
  );

  // ===================================================
  // RATING SCHEMA
  // ===================================================

  const ratingSchema = useMemo(
    () =>
      buildRatingSchema({
        ratingSchema:
          homeData?.ratingSchema || {},

        reviews:
          homeData?.reviews || [],

        pageTitle:
          homeData?.basicInfo?.pageTitle ||
          'Phozt',

        description:
          metaDescription,

        url:
          'https://www.phozt.com',

        defaultType:
          'LocalBusiness',
      }),
    [
      homeData?.ratingSchema,
      homeData?.reviews,
      homeData?.basicInfo?.pageTitle,
      metaDescription,
    ]
  );

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <>
      {/* =================================================
          FAQ JSON-LD
      ================================================= */}

      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                faqSchema
              ),
          }}
        />
      )}

      {/* =================================================
          RATING JSON-LD
      ================================================= */}

      {ratingSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html:
              JSON.stringify(
                ratingSchema
              ),
          }}
        />
      )}

      {/* =================================================
          HERO
          LCP element — keep eager
      ================================================= */}

      <Hero
        homeData={homeData}
        city={city}
      />
      {!homeData && (
        <p role="status" className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-slate-600">
          Homepage details are temporarily unavailable. Please check back soon.
        </p>
      )}

      {/* =================================================
          SERVICE BLOCKS FROM ADMIN
      ================================================= */}

      {homeData?.blocks?.length > 0 && (
        <section className="py-10">
          <div
            className="
              grid
              grid-cols-2
              gap-5
              md:grid-cols-4
            "
          >
            {homeData.blocks.map(
              (block, index) => (
                <div
                  key={
                    block._id ||
                    block.serviceName ||
                    index
                  }
                  className="
                    overflow-hidden
                    rounded-xl
                  "
                >
                  {block.imageUrl && (
                    <Image
                      src={resolveImageUrl(
                        block.imageUrl
                      )}
                      alt={
                        block.serviceName ||
                        'Service'
                      }
                      width={500}
                      height={350}
                      className="
                        h-48
                        w-full
                        object-cover
                      "
                      loading="lazy"
                      quality={70}
                      sizes="
                        (max-width: 768px) 50vw,
                        25vw
                      "
                    />
                  )}

                  <h3
                    className="
                      mt-3
                      text-center
                      font-semibold
                    "
                  >
                    {block.serviceName}
                  </h3>
                </div>
              )
            )}
          </div>
        </section>
      )}

      {/* =================================================
          PLAN HUB

          IMPORTANT:
          handleOpenLeadForm is passed here so that
          PlanHub can open LeadFormModal.
      ================================================= */}

      <PlanHub
        handleOpenLeadForm={
          handleOpenLeadForm
        }
      />

      {/* =================================================
          LEAD FORM MODAL

          This is controlled from Home.js.
      ================================================= */}

      <LeadFormModal
        isOpen={isLeadFormOpen}
        onClose={
          handleCloseLeadForm
        }
      />

      {/* =================================================
          FEATURED COURSES
      ================================================= */}

      <FeaturedCoursesSection
        courses={courses}
        mentors={mentors}
      />

      {/* =================================================
          REVIEWS
      ================================================= */}

      <ReviewsSlider
        reviews={reviews}
      />

      {/* =================================================
          ARTICLES
      ================================================= */}

      <TopArticles />

      {/* =================================================
          FIND US IN CITY
      ================================================= */}

      <FindUsInCity />

      {/* =================================================
          FAQ
      ================================================= */}

      <FaqSection
        faqs={globalFaqs}
        title="Frequently Asked Questions"
      />

      {/* =================================================
          ABOUT US
      ================================================= */}

      <AboutUs
        content={aboutContent}
      />

      {/* =================================================
          SCROLL TO TOP
      ================================================= */}

      <ScrollToTopButton
        visible={showScrollButton}
        onClick={handleScrollToTop}
      />
    </>
  );
}

export default React.memo(Home);
