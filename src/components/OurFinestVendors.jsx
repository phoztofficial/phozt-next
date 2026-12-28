import { resolveImageUrl } from "../helper/imageUrl";
import React, { useState, useEffect, useRef, useMemo } from 'react';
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
  Crown,
  X,
  MapPin,
  ArrowRight,
  Check,
  Sparkles,
} from 'lucide-react';
 
import { FaWhatsapp } from 'react-icons/fa';
 
import { apiCreatePublicLead, apiSendOTP, apiResendOTP, apiVerifyOTP } from '../helper/api';
import { trackWhatsappClick } from '../utils/analytics';
 
// ─── Design helpers (from Document 1) ────────────────────────────────────────
const gradients = [
  'linear-gradient(135deg,#fce4ec,#f8bbd9)',
  'linear-gradient(135deg,#e8f5e9,#c8e6c9)',
  'linear-gradient(135deg,#ede7f6,#d1c4e9)',
  'linear-gradient(135deg,#e3f2fd,#bbdefb)',
  'linear-gradient(135deg,#fff8e1,#ffecb3)',
];
 
const placeholderGradient = (name = '') => {
  const h = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return gradients[h % gradients.length];
};
 
const fieldClass =
  'w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-[16px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal outline-none transition-all focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100';
 
// ─── WhatsApp message builder (from Document 1) ───────────────────────────────
const buildWhatsAppMessage = (vendor, serviceName) => {
  const services = vendor.services?.map((s) => s.text).join(', ') || 'N/A';
  return `Hello! 🙏\n\nI am interested in the following vendor:\n\n*Vendor Details:*\n• Studio Name: ${vendor.name}\n• Location: ${vendor.eventLocation || 'N/A'}\n• Service Category: ${serviceName || 'N/A'}\n• Sub-services: ${services}\n• Starting Price: ${vendor.pricing || 'N/A'}\n• Rating: ${vendor.rating || 'N/A'}\n\nPlease share more details and a customised quote for my event.\n\nThank you!`;
};
 
// ─── Service icon map ─────────────────────────────────────────────────────────
const serviceListIcons = {
  Photography: Camera,
  'Drone and wall': Users,
  'Traditional photo and video': Video,
  'Editing and Album Design': Image,
  'Flower Decoration': Flower2,
  'Baloon Decoration': Flower2,
  'Customized Themes and Banner': Flower2,
  'Magic Show': Sparkles,
  'Bridal Makeup and Makeover': Brush,
  'Party and fashion': Brush,
  'Maybelline,Lakme,MAC': Brush,
  'Hair styling and saree draping': Brush,
  'South Meal and north Meal': Utensils,
  'Banana Leaf Catering': Utensils,
  'Live Counters and Food Stations': Utensils,
  'Buffet and Plated Service': Utensils,
};
 
// ─── Main Component ───────────────────────────────────────────────────────────
const FinestVendors = ({ vendors }) => {
  const router = useRouter();
 
  // ── All state from Document 2 (untouched) ──
  const [showPricingDialog, setShowPricingDialog] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [pricingForm, setPricingForm] = useState({
    name: '',
    contact: '',
    email: '',
    requirementDetails: '',
    address: '',
    eventBudget: '',
  });
 
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [submittedData, setSubmittedData] = useState(null);
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [otpPhoneNumber, setOtpPhoneNumber] = useState('');
  const [selectedImageIndexes, setSelectedImageIndexes] = useState({});
  const imageTouchStarts = useRef({});
  const swipedImageVendors = useRef({});
 
  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
 
  const serviceIcons = {
    Photography: { icon: Camera, color: 'text-blue-600' },
    Decoration: { icon: Flower2, color: 'text-pink-600' },
    Makeup: { icon: Brush, color: 'text-purple-600' },
    Catering: { icon: Utensils, color: 'text-orange-600' },
  };
 
  // OTP Timer effect (from Document 2 — untouched)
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
 
  // vendorSections memo (from Document 2 — untouched)
  const vendorSections = useMemo(() => {
    return (vendors || []).map((group) => {
      const serviceInfo = serviceIcons[group.selectedService] || {
        icon: Users,
        color: 'text-gray-600',
      };
 
      return {
        id: group._id,
        title: group.title || `Our Finest ${group.selectedService}`,
        selectedService: group.selectedService,
        icon: serviceInfo.icon,
        color: serviceInfo.color,
 
        vendors: (group.vendors || []).map((vendor) => ({
          id: vendor._id,
          name: vendor.studioName,
          description: vendor.studioDescription,
          eventLocation: vendor.eventLocation,
          pricing: vendor.pricing,
          area: vendor.area,
          rating: Number(vendor.rating || 0),
          reviewCount: vendor.reviewCount,
          portfolioImages: vendor.portfolioImages || [],
          portfolioImage: vendor.portfolioImages?.[0] || '',
          vendorSlug: vendor.vendorSlug,
          vendorId: vendor._id,
          isPremium: vendor.isPremium,
          phone: vendor.phone || '918088790096',
          services: (vendor.services || []).map((service) => ({
            icon: serviceListIcons[service] || Users,
            text: service,
          })),
        })),
      };
    });
  }, [vendors]);
 
  // ── All handlers from Document 2 (untouched) ──
 
  const handlePricingFormChange = (e) => {
    const { name, value } = e.target;
    setPricingForm((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };
 
  const handleOtpKeyDown = (index, e) => {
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
        setOtpTimer(60);
        setCanResend(false);
        if (process.env.NODE_ENV === 'development' && response.data.data?.otp) {
          console.log('📱 Development OTP:', response.data.data.otp);
          toast.info(`Dev OTP: ${response.data.data.otp}`, { autoClose: 10000 });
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
        setOtpValues(['', '', '', '', '', '']);
        if (process.env.NODE_ENV === 'development' && response.data.data?.otp) {
          console.log('📱 Development Resend OTP:', response.data.data.otp);
          toast.info(`Dev OTP: ${response.data.data.otp}`, { autoClose: 10000 });
        }
        setTimeout(() => { inputRefs[0].current?.focus(); }, 100);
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
        setPricingForm({ name: '', contact: '', email: '', requirementDetails: '', address: '', eventBudget: '' });
        setSelectedVendor(null);
        redirectToThankYou();
      } else {
        toast.error(response?.data?.message || 'Invalid OTP');
        setOtpValues(['', '', '', '', '', '']);
        setTimeout(() => { inputRefs[0].current?.focus(); }, 100);
      }
    } catch (error) {
      console.error('Verify OTP Error:', error);
      toast.error(error?.response?.data?.message || 'OTP verification failed');
      setOtpValues(['', '', '', '', '', '']);
      setTimeout(() => { inputRefs[0].current?.focus(); }, 100);
    } finally {
      setOtpLoading(false);
    }
  };
 
  const handlePricingSubmit = async (e) => {
    e.preventDefault();
    if (!pricingForm.name || !pricingForm.contact) {
      toast.error('Please enter your name and WhatsApp number');
      return;
    }
    if (!/^\d{10}$/.test(pricingForm.contact)) {
      toast.error('Please enter a valid 10-digit WhatsApp number');
      return;
    }
    if (pricingForm.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(pricingForm.email)) {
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
        serviceName: selectedVendor?.serviceName,
      };
      const res = await apiCreatePublicLead(payload);
      if (res?.data?.success) {
        toast.success('Your request has been submitted successfully!');
        const contactNumber = pricingForm.contact;
        setOtpPhoneNumber(contactNumber);
        await handleSendOTP(contactNumber);
        setSubmittedData(payload);
        setShowOtpDialog(true);
        setTimeout(() => { inputRefs[0].current?.focus(); }, 100);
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
 
  const openPricingDialog = (e, vendor, sectionSelectedService) => {
    e.stopPropagation();
    setSelectedVendor({ ...vendor, serviceName: sectionSelectedService });
    setShowPricingDialog(true);
  };
 
  const closePricingDialog = () => {
    setShowPricingDialog(false);
    setSelectedVendor(null);
    setPricingForm({ name: '', contact: '', email: '', requirementDetails: '', address: '', eventBudget: '' });
  };
 
  const handleVendorClick = (vendor) => {
    if (swipedImageVendors.current[vendor.id]) {
      swipedImageVendors.current[vendor.id] = false;
      return;
    }

    if (vendor.vendorSlug) {
      router.push(`/vendor/${vendor.vendorSlug}`);
    } else {
      router.push('/vendor-details');
    }
  };

  const handleImageDotClick = (e, vendorId, imageIndex) => {
    e.stopPropagation();
    setSelectedImageIndexes((prev) => ({
      ...prev,
      [vendorId]: imageIndex,
    }));
  };

  const handleImageTouchStart = (e, vendorId, imageCount) => {
    if (imageCount < 2) return;
    const touch = e.touches?.[0];
    if (!touch) return;
    imageTouchStarts.current[vendorId] = {
      x: touch.clientX,
      y: touch.clientY,
    };
  };

  const handleImageTouchEnd = (e, vendorId, imageCount) => {
    const start = imageTouchStarts.current[vendorId];
    delete imageTouchStarts.current[vendorId];

    if (!start || imageCount < 2) return;

    const touch = e.changedTouches?.[0];
    if (!touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    const isHorizontalSwipe = Math.abs(deltaX) >= 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2;

    if (!isHorizontalSwipe) return;

    e.stopPropagation();
    swipedImageVendors.current[vendorId] = true;
    window.setTimeout(() => {
      swipedImageVendors.current[vendorId] = false;
    }, 350);

    setSelectedImageIndexes((prev) => {
      const currentIndex = Math.min(prev[vendorId] || 0, imageCount - 1);
      const nextIndex = deltaX < 0
        ? (currentIndex + 1) % imageCount
        : (currentIndex - 1 + imageCount) % imageCount;

      return {
        ...prev,
        [vendorId]: nextIndex,
      };
    });
  };
 
  if (!vendorSections.length) return null;
 
  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="mx-auto max-w-7xl px-8 pt-6 pb-14 sm:px-5">
 
        {vendorSections.map((section) => (
          <div key={section.id} className="mb-12">
 
            {/* ── Section Header (Document 1 design) ── */}
            <div className="mb-6">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1.5 text-[12px] font-bold uppercase tracking-widest text-[#F83482]">
                <Sparkles size={10} /> {section.selectedService}
              </span>
              <h2 className="text-[24px] font-bold leading-snug text-gray-900 sm:text-[26px]">
                {section.title.split(' ').map((w, i, arr) =>
                  i === arr.length - 1
                    ? <span key={i} className="text-[#F83482]"> {w}</span>
                    : `${w} `
                )}
              </h2>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-[3px] w-9 rounded-full bg-[#F83482]" />
                <div className="h-[3px] w-4 rounded-full bg-pink-200" />
              </div>
            </div>
 
            {/* ── Cards: 1 col mobile, 2 col sm, 3 col lg (Document 1 design) ── */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.vendors.map((vendor) => {
                const ratingStr = String(vendor.rating || '0');
                const parts = ratingStr.includes('(') ? ratingStr.split('(') : [ratingStr, vendor.reviewCount ? `${vendor.reviewCount})` : '0)'];
                const rNum = parts[0]?.trim() || '0';
                const reviewCount = parts[1]?.replace(')', '') || vendor.reviewCount || '0';
                const vendorImages = (vendor.portfolioImages || []).filter(
                  (imageUrl) => typeof imageUrl === 'string' && imageUrl.trim(),
                );
                const selectedImageIndex = Math.min(
                  selectedImageIndexes[vendor.id] || 0,
                  Math.max(vendorImages.length - 1, 0),
                );
                const vendorImage = vendorImages[selectedImageIndex];
 
                return (
                  <div
                    key={vendor.id}
                    onClick={() => handleVendorClick(vendor)}
                    className="cursor-pointer overflow-hidden rounded-2xl bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(248,52,130,0.13)]"
                    style={{ border: '1px solid #f0f0f0' }}
                  >
                    {/* Image block */}
                    <div
                      className="relative w-full overflow-hidden bg-gray-100"
                      style={{ aspectRatio: '4/3', touchAction: 'pan-y' }}
                      onTouchStart={(e) => handleImageTouchStart(e, vendor.id, vendorImages.length)}
                      onTouchEnd={(e) => handleImageTouchEnd(e, vendor.id, vendorImages.length)}
                    >
                      {vendorImage ? (
                        <>
                          <img
                            src={resolveImageUrl(vendorImage)}
                            alt={vendor.name}
                            loading="lazy"
                            decoding="async"
                            width="640"
                            height="480"
                            className="h-full w-full object-cover"
                          />
                          {/* bottom fade */}
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.52) 0%, transparent 52%)' }}
                          />
                          {vendorImages.length > 1 ? (
                            <div
                              className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/25 px-2 py-1 backdrop-blur-sm"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {vendorImages.map((_, imageIndex) => (
                                <button
                                  key={`${vendor.id}-image-dot-${imageIndex}`}
                                  type="button"
                                  aria-label={`Show ${vendor.name} image ${imageIndex + 1}`}
                                  onClick={(e) => handleImageDotClick(e, vendor.id, imageIndex)}
                                  className={`h-2 rounded-full transition-all duration-200 ${
                                    imageIndex === selectedImageIndex
                                      ? 'w-5 bg-white'
                                      : 'w-2 bg-white/55 hover:bg-white/80'
                                  }`}
                                />
                              ))}
                            </div>
                          ) : null}
                        </>
                      ) : (
                        <div style={{ background: placeholderGradient(vendor.name) }} className="flex h-full w-full items-center justify-center">
                          <span className="text-5xl font-bold text-gray-400">{vendor.name?.charAt(0)}</span>
                        </div>
                      )}
 
                      {/* Premium badge — top left */}
                      {vendor.isPremium && (
                        <div className="absolute left-3 top-3 z-10">
                          <span
                            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-bold"
                            style={{ background: 'rgba(255,255,255,0.95)', color: '#a07010' }}
                          >
                            <Crown size={11} fill="#c9920a" stroke="none" /> Premium
                          </span>
                        </div>
                      )}
 
                    </div>
 
                    {/* Card body */}
                    <div className="p-4">
 
                      {/* Location */}
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <MapPin size={13} className="shrink-0 text-[#F83482]" />
                          <span className="truncate text-[14px] text-gray-500">{vendor.eventLocation}</span>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gray-50 px-2.5 py-1.5 text-[14px] font-bold text-gray-900" style={{ border: '1px solid #ececec' }}>
                          <Star size={13} fill="#f5a623" stroke="none" />
                          {rNum}
                          <span className="text-[13px] font-normal text-gray-500">({reviewCount})</span>
                        </span>
                      </div>
 
                      {/* Vendor name */}
                      <h3 className="mb-2 text-[19px] font-bold leading-snug text-gray-900 sm:text-[20px]">
                        {vendor.name}
                      </h3>
 
                      {/* Description */}
                      {vendor.description ? (
                        <p className="mb-3 line-clamp-2 text-[14px] leading-relaxed text-gray-500">
                          {vendor.description}
                        </p>
                      ) : null}
 
                      {/* Service tags */}
                      {vendor.services.length > 0 && (
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {vendor.services.slice(0, 3).map((s, i) => {
                            const Icon = s.icon;
                            return (
                              <span key={i} className="inline-flex items-center gap-1 rounded-lg bg-gray-50 px-2.5 py-1 text-[13px] font-medium text-gray-600" style={{ border: '1px solid #ececec' }}>
                                <Icon size={12} className="text-[#F83482]" />
                                {s.text}
                              </span>
                            );
                          })}
                        </div>
                      )}
 
                      {/* Divider */}
                      <div className="my-3 h-px bg-gray-100" />
 
                      {/* Price */}
                      <div className="mb-4">
                        <p className="mb-0.5 text-[12px] font-semibold tracking-wider text-gray-400">Starting at</p>
                        <p className="text-[14px] font-bold text-gray-900">{vendor.pricing}</p>
                      </div>
 
                      {/* Buttons */}
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={(e) => openPricingDialog(e, vendor, section.selectedService)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F83482] py-3 text-[15px] font-semibold text-white transition hover:opacity-90 active:scale-[0.97]"
                        >
                          Get Pricing <ArrowRight size={15} />
                        </button>
 
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const msg = buildWhatsAppMessage(vendor, section.selectedService);
                            trackWhatsappClick(vendor);
                            window.open(`https://wa.me/${vendor.phone || '918088790096'}?text=${encodeURIComponent(msg)}`, '_blank');
                          }}
                          className="flex h-[46px] w-[46px] items-center justify-center rounded-xl transition hover:bg-green-50 active:scale-95"
                          style={{ border: '1px solid #ececec', background: '#fafafa' }}
                          aria-label="WhatsApp"
                        >
                          <FaWhatsapp size={30} className="text-[#25d366]" />
                        </button>
 
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            window.location.href = `tel:${vendor.phone || '918088790096'}`;
                          }}
                          className="flex h-[46px] w-[46px] items-center justify-center rounded-xl transition hover:bg-pink-50 active:scale-95"
                          style={{ border: '1px solid #ececec', background: '#fafafa' }}
                          aria-label="Call"
                        >
                          <Phone size={22} className="text-gray-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
 
      {/* ══════════════════════ PRICING MODAL (Document 1 design) ══════════════════════ */}
      {showPricingDialog && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" onClick={closePricingDialog}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-[460px] overflow-y-auto bg-white px-5 pb-8 pt-4 md:rounded-3xl"
            style={{ borderRadius: '24px 24px 0 0' }}
          >
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-200" />
 
            {/* Modal header */}
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="mb-1 text-[12px] font-bold uppercase tracking-widest text-[#F83482]">Get a Quote</p>
                <h3 className="text-[24px] font-bold text-gray-900">Request Pricing</h3>
              </div>
              <button onClick={closePricingDialog} className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
                <X size={16} className="text-gray-600" />
              </button>
            </div>
 
            {/* Vendor info inside modal */}
            {selectedVendor && (
              <div className="mb-5 flex items-center gap-3 rounded-2xl p-4" style={{ background: '#fff5f8', border: '1px solid #fce' }}>
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl font-bold text-gray-500" style={{ background: placeholderGradient(selectedVendor.name) }}>
                  {selectedVendor.name?.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[16px] font-semibold text-gray-900">{selectedVendor.name}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    {selectedVendor.eventLocation && (
                      <span className="flex items-center gap-1 text-[13px] text-gray-500">
                        <MapPin size={11} className="text-[#F83482]" /> {selectedVendor.eventLocation}
                      </span>
                    )}
                    {selectedVendor.serviceName && (
                      <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-[12px] font-semibold text-[#F83482]">
                        {selectedVendor.serviceName}
                      </span>
                    )}
                  </div>
                  {selectedVendor.pricing && (
                    <p className="mt-1 text-[13px] text-gray-400">
                      Starting at <span className="text-[16px] font-bold text-gray-900">{selectedVendor.pricing}</span>
                    </p>
                  )}
                </div>
              </div>
            )}
 
            {/* Form */}
            <form onSubmit={handlePricingSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={pricingForm.name}
                onChange={handlePricingFormChange}
                className={fieldClass}
              />
              <input
                type="tel"
                name="contact"
                placeholder="WhatsApp Number"
                value={pricingForm.contact}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '');
                  if (value.length <= 10) setPricingForm((prev) => ({ ...prev, contact: value }));
                }}
                maxLength={10}
                className={fieldClass}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={pricingForm.email}
                onChange={handlePricingFormChange}
                className={fieldClass}
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={pricingForm.address}
                onChange={handlePricingFormChange}
                className={fieldClass}
              />
              <textarea
                rows={3}
                name="requirementDetails"
                placeholder="Describe your requirements..."
                value={pricingForm.requirementDetails}
                onChange={handlePricingFormChange}
                className={fieldClass + ' resize-none'}
              />
              <select
                name="eventBudget"
                value={pricingForm.eventBudget}
                onChange={handlePricingFormChange}
                className={fieldClass + ' appearance-none cursor-pointer'}
              >
                <option value="" disabled>Select Event Budget</option>
                <option value="0-5000">0 – 5k</option>
                <option value="5000-10000">5k – 10k</option>
                <option value="10000-25000">10k – 25k</option>
                <option value="25000-50000">25k – 50k</option>
                <option value="50000-100000">50k – 1lac</option>
                <option value="100000+">1lac Above</option>
              </select>
              <button
                type="submit"
                disabled={loading}
                className="mt-1 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
              >
                {loading ? 'Submitting...' : 'Send Request →'}
              </button>
            </form>
          </div>
        </div>
      )}
 
      {/* ══════════════════════ OTP MODAL (Document 1 design) ══════════════════════ */}
      {showOtpDialog && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center"
          onClick={handleOtpCancel}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] bg-white px-5 pb-8 pt-4 md:rounded-3xl"
            style={{ borderRadius: '24px 24px 0 0' }}
          >
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-200" />
 
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50">
                <Phone size={26} className="text-[#F83482]" />
              </div>
              <h3 className="text-[24px] font-bold text-gray-900">Verify OTP</h3>
              <p className="mt-1.5 text-[15px] text-gray-500">
                Code sent to <strong className="text-gray-900">+91 {otpPhoneNumber}</strong>
              </p>
            </div>
 
            <div onPaste={handleOtpPaste} className="mb-6 flex justify-center gap-2">
              {otpValues.map((v, i) => (
                <input
                  key={i}
                  ref={inputRefs[i]}
                  type="text"
                  maxLength={1}
                  value={v}
                  disabled={otpLoading}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  className="h-[54px] w-[46px] rounded-2xl border-2 border-gray-200 bg-gray-50 text-center text-[20px] font-bold text-gray-900 outline-none transition focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100 disabled:opacity-50"
                />
              ))}
            </div>
 
            <button
              onClick={handleOtpSubmit}
              disabled={otpLoading || otpValues.join('').length !== 6}
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 disabled:opacity-50"
            >
              {otpLoading ? 'Verifying...' : <><Check size={16} /> Verify & Continue</>}
            </button>
 
            <div className="text-center">
              {otpTimer > 0 ? (
                <p className="text-[14px] text-gray-400">
                  Resend in <span className="font-bold text-[#F83482]">{otpTimer}s</span>
                </p>
              ) : (
                <button
                  onClick={handleResendOTP}
                  disabled={!canResend || otpLoading}
                  className="text-[14px] font-bold text-[#F83482] disabled:opacity-40 hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </div>
      )}
 
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  );
};
 
export default FinestVendors;
