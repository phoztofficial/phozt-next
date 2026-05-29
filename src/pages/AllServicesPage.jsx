import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'next/navigation';
import { apiGetPublicNavigation } from '../helper/api';
import HeaderTwo from '../components/headerTwo';
import { ChevronUp } from 'lucide-react';
import PrimaryFooter from '../components/primaryFooter';

const AllServicesPage = () => {
  const { serviceId } = useParams();
  const footerRef = useRef(null);

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const response = await apiGetPublicNavigation();
        const navData = response.data?.data || response.data || [];

        const selectedService = navData.find((item) => item._id === serviceId);

        setService(selectedService || null);
      } catch (error) {
        console.error('Error fetching service:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [serviceId]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-white">
  //       <img
  //         src="/phoztlogo-lcp.webp"
  //         srcSet="/phoztlogo-lcp-240.webp 240w, /phoztlogo-lcp.webp 336w"
  //         sizes="(max-width: 768px) 160px, 320px"
  //         alt="Loading"
  //         width="336"
  //         height="224"
  //         loading="eager"
  //         fetchpriority="high"
  //         decoding="async"
  //         className="w-40 sm:w-52 md:w-64 lg:w-80 xl:w-96 animate-pulse"
  //       />
  //     </div>
  //   );
  // }

  if (!service) {
    return <div className="p-10 text-center">Service not found</div>;
  }
  if (loading && hasLoadedOnce) {
    return (
      <div className="min-h-screen bg-white">
        <HeaderTwo />
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-pink-600"></div>
          </div>
        </div>
      </div>
    );
  }

  const heroImage =
    service.subServices?.[0]?.image ||
    'https://images.unsplash.com/photo-1492724441997-5dc865305da7';

  return (
    <>
     
      <HeaderTwo />

      <section className="relative w-full h-[50vh] md:h-[60vh] lg:h-[85vh] xl:h-[95vh]">
        <img
          src={heroImage}
          alt={service.title}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Phozt
            </h1>
            <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold italic  text-white leading-tight">
              {service.title} Services
            </h2>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {service.subServices
            ?.filter((sub) => sub.active !== false)
            .map((subService) => (
              <div
                key={subService._id}
                className="bg-white rounded-2xl shadow-md overflow-hidden  border-2 border-gray-200 hover:border-[#DF0E77] hover:shadow-xl transition-all duration-300 group"
              >
                <div className="overflow-hidden">
                  <img
                    src={subService.image}
                    alt={subService.title}
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="224"
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">
                    {subService.title}
                  </h3>

                  <p className="text-sm text-gray-600 line-clamp-3">
                    {subService.description}
                  </p>

                  {subService.buttonUrl && (
                    <a
                      href={`/${subService.buttonUrl}`}
                      className="inline-block mt-4 text-[#DF0E77] font-semibold hover:underline"
                    >
                      {subService.buttonTitle || 'View Details'}
                    </a>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>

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

     
        <PrimaryFooter ref={footerRef} />
    </>
  );
};

export default AllServicesPage;
