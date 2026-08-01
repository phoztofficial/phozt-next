'use client';
import React, { useState, useEffect, forwardRef } from 'react';
import { Phone } from 'lucide-react';
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa6';
import {
  apiGetPublicPrimaryFooter,
  apiGetPublicNavigation,
} from '../helper/api';
import Link from 'next/link';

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
      LinkedIn: FaLinkedinIn,
      Linkedin: FaLinkedinIn,
    };
    return icons[platform] || null;
  };

  const handleNavigation = (link, e) => {
    e.preventDefault();
    window.open(link, '_blank');
  };

  const knowUsItems = footerData?.knowUs;
  const forProfessionalsItems = footerData?.needToKnow;
  const socialLinks = footerData?.socialLinks;

  return (
    <footer ref={ref} className="w-full bg-black py-12 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
{/* Column 1: Know Us */}
<div>
  <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
    Know Us
  </h3>

  <ul className="space-y-3 mt-4">
    {[
      ...(knowUsItems || []),
      {
        label: "Blog",
        link: "/blog",
      },
    {
  label: "Privacy Policy",
  link: "https://www.privacy.com/",
},
      {
        label: "Disclaimer",
        link: "/disclaimer",
      },
    ].map((item, index) => (
      <li key={item._id || item.label || index}>
        <a
          href={item.link}
          className="text-gray-300 hover:text-white transition-colors"
          onClick={(e) => handleNavigation(item.link, e)}
        >
          {item.label}
        </a>
      </li>
    ))}
  </ul>
</div>

{/* Column 2: Our Services */}
<div>
  <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
    Our Services
  </h3>

 <ul className="space-y-3 mt-4">
  <li>
    <Link
      href="/photography-services"
      className="text-gray-300 hover:text-white transition-colors"
    >
      Photography Services
    </Link>
  </li>

  <li>
    <Link
      href="/decoration-services"
      className="text-gray-300 hover:text-white transition-colors"
    >
      Decoration Services
    </Link>
  </li>

  <li>
    <Link
      href="/makeup-artist-services"
      className="text-gray-300 hover:text-white transition-colors"
    >
      Makeup Artist Services
    </Link>
  </li>

  <li>
    <Link
      href="/event-management-services"
      className="text-gray-300 hover:text-white transition-colors"
    >
      Event Management Services
    </Link>
  </li>
</ul>
</div>

{/* Column 3: For Professionals */}
<div>
  <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
    For Professionals
  </h3>

  <ul className="space-y-3 mt-4">
    {/* Dynamic items from API */}
{forProfessionalsItems
  ?.filter((item) => {
    const label = item.label?.trim().toLowerCase();

    return ![
      "terms & conditions",
      "terms and conditions",
      "privacy policy",
      "sitemap",
      "join as professional",
      "join as proffesional", // handles typo from API
    ].includes(label);
  })
  .map((item, index) => (
    <li key={item._id || index}>
      <a
        href={item.link}
        className="text-gray-300 hover:text-white transition-colors"
        onClick={(e) => handleNavigation(item.link, e)}
      >
        {item.label}
      </a>
    </li>
  ))}

{/* Join As Professional */}
<li>
  <a
    href="/join-as-professional"
    className="text-gray-300 hover:text-white transition-colors"
    onClick={(e) => handleNavigation("/join-as-professional", e)}
  >
    Join As Professional
  </a>
</li>

{/* Sitemap */}
<li>
  <a
    href="/sitemap"
    className="text-gray-300 hover:text-white transition-colors"
    onClick={(e) => handleNavigation("/sitemap", e)}
  >
    Sitemap
  </a>
</li>
  </ul>
</div>
          {/* Column 4: Social Links */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Stay Connected
            </h3>

            <div className="flex items-center gap-2 mb-5 mt-4">
              <Phone size={16} className="text-white flex-shrink-0" />
              <a
                href="tel:+91-9148721299"
                className="text-gray-300 hover:text-white transition-colors"
              >
                +91-9148721299
              </a>
            </div>

            <div className="flex gap-3">
              {socialLinks?.map((social, index) => {
                const IconComponent = getSocialIcon(social.platform);
                return IconComponent ? (
                  <a
                    key={social._id || index}
                    href={social.url}
                    aria-label={social.platform}
                    onClick={(e) => handleNavigation(social.url, e)}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
                  >
                    <IconComponent size={16} />
                  </a>
                ) : null;
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 w-full bg-black mt-12 -mb-12" />
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;