import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { useCity } from '../context/CityContext';
import { ChevronUp } from 'lucide-react';

// Regular imports for above-the-fold components
import HeaderOne from '../components/headerOne';
import HeaderTwo from '../components/headerTwo';

// Lazy load below-the-fold components
import PrimaryFooter from '../components/primaryFooter';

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

function AboutUsPage() {
  const { selectedCity } = useCity();
  const [loading, setLoading] = useState(true);
  const [showPreloader, setShowPreloader] = useState(true);
  const [initialLoadComplete, setInitialLoadComplete] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const footerRef = useRef(null);

  // Scroll-to-top button logic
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

    // Simulate loading completion
    const timer = setTimeout(() => {
      setLoading(false);
      safeStorage.setItem('hasSeenPreloader', 'true');
      setHasLoadedOnce(true);
      setShowPreloader(false);
      setTimeout(() => {
        setInitialLoadComplete(true);
      }, 50);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  // Set document title and meta tags
  useEffect(() => {
    document.title = 'About Us - Phozt | India\'s Favourite Photography Platform';
    
    let metaDesc = document.querySelector('meta[name="description"]');
    const metaDescription = 'Learn about Phozt - India\'s favourite photography planning website & app. Find the best photographers, videographers, and creative professionals with verified reviews and portfolios.';
    
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      metaDesc.content = metaDescription;
      document.head.appendChild(metaDesc);
    }
  }, []);

  if (showPreloader) {
    return <Preloader />;
  }

  return (
    <>
      <Helmet>
        <title>About Us - Phozt | India's Favourite Photography Platform</title>
        <meta name="description" content="Learn about Phozt - India's favourite photography planning website & app. Find the best photographers, videographers, and creative professionals with verified reviews and portfolios." />
        <meta property="og:title" content="About Us - Phozt" />
        <meta property="og:description" content="India's favourite photography planning platform with over 1.5 million monthly users." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us - Phozt" />
        <meta name="twitter:description" content="India's favourite photography planning platform with over 1.5 million monthly users." />
      </Helmet>

      {/* Header - Always visible */}
      {/* <HeaderOne /> */}
      <HeaderTwo />

      {/* Main About Us Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              About Us
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-pink-600 mb-6">
              India's Favourite Photography & Videography Platform
            </h2>
            <p className="max-w-4xl mx-auto text-lg leading-relaxed text-gray-600">
              India's favourite photography planning website & app with over 1.5 million monthly 
              dedicated users. Phozt is a modern, swanky alternative to the outdated process of 
              finding the perfect visual storyteller. A one-stop-shop for all things photography 
              and video, you can find inspiration, ideas, and professionals within your budget. 
              Phozt has been trusted by over 2 million customers all over the world to capture 
              their most important moments. So sit back, log on to Phozt, and book the photographer 
              of your dreams!
            </p>
          </div>

          {/* Features Section - Make Planning Decisions */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-800 text-center mb-8">
              Make Planning Decisions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Verified Vendors */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-pink-600 mb-3">
                  Verified Vendors
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  From wedding photographers to corporate videographers and creative product shooters, 
                  Phozt has 80,000+ active professionals for you to choose from. Browse portfolios, 
                  compare packages, read genuine client reviews & much more to do your research and 
                  book just about any photography professional you might require.
                </p>
              </div>

              {/* Hire a Pro (Genie) */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-pink-600 mb-3">
                  Hire a Pro
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Phozt Genie services can help you find the right photographer to fit your budget 
                  & style! Our Genie expert saves you the time & hassle of browsing through hundreds 
                  of profiles by suggesting only the most relevant professionals for your specific 
                  requirements.
                </p>
              </div>

              {/* Phozt Studio */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-pink-600 mb-3">
                  Phozt Studio
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  The Phozt Studio is your one-stop creative shop. Choose from 2000+ photographer 
                  portfolios and chat with the artist directly to find the perfect match for your 
                  vision. Kick-start your creative journey here from the comfort of your home!
                </p>
              </div>

              {/* Phozt Privileges */}
              <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <h4 className="text-xl font-bold text-pink-600 mb-3">
                  Phozt Privileges
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  An exclusive loyalty program by Phozt for our frequent users, this allows access 
                  to special offers and benefits from 100+ premium photographers across various 
                  categories like weddings, e-commerce, fashion, beauty and more!
                </p>
              </div>
            </div>
          </div>

          {/* Inspiration Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold text-gray-800 text-center mb-2">
              Still early stages in your journey?
            </h3>
            <p className="text-center text-gray-600 mb-8">
              Get inspired and discover your own photography style
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Photos */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-pink-600 mb-3">Photos</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  With over 4 million photos, we have just enough to have your mood board in place! 
                  Right from trending bridal portraits to fascinating product details and stunning 
                  pre-wedding shoots, Phozt's Photo Gallery serves you a collection of the most 
                  dreamy photographs that perfectly sum up visual storytelling.
                </p>
                <p className="text-xs text-gray-500 italic mt-2">
                  P.S- Don't blame us if you're spoilt for choices
                </p>
              </div>

              {/* Real Stories */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-pink-600 mb-3">Real Stories</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Every photoshoot has a tale to tell. Whether it's a wedding thriller or a magical 
                  product launch, we have immortalised tons of real stories on our Real Stories 
                  section. With over 1,000 stories to cherish and bonus inspiration for you!
                </p>
              </div>

              {/* Blog */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-pink-600 mb-3">Blog</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  That would be your chock-a-block for all your photography "wows"! 5000+ blogs 
                  dedicated to a mixed-platter of the latest photography trends, lighting techniques, 
                  editing tips & ideas to serve you with just the right amount of inspiration you 
                  need to kickstart your creative journey.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA Section */}
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-8 rounded-lg text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Phozt - Your Personal Photography Partner
            </h3>
            <p className="max-w-3xl mx-auto text-gray-700 mb-4">
              Plan your shoot with Us. Phozt is an Indian Photography Planning Website and app 
              where you can find the best photographers and videographers, with prices and reviews 
              at the click of a button. Whether you are looking to hire wedding photographers in 
              India, or looking for the top creative agencies, or just some ideas and inspiration 
              for your next shoot, Phozt can help you solve your planning woes through its unique 
              features. With a detailed vendor list, inspiration gallery and blog - you won't need 
              to spend hours searching for the perfect visual artist anymore.
            </p>
            <p className="font-medium text-pink-700">
              Contact us to get the best deals
            </p>

          
          </div>
        </div>
      </section>

      {/* Footer with ref attached */}
      {initialLoadComplete && (
        
          <PrimaryFooter ref={footerRef} />
      )}

      {/* Scroll to Top Button */}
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

export default AboutUsPage;