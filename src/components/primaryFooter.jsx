'use client';
import React, { useState, useEffect, forwardRef } from 'react';
import { Phone } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from 'react-icons/fa6';
import {
  apiGetPublicPrimaryFooter,
  apiGetPublicNavigation,
} from '../helper/api';
import Link  from 'next/link';

const Footer = forwardRef((props, ref) => {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    fetchFooterData();
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoadingServices(true);
        const response = await apiGetPublicNavigation();
        const navData = response.data?.data || response.data || [];

        const activeServices = Array.isArray(navData)
          ? navData.filter((item) => item.active !== false)
          : [];

        setServices(activeServices);
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices([]);
      } finally {
        setLoadingServices(false);
      }
    };

    fetchServices();
  }, []);

  const fetchFooterData = async () => {
    try {
      setLoading(true);
      const response = await apiGetPublicPrimaryFooter();

      if (response.data?.success && response.data?.data) {
        setFooterData(response.data.data);
      } else {
        console.log('No footer data from API, using fallback');
        setFooterData(null);
      }
    } catch (error) {
      console.error('Error fetching footer data:', error);
      setFooterData(null);
    } finally {
      setLoading(false);
    }
  };

  const getSocialIcon = (platform) => {
    const icons = {
      Twitter: FaXTwitter,
      X: FaXTwitter,
      Facebook: FaFacebookF,
      Instagram: FaInstagram,
      Youtube: FaYoutube,
      YouTube: FaYoutube,
    };
    return icons[platform] || null;
  };

  const handleNavigation = (link, e) => {
    e.preventDefault();
    window.open(link, '_blank');
  };

  // if (loading) {
  //   return (
  //     <footer ref={ref} className="w-full bg-[#F83482] py-12 px-4">
  //       <div className="max-w-6xl mx-auto">
  //         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
  //           {[1, 2, 3, 4].map((index) => (
  //             <div key={index}>
  //               <div className="h-6 bg-pink-300 rounded w-24 mb-4 animate-pulse"></div>
  //               <div className="space-y-2">
  //                 {[1, 2, 3].map((itemIndex) => (
  //                   <div
  //                     key={itemIndex}
  //                     className="h-4 bg-pink-300 rounded w-full animate-pulse"
  //                   ></div>
  //                 ))}
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </footer>
  //   );
  // }

  const knowUsItems = footerData?.knowUs;
  // const servicesItems = footerData?.services;

  const needToKnowItems = footerData?.needToKnow;

  const socialLinks = footerData?.socialLinks;

  return (
    <footer ref={ref} className="w-full bg-[#F83482] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Know Us */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Know us</h3>
            <ul className="space-y-2">
              {knowUsItems?.map((item, index) => (
                <li key={item._id || index}>
                  <a
                    href={item.link}
                    className="text-white hover:text-pink-200 transition-colors"
                    onClick={(e) => handleNavigation(item.link, e)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services (Dynamic from Navigation API) */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Services</h3>

            {loadingServices ? (
              <p className="text-white text-sm">Loading...</p>
            ) : services.length === 0 ? (
              <p className="text-white text-sm">No services available</p>
            ) : (
              <ul className="space-y-2">
                {services.map((service, index) => (
                  <li key={service._id || index}>
                    {/* <a
                      href={`/services/${service._id}`}
                      className="text-white hover:text-pink-200 transition-colors"
                    >
                      {service.title ||
                        service.serviceName ||
                        service.name ||
                        'Service'}
                    </a> */}
                    <Link
                      href={`/all-services/${service._id}`}
                      className="text-white hover:text-pink-200 transition-colors"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 3: Need to Know */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">Need to Know</h3>
            <ul className="space-y-2">
              {needToKnowItems?.map((item, index) => (
                <li key={item._id || index}>
                  <a
                    href={item.link}
                    className="text-white hover:text-pink-200 transition-colors"
                    onClick={(e) => handleNavigation(item.link, e)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social Links */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4">
              Stay Connected
            </h3>

            <div className="flex items-center gap-2 mb-4">
              <Phone size={16} className="text-white" />
              <a
                href="tel:+91-80887 90096"
                className="text-white hover:text-pink-200 transition-colors"
              >
                +91-80887 90096
              </a>
            </div>

            <div className="flex gap-4">
              {socialLinks?.map((social, index) => {
                const IconComponent = getSocialIcon(social.platform);
                return IconComponent ? (
                  <a
                    key={social._id || index}
                    href={social.url}
                    className="text-white hover:text-pink-200 transition-colors"
                    aria-label={social.platform}
                    onClick={(e) => handleNavigation(social.url, e)}
                  >
                    <IconComponent size={24} />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
