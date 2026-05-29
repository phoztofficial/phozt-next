'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useCity } from '../context/CityContext';
import { apiGetHomePageByLocation } from '../helper/api';
import { ChevronUp } from 'lucide-react';
import { buildFaqSchema, buildRatingSchema } from '../utils/seoSchema';

// Regular imports for above-the-fold components
import HeaderOne from '../components/headerOne';
import HeaderTwo from '../components/headerTwo';
import Hero from '../components/Hero';

// Lazy load below-the-fold components
import BlockSection from '../components/BlockSection';
import OurFinestVendors from '../components/OurFinestVendors';
import SeamlessProcess from '../components/SeamlessProcess';
import ReviewsSlider from '../components/ReviewsSlider';
import RelatedLinks from '../components/RelatedLinks';
import TopArticles from '../components/TopArticles';
import AboutUs from '../components/AboutUs';
import TopSearches from '../components/TopSearches';
import PrimaryFooter from '../components/primaryFooter';
import FaqSection from '../components/FaqSection';

// Loading placeholders
const LoadingPlaceholder = ({ height = 'h-64' }) => (
  <div className={`${height} bg-gray-100 animate-pulse rounded-lg`}></div>
);

// Simple preloader component
const Preloader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div
      className="flex flex-col items-center gap-6"
      style={{
        animation: 'blink 1.8s ease-in-out infinite',
      }}
    >
      <img
        src="/phoztlogo-lcp.webp"
        srcSet="/phoztlogo-lcp-240.webp 240w, /phoztlogo-lcp.webp 336w"
        sizes="(max-width: 768px) 192px, 256px"
        alt="Phozt"
        width="336"
        height="224"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        className="w-48 md:w-64 object-contain"
      />
      <style>{`@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }`}</style>
    </div>
  </div>
);

// Safe storage utility that works in incognito mode
const safeStorage = {
  getItem: (key) => {
    try {
      return sessionStorage.getItem(key);
    } catch (e) {
      try {
        return localStorage.getItem(key);
      } catch (e2) {
        return null;
      }
    }
  },
  setItem: (key, value) => {
    try {
      sessionStorage.setItem(key, value);
    } catch (e) {
      try {
        localStorage.setItem(key, value);
      } catch (e2) {
        console.warn('Storage not available in this browser mode');
      }
    }
  },
};

function Home() {
  const { selectedCity } = useCity();
  const [homeData, setHomeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPreloader, setShowPreloader] = useState(true);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const hasStartedLoadingRef = useRef(false);
  const safetyTimerRef = useRef(null);
  const footerRef = useRef(null); // 👈 ref for footer

  // Scroll-to-top button logic (same as working project)
  useEffect(() => {
    const handleScroll = () => {
      if (!footerRef.current) return;
      const footerTop = footerRef.current.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      setShowScrollButton(footerTop <= windowHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Initialize - check if we should skip preloader
  useEffect(() => {
    const hasSeenPreloader = safeStorage.getItem('hasSeenPreloader');

    if (hasSeenPreloader === 'true') {
      setShowPreloader(false);
      setHasLoadedOnce(true);
    }

    safetyTimerRef.current = setTimeout(() => {
      if (showPreloader) {
        console.log('Safety timer triggered - hiding preloader');
        setShowPreloader(false);
        setHasLoadedOnce(true);
      }
    }, 4000);

    return () => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
    };
  }, []);

  // Main data loading effect
  useEffect(() => {
    if (hasStartedLoadingRef.current || !selectedCity?._id) return;

    hasStartedLoadingRef.current = true;
    const fetchHome = async () => {
      const startTime = Date.now();

      try {
        setLoading(true);
        setLoadError(null);

        const res = await apiGetHomePageByLocation(selectedCity._id);

        if (res.data.success) {
          setHomeData(res.data.data);

          if (res.data.data?.basicInfo?.bannerImage) {
            const img = new Image();
            img.src = res.data.data.basicInfo.bannerImage;
          }
        } else {
          throw new Error('API response not successful');
        }
      } catch (err) {
        console.error('Failed to fetch homepage:', err);
        setLoadError('Failed to load page data. Please refresh.');
      } finally {
        setLoading(false);

        safeStorage.setItem('hasSeenPreloader', 'true');
        setHasLoadedOnce(true);

        const elapsedTime = Date.now() - startTime;
        const minDisplayTime = 800;
        const remainingTime = Math.max(minDisplayTime - elapsedTime, 0);

        setTimeout(() => {
          setShowPreloader(false);
          setTimeout(() => {
            setInitialLoadComplete(true);
          }, 50);
        }, remainingTime);

        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
        }
      }
    };

    fetchHome();

    return () => {
      hasStartedLoadingRef.current = false;
    };
  }, [selectedCity]);

  // Set document title and meta tags
  useEffect(() => {
    if (homeData && !loading && selectedCity) {
      const metaTitle =
        homeData.seo?.metaTitle ||
        `Best Photographers in ${selectedCity.cityName} | Phozt`;

      const metaDescription =
        homeData.seo?.metaDescription ||
        `Hire professional photographers in ${selectedCity.cityName} for weddings, events, pre-wedding shoots and more.`;

      document.title = metaTitle;

      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', metaDescription);
      } else {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        metaDesc.content = metaDescription;
        document.head.appendChild(metaDesc);
      }
    }
  }, [homeData, loading, selectedCity]);

  if (showPreloader) {
    return <Preloader />;
  }

  if (loading && hasLoadedOnce) {
    return (
      <div className="min-h-screen bg-white">
        {/* <HeaderOne /> */}
        <HeaderTwo />
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (loadError && !homeData) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        {/* <HeaderOne /> */}
        <HeaderTwo />
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <div className="text-red-500 text-5xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Unable to Load Page
            </h2>
            <p className="text-gray-600 mb-6">{loadError}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-pink-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-pink-700 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  const metaTitle =
    homeData?.seo?.metaTitle ||
    `Best Photographers in ${selectedCity.cityName} | Phozt`;

  const metaDescription =
    homeData?.seo?.metaDescription ||
    `Hire professional photographers in ${selectedCity.cityName} for weddings, events, pre-wedding shoots and more.`;

  const focusedKeyword = homeData?.seo?.focusedKeyword || '';
  const canonicalUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://phozt.com';
  const faqSchema = buildFaqSchema(homeData?.faqs || []);
  const aggregateRatingSchema = buildRatingSchema({
    ratingSchema: homeData?.ratingSchema || {},
    reviews: homeData?.reviews || [],
    pageTitle: homeData?.basicInfo?.pageTitle || `Best Photographers in ${selectedCity.cityName}`,
    description: metaDescription,
    url: canonicalUrl,
    defaultType: 'LocalBusiness',
  });

  return (
    <>
      <Helmet key={selectedCity._id}>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        {focusedKeyword && <meta name="keywords" content={focusedKeyword} />}
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
        {aggregateRatingSchema && (
          <script type="application/ld+json">
            {JSON.stringify(aggregateRatingSchema)}
          </script>
        )}
      </Helmet>

      {/* ABOVE THE FOLD */}
      {/* <HeaderOne /> */}
      <HeaderTwo />
      <Hero homeData={homeData} />

      {/* BELOW THE FOLD - Lazy load */}
      {initialLoadComplete && (
        <>
          
            <BlockSection blocks={homeData?.blocks || []} />
          

          
            <OurFinestVendors vendors={homeData?.otherVendors || []} />
          

          
            <SeamlessProcess />
          

          
            <TopArticles />
          

          
            <RelatedLinks />
          

          
            <ReviewsSlider reviews={homeData?.reviews || []} />
          

          
            <AboutUs />
          

          
            <FaqSection
              faqs={homeData?.faqs || []}
              title={`${homeData?.basicInfo?.pageTitle || 'Phozt'} FAQs`}
            />
          

          
            <TopSearches searches={homeData?.topSearches || []} />
          

          {/* Footer with ref attached */}
          
            <PrimaryFooter ref={footerRef} />
          
        </>
      )}

      {/* Scroll to Top Button - renders outside footer, controlled by Home */}
      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="
            fixed bottom-6 right-6 w-12 h-12 rounded-full
            backdrop-blur-md bg-white/20
            border border-white/30
            shadow-xl
            flex items-center justify-center
            text-white
            z-50
            hover:bg-white/30
            transition-all duration-300
          "
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </>
  );
}

export default Home;
