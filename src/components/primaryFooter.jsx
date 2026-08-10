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
} from '../helper/api';
import Link from 'next/link';
import LeadFormModal from "./LeadFormModal";

const Footer = forwardRef((props, ref) => {
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  useEffect(() => {
    fetchFooterData();
  }, []);

  const fetchFooterData = async () => {
    try {
      setLoading(true);

      const response = await apiGetPublicPrimaryFooter();

      if (response.data?.success && response.data?.data) {
        setFooterData(response.data.data);
      } else {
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

  const socialLinks = footerData?.socialLinks;

  return (
    <footer
      ref={ref}
      className="w-full bg-black py-12 px-4 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ================= KNOW US ================= */}

          <div>

            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Know Us
            </h3>

            <ul className="space-y-3 mt-4">

              <li>
              <button
  onClick={() => setIsLeadModalOpen(true)}
  className="text-gray-300 hover:text-white transition-colors"
>
  Contact Us
</button>
              </li>

              <li>
                <Link
                  href="/about-us"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li className="text-gray-300">
                Blog
              </li>

              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>

              <li className="text-gray-300">
                Disclaimer
              </li>

            </ul>

          </div>

{/* ================= OUR SERVICES ================= */}

<div>

  <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
    Our Services
  </h3>

  <ul className="space-y-3 mt-4">

    <li>
      <Link
        href="https://phozt.com/photography"
        className="text-gray-300 hover:text-white transition-colors"
      >
        Photography Services
      </Link>
    </li>

    <li>
      <Link
        href="https://phozt.com/decoration"
        className="text-gray-300 hover:text-white transition-colors"
      >
        Decoration Services
      </Link>
    </li>

    <li>
      <Link
        href="https://phozt.com/make-up"
        className="text-gray-300 hover:text-white transition-colors"
      >
        Makeup Artist Services
      </Link>
    </li>

    <li>
      <Link
        href="https://phozt.com/event-management"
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
              {/* Terms & Conditions (Clickable) */}
              <li>
                <Link
                  href = "/terms-and-conditions"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </li>

              {/* Privacy Policy (Clickable) */}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>

              {/* Sitemap (Plain Text) */}
              <li>
                <span className="text-gray-300">
                  Sitemap
                </span>
              </li>

              {/* Join As Professional (Plain Text) */}
              <li>
                <span className="text-gray-300">
                  Join As Professional
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Stay Connected */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Stay Connected
            </h3>

            <div className="flex items-center gap-2 mb-5 mt-4">
              <Phone size={16} className="text-white flex-shrink-0" />

              <a
                href="tel:+919148721299"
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
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-black hover:bg-gray-200 transition-colors"
                  >
                    <IconComponent size={16} />
                  </a>
                ) : null;
              })}
              <LeadFormModal
  isOpen={isLeadModalOpen}
  onClose={() => setIsLeadModalOpen(false)}
/>
            </div>
          </div>
        </div>
      </div>

      <div className="h-1 w-full bg-black mt-12 -mb-12" />
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;