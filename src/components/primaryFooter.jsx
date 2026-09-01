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
import { apiGetPublicPrimaryFooter } from '../helper/api';
import Link from 'next/link';
import LeadFormModal from './LeadFormModal';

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

  const socialLinks = footerData?.socialLinks || [];

  return (
    <footer
      ref={ref}
      className="w-full bg-black px-4 py-12 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">

        {/* =========================================================
            MAIN FOOTER CONTENT
        ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* =======================================================
              COLUMN 1: KNOW US
          ======================================================= */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Know Us
            </h3>

            <ul className="space-y-3 mt-4">

              {/* Contact Us */}
              <li>
                <button
                  type="button"
                  onClick={() => setIsLeadModalOpen(true)}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Contact Us
                </button>
              </li>

              {/* Career */}
              <li>
                <span className="text-gray-300">
                  Career
                </span>
              </li>

              {/* About Us */}
              <li>
                <Link
                  href="/about-us"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>

              {/* Privacy Policy */}
              <li>
                <span className="text-gray-300">
                  Privacy Policy
                </span>
              </li>

              {/* Sitemap */}
              <li>
                <span className="text-gray-300">
                  Sitemap
                </span>
              </li>

            </ul>
          </div>

          {/* =======================================================
              COLUMN 2: OUR SERVICES
          ======================================================= */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Our Services
            </h3>

            <ul className="space-y-3 mt-4">

              {/* Photography */}
              <li>
                <Link
                  href="https://phozt.com/photography"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Photography Services
                </Link>
              </li>

              {/* Decoration */}
              <li>
                <Link
                  href="https://phozt.com/decoration"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Decoration Services
                </Link>
              </li>

              {/* Makeup */}
              <li>
                <Link
                  href="https://phozt.com/make-up"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Makeup Artist Services
                </Link>
              </li>

              {/* Event Management */}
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

          {/* =======================================================
              COLUMN 3: FOR PROFESSIONALS
          ======================================================= */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              For Professionals
            </h3>

            <ul className="space-y-3 mt-4">

              <li>
                <span className="text-gray-300">
                  Join As Professional
                </span>
              </li>

            </ul>
          </div>

          {/* =======================================================
              COLUMN 4: STAY CONNECTED
          ======================================================= */}
          <div>
            <h3 className="font-bold text-white text-lg mb-4 pb-2 border-b border-white/20 inline-block">
              Stay Connected
            </h3>

            {/* Phone */}
            <div className="flex items-center gap-2 mb-5 mt-4">
              <Phone
                size={16}
                className="text-white flex-shrink-0"
              />

              <a
                href="tel:+919148721299"
                className="text-gray-300 hover:text-white transition-colors"
              >
                +91-9148721299
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => {
                const IconComponent = getSocialIcon(social.platform);

                if (!IconComponent) {
                  return null;
                }

                return (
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
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================
            COPYRIGHT SECTION
        ========================================================= */}
        <div className="mt-12 border-t border-white/10 pt-4 text-center text-sm text-[#9aa3b2]">
          <span>
            © 2026 Phozt. All Rights Reserved. Phozt Design &amp;
            Developed by{' '}
          </span>

          <a
            href="https://seekneo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline transition-colors hover:text-white"
          >
            Seekneo
          </a>
        </div>

      </div>

      {/* =========================================================
          LEAD FORM MODAL
      ========================================================= */}
      <LeadFormModal
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
      />

    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;