'use client';
import { resolveImageUrl } from "../helper/imageUrl";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { apiGetVendorDetails } from "../helper/api";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Building2,
  Phone,
  BadgeCheck,
  Camera,
  Heart,
  Pencil,
  Share2,
} from 'lucide-react';

export default function VendorDetailPage({ vendorSlug: propVendorSlug, initialData = null }) {
  const params = useParams();
  const vendorSlug = propVendorSlug || params?.vendorSlug;
  const router = useRouter();
  const [vendorData, setVendorData] = useState(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [viewTracked, setViewTracked] = useState(false); // To prevent double tracking


  useEffect(() => {
    if (initialData) return;
    if (vendorSlug) {
      fetchVendorData(vendorSlug);
    } else {
      setError('No vendor slug provided');
      setLoading(false);
    }
  }, [vendorSlug, initialData]);

  // Track vendor view when vendorData is loaded
  useEffect(() => {
    // IMPORTANT: Use registeredVendor FIRST if it exists
    const possibleVendorId = vendorData?.vendor?.registeredVendor ||  // ← PRIORITIZE THIS
      vendorData?.vendor?._id ||
      vendorData?.vendor?.id ||
      vendorData?._id ||
      vendorData?.id;

    // Check if we have vendor data and haven't tracked the view yet
    if (possibleVendorId && !viewTracked) {
      // Call the track view API
      apiTrackVendorView(possibleVendorId)
        .then(response => {
          setViewTracked(true); // Mark as tracked
        })
        .catch(error => {
          console.error('Error tracking view:', error);
        });
    }
  }, [vendorData, viewTracked]);

  // Reset image index when vendor data changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [vendorData]);

  const fetchVendorData = async (slug) => {
    try {
      setLoading(true);
      setError(null);

const response = await apiGetVendorDetails(slug);
      if (response.data.success) {
        setVendorData(response.data.data);
      } else {
        setError(response.data.message || 'Vendor not found');
      }
    } catch (error) {
      console.error('Error fetching vendor:', error);
      setError(
        error.response?.data?.message ||
        'Failed to load vendor details. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Image navigation handlers
  const handlePrevImage = () => {
    if (!vendorData?.vendor?.portfolioImages) return;
    setCurrentImageIndex((prev) =>
      prev === 0 ? vendorData.vendor.portfolioImages.length - 1 : prev - 1,
    );
  };

  const handleNextImage = () => {
    if (!vendorData?.vendor?.portfolioImages) return;
    setCurrentImageIndex(
      (prev) => (prev + 1) % vendorData.vendor.portfolioImages.length,
    );
  };

  // Generate breadcrumb based on vendor data
  // Generate breadcrumb based on vendor data
  const generateBreadcrumb = () => {
    if (!vendorData?.vendor) return 'Home > Vendors';

    const vendor = vendorData.vendor;
    const section = vendorData.sectionInfo;

    // Get vendor name for breadcrumb
    const vendorName = vendor.studioName || vendor.vendorSlug || "Vendor";

    return `Home > Vendors > ${section?.selectedService || 'Service'} > ${vendorName}`;
  };

  // Loading state
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="animate-pulse">
          {/* Breadcrumb skeleton */}
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left skeleton */}
            <div className="lg:col-span-2 space-y-4">
              <div className="h-[420px] bg-gray-200 rounded-lg"></div>
              <div className="h-32 bg-gray-200 rounded-lg"></div>
              <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            </div>

            {/* Right skeleton */}
            <div className="space-y-4">
              <div className="h-32 bg-gray-200 rounded-lg"></div>
              <div className="h-12 bg-gray-200 rounded-lg"></div>
              <div className="h-64 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
            <svg
              className="w-8 h-8 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Error</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <button
            onClick={() => fetchVendorData(vendorSlug)}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No data state
  if (!vendorData?.vendor) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="text-center py-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Vendor Not Found
          </h2>
          <p className="text-gray-500">
            The vendor you're looking for doesn't exist.
          </p>
        </div>
      </div>
    );
  }

  const { vendor, sectionInfo, relatedVendors, homepageContext } = vendorData;
  const hasMultipleImages =
    vendor.portfolioImages && vendor.portfolioImages.length > 1;
  const currentImage = vendor.portfolioImages?.[currentImageIndex];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">{generateBreadcrumb()}</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Section */}
        <div className="lg:col-span-2">
          {/* Main Image with Slider */}
          <div className="rounded-lg overflow-hidden mb-4 relative group">
            {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
              <>
                <img
                  src={resolveImageUrl(currentImage)}
                  alt={`${vendor.studioName} - Image ${currentImageIndex + 1}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width="1200"
                  height="420"
                  className="w-full h-[420px] object-cover"
                />

                {/* Navigation Arrows - Only show if multiple images */}
                {hasMultipleImages && (
                  <>
                    {/* Left Arrow */}
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-lg border border-white/30 hover:bg-white/20 text-white rounded-full p-2 shadow-lg transition-all duration-300"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>

                    {/* Right Arrow */}
                    <button
                      onClick={handleNextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-lg border border-white/30 hover:bg-white/20 text-white rounded-full p-2 shadow-lg transition-all duration-300"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>

                    {/* Image Dots/Indicators */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                      {vendor.portfolioImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all ${index === currentImageIndex
                            ? 'bg-white w-4'
                            : 'bg-white/50 hover:bg-white/80'
                            }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="w-full h-[420px] bg-gradient-to-r from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-gray-300 mb-2">
                    {vendor.studioName?.charAt(0).toUpperCase()}
                  </div>
                  <p className="text-gray-400">No portfolio images available</p>
                </div>
              </div>
            )}
          </div>

          {/* Thumbnail Strip - Show when multiple images */}
          {vendor.portfolioImages && vendor.portfolioImages.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
              {vendor.portfolioImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${index === currentImageIndex
                    ? 'border-pink-500 opacity-100'
                    : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                >
                  <img
                    src={resolveImageUrl(image)}
                    alt={`Thumbnail ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    width="80"
                    height="80"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Vendor Card */}
          <div className="bg-white border rounded-lg p-5">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-semibold flex items-center gap-2">
                  {vendor.studioName}
                  <span className="text-green-600 text-sm flex items-center gap-1">
                    <BadgeCheck size={16} />
                    Verified
                  </span>
                </h1>

                <p className="text-gray-600 text-sm mt-1 flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{vendor.eventLocation}</span>
                </p>

                <p className="text-gray-600 text-sm mt-1 flex items-center gap-1">
                  <Building2 size={16} />
                  <span>{vendor.area}</span>
                </p>

                <p className="text-green-600 text-sm mt-1 flex items-center gap-1">
                  <Phone className="text-gray-600" size={16} />
                  <span>Contact Available</span>
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-500 text-white font-semibold px-3 py-1 rounded">
                  {vendor.rating || 'N/A'}
                </div>
                {vendor.reviewCount && (
                  <p className="text-sm text-gray-600 mt-1">
                    {vendor.reviewCount} reviews
                  </p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="mt-4">
              <h3 className="font-medium mb-2">About</h3>
              <p className="text-gray-600">{vendor.studioDescription}</p>
            </div>

            {/* Services */}
            {vendor.services && vendor.services.length > 0 && (
              <div className="mt-4">
                <h3 className="font-medium mb-2">Services Offered</h3>
                <div className="flex flex-wrap gap-2">
                  {vendor.services.map((service, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-600">
              {vendor.portfolioImages && (
                <span className="flex items-center gap-2">
                  <Camera size={16} />
                  <span>{vendor.portfolioImages.length} Photos</span>
                </span>
              )}

              <button className="flex items-center gap-2 hover:text-pink-500 transition">
                <Heart size={16} />
                <span>Shortlist</span>
              </button>

              <button className="flex items-center gap-2 hover:text-blue-500 transition">
                <Pencil size={16} />
                <span>Write a Review</span>
              </button>

              <button className="flex items-center gap-2 hover:text-green-500 transition">
                <Share2 size={16} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div>
          {/* Price Box */}
          <div className="border rounded-lg p-5 mb-4">
            <h3 className="font-semibold mb-3">Pricing</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{vendor.pricing}</span>
                <span className="text-gray-500">Package Price</span>
              </div>
              <div className="text-xs text-gray-500">
                Contact for custom pricing and packages
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border rounded-lg p-5">
            <h4 className="font-medium mb-3">
              Say Hi !
            </h4>

            <form className="space-y-3">
              <input
                type="text"
                placeholder="Full name*"
                className="w-full border-b outline-none py-2 focus:border-blue-500"
                required
              />

              <div className="flex gap-2">
                <input
                  type="text"
                  value="+91"
                  className="w-14 border-b outline-none py-2 bg-gray-50"
                  readOnly
                />
                <input
                  type="tel"
                  placeholder="WhatsApp number*"
                  className="flex-1 border-b outline-none py-2 focus:border-blue-500"
                  required
                />
              </div>

              <input
                type="email"
                placeholder="Email address"
                className="w-full border-b outline-none py-2 focus:border-blue-500"
              />

              <input
                type="date"
                className="w-full border-b outline-none py-2 focus:border-blue-500"
              />

              <textarea
                placeholder="Details about my event"
                className="w-full border rounded-lg p-2 text-sm focus:border-blue-500 focus:outline-none"
                rows="3"
              />

              <button
                type="submit"
                className="w-full bg-pink-500 text-white py-3 rounded-lg font-medium hover:bg-pink-600 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Related Vendors */}
          {relatedVendors && relatedVendors.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium mb-3">Similar Vendors</h3>
              <div className="space-y-3">
                {relatedVendors.slice(0, 3).map((relatedVendor, index) => (
                  <div
                    key={index}
                    className="border rounded-lg p-3 hover:border-blue-300 cursor-pointer transition-colors"
                    onClick={() => router.push(`/vendor/${relatedVendor.vendorSlug}`)} // Add this line
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                        {relatedVendor.portfolioImages && relatedVendor.portfolioImages.length > 0 ? (
                          <img
                            src={resolveImageUrl(relatedVendor.portfolioImages[0])}
                            alt={relatedVendor.studioName}
                            loading="lazy"
                            decoding="async"
                            width="48"
                            height="48"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `
                      <div class="w-full h-full flex items-center justify-center font-bold text-gray-600">
                        ${relatedVendor.studioName?.charAt(0).toUpperCase() || '?'}
                      </div>
                    `;
                            }}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold text-gray-600">
                            {relatedVendor.studioName?.charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="font-medium">{relatedVendor.studioName}</h4>
                        <p className="text-sm text-gray-500">{relatedVendor.eventLocation}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


