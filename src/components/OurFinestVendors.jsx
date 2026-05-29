import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  Star,
  Phone,
  Camera,
  Video,
  Image,
  Users,
  Flower2,
  Brush,
  Utensils,
  ChevronLeft,
  ChevronRight,
  Crown,
  X,
} from 'lucide-react';

import { FaWhatsapp } from 'react-icons/fa';

import { apiGetHomePageByLocation } from '../helper/api';
import { apiCreatePublicLead, apiSendOTP, apiResendOTP, apiVerifyOTP } from '../helper/api';
import { useCity } from '../context/CityContext';

const FinestVendors = () => {
  const router = useRouter();
  const [vendorSections, setVendorSections] = useState([]);
  // const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [currentImageIndexes, setCurrentImageIndexes] = useState({});
  
  // State for pricing dialog
  const [showPricingDialog, setShowPricingDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [pricingForm, setPricingForm] = useState({
    name: '',
    contact: '', // Changed from mobile to contact to match API
    email: '',
    requirementDetails: '', // Changed from requirements to requirementDetails
    address: '',
    eventBudget: '', // Added budget dropdown
  });
  
  // OTP related states
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [submittedData, setSubmittedData] = useState(null);
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [otpPhoneNumber, setOtpPhoneNumber] = useState('');
  
  // Refs for OTP inputs
  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];

  const { selectedCity } = useCity();

  // Service icons mapping
  const serviceIcons = {
    Photography: { icon: Camera, color: 'text-blue-600' },
    Decoration: { icon: Flower2, color: 'text-pink-600' },
    Makeup: { icon: Brush, color: 'text-purple-600' },
    Catering: { icon: Utensils, color: 'text-orange-600' },
  };

  const serviceListIcons = {
    Photography: Camera,
    'Drone and wall': Users,
    'Traditional photo and video': Video,
    'Editing and Album Design': Image,
    'Flower Decoration': Flower2,
    'Baloon Decoration': Flower2,
    'Customized Themes and Banner': Flower2,
    'Magic Show': Flower2,
    'Bridal Makeup and Makeover': Brush,
    'Party and fashion': Brush,
    'Maybelline,Lakme,MAC': Brush,
    'Hair styling and saree draping': Brush,
    'South Meal and north Meal': Utensils,
    'Banana Leaf Catering': Utensils,
    'Live Counters and Food Stations': Utensils,
    'Buffet and Plated Service': Utensils,
  };

  // OTP Timer effect
  useEffect(() => {
    let interval;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  // Handle pricing form input changes
  const handlePricingFormChange = (e) => {
    const { name, value } = e.target;
    setPricingForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle OTP input changes
  const handleOtpChange = (index, value) => {
    // Allow only digits
    if (value && !/^\d+$/.test(value)) return;
    
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const pastedDigits = pastedData.replace(/\D/g, '').slice(0, 6);
    
    if (pastedDigits) {
      const newOtpValues = [...otpValues];
      for (let i = 0; i < pastedDigits.length; i++) {
        newOtpValues[i] = pastedDigits[i];
      }
      setOtpValues(newOtpValues);
      
      // Focus the next empty input or last input
      const nextIndex = Math.min(pastedDigits.length, 5);
      if (nextIndex <= 5) {
        inputRefs[nextIndex].current.focus();
      }
    }
  };

  const resetOtpDialog = () => {
    setOtpValues(['', '', '', '', '', '']);
    setSubmittedData(null);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhoneNumber('');
  };

  const redirectToThankYou = () => {
    router.push('/thank-you', {
      state: {
        vendorName: selectedVendor?.name,
        vendorId: selectedVendor?.vendorId,
      },
    });
  };

  const handleSendOTP = async (phoneNumber) => {
    try {
      setOtpLoading(true);
      const response = await apiSendOTP(phoneNumber);
      
      if (response?.data?.success) {
        toast.success('OTP sent successfully!');
        setOtpTimer(60); // 60 seconds timer for resend
        setCanResend(false);
        
        // In development mode, show OTP in console
        if (process.env.NODE_ENV === 'development' && response.data.data?.otp) {
          console.log('📱 Development OTP:', response.data.data.otp);
          toast.info(`Dev OTP: ${response.data.data.otp}`, {
            autoClose: 10000,
          });
        }
      } else {
        toast.error(response?.data?.message || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Send OTP Error:', error);
      toast.error(error?.response?.data?.message || 'Failed to send OTP');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend) return;
    
    try {
      setOtpLoading(true);
      const response = await apiResendOTP(otpPhoneNumber);
      
      if (response?.data?.success) {
        toast.success('OTP resent successfully!');
        setOtpTimer(60);
        setCanResend(false);
        
        // Clear OTP inputs
        setOtpValues(['', '', '', '', '', '']);
        
        // In development mode, show OTP in console
        if (process.env.NODE_ENV === 'development' && response.data.data?.otp) {
          console.log('📱 Development Resend OTP:', response.data.data.otp);
          toast.info(`Dev OTP: ${response.data.data.otp}`, {
            autoClose: 10000,
          });
        }
        
        // Focus first input
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 100);
      } else {
        toast.error(response?.data?.message || 'Failed to resend OTP');
      }
    } catch (error) {
      console.error('Resend OTP Error:', error);
      toast.error(error?.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpCancel = () => {
    setShowOtpDialog(false);
    resetOtpDialog();
  };

  const handleOtpSubmit = async () => {
    const enteredOtp = otpValues.join('');
    if (enteredOtp.length !== 6) {
      toast.error('Please enter complete 6-digit OTP');
      return;
    }
    
    try {
      setOtpLoading(true);
      const response = await apiVerifyOTP(otpPhoneNumber, enteredOtp);
      
      if (response?.data?.success) {
        toast.success('OTP verified successfully!');
        setShowOtpDialog(false);
        resetOtpDialog();
        
        // Clear form
        setPricingForm({
          name: '',
          contact: '',
          email: '',
          requirementDetails: '',
          address: '',
          eventBudget: '',
        });
        setSelectedVendor(null);
        
        redirectToThankYou();
      } else {
        toast.error(response?.data?.message || 'Invalid OTP');
        // Clear OTP inputs on invalid OTP
        setOtpValues(['', '', '', '', '', '']);
        // Focus first input
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 100);
      }
    } catch (error) {
      console.error('Verify OTP Error:', error);
      toast.error(error?.response?.data?.message || 'OTP verification failed');
      
      // Clear OTP inputs on error
      setOtpValues(['', '', '', '', '', '']);
      setTimeout(() => {
        inputRefs[0].current?.focus();
      }, 100);
    } finally {
      setOtpLoading(false);
    }
  };

// Handle pricing form submit
const handlePricingSubmit = async (e) => {
  e.preventDefault();
  
  // Validate form
  if (!pricingForm.name || !pricingForm.contact || !pricingForm.email || !pricingForm.requirementDetails || !pricingForm.eventBudget) {
    toast.error('Please fill in all required fields');
    return;
  }

  // Validate mobile number (10 digits)
  if (!/^\d{10}$/.test(pricingForm.contact)) {
    toast.error('Please enter a valid 10-digit mobile number');
    return;
  }

  // Validate email
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(pricingForm.email)) {
    toast.error('Please enter a valid email address');
    return;
  }

  setLoading(true);

  try {
    const payload = {
      ...pricingForm,
      vendorId: selectedVendor?.vendorId,
      vendorName: selectedVendor?.name,
      serviceSlug: selectedVendor?.vendorSlug,
      source: 'vendor_pricing_request',
      serviceName: selectedVendor?.serviceName, // Add serviceName from selectedVendor
    };

    const res = await apiCreatePublicLead(payload);

    if (res?.data?.success) {
      toast.success('Your request has been submitted successfully!');
      
      // Store the contact number before clearing form
      const contactNumber = pricingForm.contact;
      setOtpPhoneNumber(contactNumber);
      
      // Send OTP using the stored contact number
      await handleSendOTP(contactNumber);
      
      // Store submitted data and show OTP dialog
      setSubmittedData(payload);
      setShowOtpDialog(true);
      
      // Focus first OTP input when dialog opens
      setTimeout(() => {
        inputRefs[0].current?.focus();
      }, 100);
    } else {
      toast.error(res?.data?.message || 'Submission failed');
    }
  } catch (error) {
    console.error('Pricing request error:', error);
    toast.error(error?.response?.data?.message || 'Failed to send request. Please try again.');
  } finally {
    setLoading(false);
  }
};

  // Open pricing dialog
// Open pricing dialog
const openPricingDialog = (e, vendor, sectionSelectedService) => {
  e.stopPropagation();
  setSelectedVendor({
    ...vendor,
    serviceName: sectionSelectedService // Add the service name from the section
  });
  setShowPricingDialog(true);
};

  // Close pricing dialog
  const closePricingDialog = () => {
    setShowPricingDialog(false);
    setSelectedVendor(null);
    setPricingForm({
      name: '',
      contact: '',
      email: '',
      requirementDetails: '',
      address: '',
      eventBudget: '',
    });
  };

  // Fetch vendors when selectedCity changes
  useEffect(() => {
    if (selectedCity) {
      fetchDynamicVendors(selectedCity);
    } else {
      setVendorSections([]);
      setLoading(false);
      setError('Please select a city to view vendors.');
    }
  }, [selectedCity]);

  const fetchDynamicVendors = async (city) => {
    try {
      setFetching(true);
      setError(null);

      const cityId = city._id || city.id;
      const response = await apiGetHomePageByLocation(cityId);

      if (response.data.success && response.data.data?.otherVendors) {
        const apiVendorGroups = response.data.data.otherVendors;

        if (apiVendorGroups && apiVendorGroups.length > 0) {
          // Transform all vendor groups
          const transformedSections = apiVendorGroups.map(
            (group, groupIndex) => {
              const serviceInfo = serviceIcons[group.selectedService] || {
                icon: Users,
                color: 'text-gray-600',
              };

              const transformedVendors = (group.vendors || []).map(
                (vendor) => ({
                  id: vendor._id || `vendor-${groupIndex}-${Date.now()}`,
                  name: vendor.studioName || `${group.selectedService} Service`,
                  description:
                    vendor.studioDescription ||
                    `Professional ${group.selectedService.toLowerCase()} services`,
                  eventLocation: vendor.eventLocation || 'Various locations',
                  pricing: vendor.pricing || 'Custom pricing available',
                  area: vendor.area || 'Multiple areas',
                  rating: parseFloat(vendor.rating) || 0,
                  reviewCount: vendor.reviewCount || null,
                  services: (vendor.services || [])
                    .slice(0, 4)
                    .map((service) => ({
                      icon: serviceListIcons[service] || Users,
                      text: service,
                    })),
                  portfolioImages: vendor.portfolioImages || [],
                  portfolioImage: vendor.portfolioImages?.[0] || '',
                  isDynamic: true,
                  vendorId: vendor._id,
                  vendorSlug:
                    vendor.vendorSlug ||
                    vendor._id ||
                    `vendor-${groupIndex}-${Date.now()}`,
                  isPremium: vendor.isPremium || false,
                  phone: vendor.phone || "9071010096",
                }),
              );

              return {
                id: group._id || `group-${groupIndex}`,
                title: group.title || `Our Finest ${group.selectedService}`,
                selectedService: group.selectedService,
                vendors: transformedVendors,
                icon: serviceInfo.icon,
                color: serviceInfo.color,
              };
            },
          );

          setVendorSections(transformedSections);
          setError(null);
        } else {
          setVendorSections([]);
          setError(
            `No vendors available for ${city.cityName || city.name} yet.`,
          );
        }
      } else {
        setVendorSections([]);
        setError(`No vendor data available for ${city.cityName || city.name}.`);
      }
    } catch (error) {
      setError('Failed to load vendors. Please try again.');
      setVendorSections([]);
    } finally {
      setLoading(false);
      setFetching(false);
    }
  };

  const handlePrevImage = (e, sectionId, vendorId) => {
    e.stopPropagation();

    setCurrentImageIndexes((prev) => {
      const key = `${sectionId}-${vendorId}`;

      const vendor = vendorSections
        .find((s) => s.id === sectionId)
        ?.vendors.find((v) => v.id === vendorId);

      if (!vendor || !vendor.portfolioImages?.length) return prev;

      const currentIndex = prev[key] || 0;

      const newIndex =
        currentIndex === 0
          ? vendor.portfolioImages.length - 1
          : currentIndex - 1;

      return {
        ...prev,
        [key]: newIndex,
      };
    });
  };

  const handleNextImage = (e, sectionId, vendorId) => {
    e.stopPropagation();

    setCurrentImageIndexes((prev) => {
      const key = `${sectionId}-${vendorId}`;

      const vendor = vendorSections
        .find((s) => s.id === sectionId)
        ?.vendors.find((v) => v.id === vendorId);

      if (!vendor || !vendor.portfolioImages?.length) return prev;

      const currentIndex = prev[key] || 0;

      const newIndex = (currentIndex + 1) % vendor.portfolioImages.length;

      return {
        ...prev,
        [key]: newIndex,
      };
    });
  };

  // Handle vendor card click
  const handleVendorClick = (vendor) => {
    if (vendor.vendorSlug) {
      router.push(`/vendor/${vendor.vendorSlug}`);
    } else {
      router.push('/vendor-details');
    }
  };

  const handleRetry = () => {
    if (selectedCity) {
      fetchDynamicVendors(selectedCity);
    }
  };

  // Get placeholder gradient color
  const getPlaceholderColor = (title) => {
    const colors = [
      'from-blue-50 to-blue-100',
      'from-green-50 to-green-100',
      'from-purple-50 to-purple-100',
      'from-pink-50 to-pink-100',
      'from-yellow-50 to-yellow-100',
      'from-indigo-50 to-indigo-100',
    ];
    const hash = title
      .split('')
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[hash % colors.length];
  };

  // Get first letter for placeholder
  const getFirstLetter = (title) => {
    return title.charAt(0).toUpperCase();
  };

  // Render rating stars
  const renderRating = (rating, reviewCount) => {
    return (
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-black text-black" />
        <span className="text-sm sm:text-base font-semibold text-gray-900">
          {rating.toFixed(1)}
        </span>
        {reviewCount && (
          <span className="text-xs sm:text-sm text-gray-600">
            ({reviewCount})
          </span>
        )}
      </div>
    );
  };

  // Show loading only on initial load
  // if (loading && !selectedCity) {
  //   return (
  //     <div className="w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
  //       <div className="max-w-7xl mx-auto">
  //         <div className="space-y-8 sm:space-y-12 md:space-y-16">
  //           {[1, 2, 3, 4].map((sectionIndex) => (
  //             <div key={sectionIndex}>
  //               <div className="h-8 bg-gray-200 rounded w-48 sm:w-64 mb-6 sm:mb-8 animate-pulse"></div>
  //               <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
  //                 {[1, 2].map((vendorIndex) => (
  //                   <div
  //                     key={vendorIndex}
  //                     className="border border-gray-300 rounded-lg overflow-hidden bg-white animate-pulse"
  //                   >
  //                     <div className="w-full h-48 sm:h-56 md:h-64 bg-gray-200"></div>
  //                     <div className="p-4 sm:p-5 md:p-6">
  //                       <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
  //                       <div className="h-6 bg-gray-200 rounded w-1/2 mb-3"></div>
  //                       <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
  //                       <div className="h-4 bg-gray-200 rounded w-5/6 mb-5"></div>
  //                       <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-5">
  //                         {[1, 2, 3, 4].map((i) => (
  //                           <div
  //                             key={i}
  //                             className="h-12 bg-gray-200 rounded-lg"
  //                           ></div>
  //                         ))}
  //                       </div>
  //                       <div className="flex gap-3">
  //                         <div className="flex-1 h-11 bg-gray-200 rounded-lg"></div>
  //                         <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
  //                         <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  // Show error with retry option
  if (error && vendorSections.length === 0 && selectedCity) {
    return (
      <div className="w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Finest Vendors
          </h2>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Unable to Load Vendors
            </h3>
            <p className="text-gray-500 mb-6">{error}</p>
            <button
              onClick={handleRetry}
              disabled={fetching}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors disabled:bg-blue-400"
            >
              {fetching ? 'Loading...' : 'Try Again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show empty state when no city is selected
  if (!selectedCity && !loading && !error) {
    return (
      <div className="w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Finest Vendors
          </h2>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
              <Users className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Select a City
            </h3>
            <p className="text-gray-500 mb-6">
              Please select a city from the header dropdown to view vendors.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Show empty state when no vendors are available
  if (vendorSections.length === 0 && !fetching && !error && selectedCity) {
    return (
      <div className="w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our Finest Vendors
            </h2>
            {selectedCity && (
              <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full">
                <svg
                  className="w-5 h-5 mr-2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-medium">
                  {selectedCity.cityName || selectedCity.name}
                </span>
              </div>
            )}
          </div>
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Users className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No Vendors Available
            </h3>
            <p className="text-gray-500 mb-6">
              No vendors configured for{' '}
              {selectedCity.cityName || selectedCity.name} yet.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* All Vendor Sections */}
        <div className="space-y-8 sm:space-y-12 md:space-y-16">
          {vendorSections.map((section) => {
            const vendors = section.vendors || [];

            return (
              <div key={section.id}>
                {/* Section Title */}
                <div className="mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                    {section.title}
                  </h2>
                </div>

                {/* Vendor Cards - Show ALL vendors */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                  {vendors.map((vendor) => {
                    const imageKey = `${section.id}-${vendor.id}`;
                    const currentImageIndex =
                      currentImageIndexes[imageKey] || 0;
                    const hasMultipleImages =
                      vendor.portfolioImages &&
                      vendor.portfolioImages.length > 1;
                    const currentImage =
                      vendor.portfolioImages?.[currentImageIndex] ||
                      vendor.portfolioImage;

                    return (
                      <div
                        key={vendor.id}
                        className="border-2 border-gray-500 rounded-lg overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300 cursor-pointer relative"
                        onClick={() => handleVendorClick(vendor)}
                      >
                        {/* Premium Crown Badge */}
                        {vendor.isPremium && (
                         <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full p-1.5 shadow-lg animate-pulse">
                            <Crown className="w-5 h-5 text-white" fill="white" />
                          </div>
                        )}

                        {/* Image with Navigation Arrows */}
                        <div className="relative w-full h-[320px] bg-gray-200 group">
                          {currentImage ? (
                            <img
                              src={currentImage}
                              alt={vendor.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                const placeholder =
                                  document.createElement('div');
                                placeholder.className = `w-full h-full flex items-center justify-center bg-gradient-to-br ${getPlaceholderColor(
                                  vendor.name,
                                )}`;
                                placeholder.innerHTML = `<div class="text-4xl font-bold text-gray-600">${getFirstLetter(
                                  vendor.name,
                                )}</div>`;
                                e.target.parentElement.appendChild(placeholder);
                              }}
                            />
                          ) : (
                            <div
                              className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${getPlaceholderColor(
                                vendor.name,
                              )}`}
                            >
                              <div className="text-4xl font-bold text-gray-600">
                                {getFirstLetter(vendor.name)}
                              </div>
                            </div>
                          )}

                          {/* Image Navigation Arrows - Only show if multiple images */}
                          {hasMultipleImages && (
                            <>
                              {/* Left Arrow */}
                              <button
                                onClick={(e) =>
                                  handlePrevImage(e, section.id, vendor.id)
                                }
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-lg border border-white/30 hover:bg-white/20 text-white rounded-full p-2 shadow-lg transition-all duration-300"
                                aria-label="Previous image"
                              >
                                <ChevronLeft className="w-5 h-5" />
                              </button>

                              {/* Right Arrow */}
                              <button
                                onClick={(e) =>
                                  handleNextImage(e, section.id, vendor.id)
                                }
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-lg border border-white/30 hover:bg-white/20 text-white rounded-full p-2 shadow-lg transition-all duration-300"
                                aria-label="Next image"
                              >
                                <ChevronRight className="w-5 h-5" />
                              </button>

                              {/* 5 Cycling Dots */}
                              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                                {[0, 1, 2, 3, 4].map((dotIndex) => {
                                  const activeDot =
                                    currentImageIndex % 5 === dotIndex;

                                  return (
                                    <div
                                      key={dotIndex}
                                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${activeDot
                                        ? 'bg-white scale-125'
                                        : 'bg-white/50 hover:bg-white'
                                        }`}
                                    />
                                  );
                                })}
                              </div>
                            </>
                          )}
                        </div>

                        {/* Card Content */}
                        <div className="p-4 sm:p-5 md:p-6">
                          {/* Location and Rating */}
                          <div className="flex items-center justify-between mb-3 sm:mb-4">
                            <div className="flex items-center gap-1.5 text-black">
                              <svg
                                className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              <span className="text-sm sm:text-base font-medium">
                                {vendor.eventLocation}
                              </span>
                            </div>
                            {renderRating(vendor.rating, vendor.reviewCount)}
                          </div>

                          {/* Studio Name */}
                          <h3 className="text-2xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                            {vendor.name}
                          </h3>

                          {/* Description */}
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-5 line-clamp-3">
                            {vendor.description}
                          </p>

                          {/* Pricing */}
                          <div className="mb-4 sm:mb-5">
                            <span className="text-sm sm:text-base text-gray-600">
                              Pricing :{' '}
                            </span>
                            <span className="text-base sm:text-lg font-semibold text-gray-900">
                              {vendor.pricing}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div
                            className="flex flex-row gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                   <button
  className="w-[70%] sm:flex-1 bg-[#F83482] border border-[#F83482] text-white py-2.5 sm:py-3 px-4 rounded-lg font-semibold hover:bg-[#F83482] transition-colors text-sm sm:text-base flex items-center justify-center gap-2"
  onClick={(e) => openPricingDialog(e, vendor, section.selectedService)} // Pass section.selectedService
>
  Request Pricing
</button>
                            <button
                              className="w-[15%] sm:w-12 h-11 sm:h-12 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                              onClick={() => {
                                const phoneNumber = "9071010096";
                                const message = "Hello, I'm interested in your services";
                                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                                window.open(whatsappUrl, '_blank');
                              }}
                            >
                              <FaWhatsapp size={26} className="text-gray-700" />
                            </button>

                            <button
                              className="w-[15%] sm:w-12 h-11 sm:h-12 bg-gray-100 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
                              onClick={(e) => {
                                e.preventDefault();
                                const phoneNumber = vendor?.phone || "9071010096";
                                window.location.href = `tel:${phoneNumber}`;
                              }}
                            >
                              <Phone className="w-5 h-5 text-gray-700" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Request Pricing Dialog */}
      {showPricingDialog && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={closePricingDialog}
          ></div>
          
          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all w-full max-w-md">
              <div className="bg-white px-6 pb-6 pt-5">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Request Pricing
                  </h3>
                  <button
                    onClick={closePricingDialog}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Vendor Info */}
                {selectedVendor && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Vendor:</p>
                    <p className="font-medium text-gray-900">{selectedVendor.name}</p>
                  </div>
                )}

                {/* Form */}
                <form onSubmit={handlePricingSubmit}>
                  <div className="space-y-4">
                    {/* Name Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={pricingForm.name}
                        onChange={handlePricingFormChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent"
                        placeholder="Enter your name"
                      />
                    </div>

                    {/* Mobile Number Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="contact"
                        value={pricingForm.contact}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          if (value.length <= 10) {
                            setPricingForm(prev => ({ ...prev, contact: value }));
                          }
                        }}
                        required
                        maxLength={10}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent"
                        placeholder="Enter 10-digit mobile number"
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={pricingForm.email}
                        onChange={handlePricingFormChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>

                    {/* Address Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={pricingForm.address}
                        onChange={handlePricingFormChange}
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent"
                        placeholder="Enter your address"
                      />
                    </div>

                    {/* Event Budget Dropdown */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Event Budget <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="eventBudget"
                        value={pricingForm.eventBudget}
                        onChange={handlePricingFormChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent bg-white"
                      >
                        <option value="">Select Budget Range</option>
                        <option value="0-5000">0 – 5k</option>
                        <option value="5000-10000">5k – 10k</option>
                        <option value="10000-25000">10k – 25k</option>
                        <option value="25000-50000">25k – 50k</option>
                        <option value="50000-100000">50k – 1lac</option>
                        <option value="100000+">1lac Above</option>
                      </select>
                    </div>

                    {/* Requirements Field */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Requirement Details <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="requirementDetails"
                        value={pricingForm.requirementDetails}
                        onChange={handlePricingFormChange}
                        required
                        rows="4"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#F83482] focus:border-transparent"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-[#F83482] text-white py-3 rounded-lg font-semibold hover:bg-[#F83482]/90 transition-colors disabled:bg-[#F83482]/50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Submitting...' : 'Send Message'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* OTP Dialog Modal with Separate Boxes */}
      {showOtpDialog && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={handleOtpCancel}
          ></div>
          
          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all w-full max-w-md">
              <div className="bg-white px-4 pb-4 pt-5 sm:p-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold leading-6 text-gray-900 mb-2">
                    Verify OTP
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Enter the 6-digit code sent to {otpPhoneNumber}
                  </p>
                  
                  {/* OTP Input Boxes */}
                  <div className="flex justify-center gap-2 mb-6" onPaste={handleOtpPaste}>
                    {otpValues.map((value, index) => (
                      <input
                        key={index}
                        ref={inputRefs[index]}
                        type="text"
                        value={value}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(index, e)}
                        maxLength={1}
                        disabled={otpLoading}
                        className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                      />
                    ))}
                  </div>

                  {/* Timer and Resend */}
                  <div className="mb-4">
                    {otpTimer > 0 ? (
                      <p className="text-sm text-gray-500">
                        Resend OTP in {otpTimer} seconds
                      </p>
                    ) : (
                      <button
                        onClick={handleResendOTP}
                        disabled={!canResend || otpLoading}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:text-gray-400 disabled:cursor-not-allowed"
                      >
                        {otpLoading ? 'Sending...' : 'Resend OTP'}
                      </button>
                    )}
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handleOtpCancel}
                      disabled={otpLoading}
                      className="flex-1 px-4 py-2.5 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleOtpSubmit}
                      disabled={otpLoading || otpValues.join('').length !== 6}
                      className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {otpLoading ? 'Verifying...' : 'Verify OTP'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </div>
  );
};

export default FinestVendors;