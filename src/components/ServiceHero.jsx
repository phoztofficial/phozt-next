import { resolveImageUrl } from "../helper/imageUrl";
/* eslint-disable @next/next/no-img-element -- The service hero uses an explicit Cloudinary srcset. */
import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'react-toastify';
import { apiCreatePublicLead, apiSendOTP, apiResendOTP, apiVerifyOTP } from '../helper/api';
import {useRouter} from 'next/navigation';
import { ShieldCheck, X } from 'lucide-react';
import { optimizedServiceHeroUrl } from '../utils/optimizedImage';

const SERVICE_HERO_WIDTHS = [1280, 1600, 1920, 2560];

const LeadForm = ({ 
  compact = false,
  formData,
  handleSubmit,
  handleChange,
  loading,}) => {

    const inputClass =
  "w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 placeholder:font-medium focus:outline-none focus:ring-2 focus:ring-[#F83482]/30 focus:border-[#F83482] transition-all";
  
  return(
    <form className={`space-y-2.5 ${compact ? 'px-5 py-4' : 'px-6 py-5'}`} onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Full Name *"
        value={formData.name}
        onChange={handleChange}
        required
        className={inputClass}
      />
      <input
  type="tel"
  name="contact"
  placeholder="WhatsApp Number *"
  value={formData.contact}
  onChange={(e) =>
    handleChange({
      target: {
        name: "contact",
        value: e.target.value.replace(/\D/g, ""),
      },
    })
  }
  required
  maxLength={10}
  inputMode="numeric"
  className={inputClass}
/>
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleChange}
        className={inputClass}
      />
      <input
        name="requirementDetails"
        placeholder="Requirement Details"
        value={formData.requirementDetails}
        onChange={handleChange}
        className={inputClass}
      />
      <input
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
        className={inputClass}
      />
      <select
        name="eventBudget"
        value={formData.eventBudget}
        onChange={handleChange}
        className={`${inputClass} bg-white`}
      >
        <option value="">Budget Range</option>
        <option value="0-5000">₹0 – ₹5,000</option>
        <option value="5000-10000">₹5,000 – ₹10,000</option>
        <option value="10000-25000">₹10,000 – ₹25,000</option>
        <option value="25000-50000">₹25,000 – ₹50,000</option>
        <option value="50000-100000">₹50,000 – ₹1 Lac</option>
        <option value="100000+">₹1 Lac &amp; Above</option>
      </select>
 
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-[#F83482] to-[#BE1572] text-white py-2.5 rounded-lg font-bold text-sm hover:from-[#e02a75] hover:to-[#a81265] transition-all shadow-md shadow-pink-100 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Submitting...
          </span>
        ) : 'Get Free Quotes →'}
      </button>
 
      <p className="text-center text-[10px] text-gray-400 flex items-center justify-center gap-1">
        <ShieldCheck className="w-3 h-3 text-green-500" />
        Your details are safe &amp; 100% private
      </p>
    </form>
  );
};
 
const ServiceHero = ({ serviceData }) => {
  const basicInfo = serviceData?.basicInfo || {};
  const content = serviceData?.content || {};
  const router = useRouter();
 
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    email: '',
    address: '',
    requirementDetails: '',
    eventBudget: '',
  });
 
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [otpPhoneNumber, setOtpPhoneNumber] = useState('');
 
  // Mobile popup state
  const [showMobileForm, setShowMobileForm] = useState(false);
  const [mobilePopupDismissed, setMobilePopupDismissed] = useState(false);
 
  const inputRefs = useRef(
  Array.from({ length: 6 }, () => React.createRef())
);
 
  // Mobile 15-second popup timer
  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    if (!isMobile || mobilePopupDismissed) return;
    const timer = setTimeout(() => {
      setShowMobileForm(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, [mobilePopupDismissed]);
 
  // OTP countdown
  useEffect(() => {
    let interval;
    if (otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) { setCanResend(true); return 0; }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpTimer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!serviceData?.basicInfo?.slugUrl) {
      toast.error('Service information missing. Please refresh the page.');
      return;
    }
    if (!/^\d{10}$/.test(formData.contact)) {
      toast.error('Please enter a valid 10-digit WhatsApp number');
      return;
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    setLoading(true);
    try {
      const payload = { ...formData, serviceSlug: serviceData.basicInfo.slugUrl };
      const res = await apiCreatePublicLead(payload);
      if (res?.data?.success) {
        toast.success('Your request has been submitted successfully!');
        const contactNumber = formData.contact;
        setOtpPhoneNumber(contactNumber);
        await handleSendOTP(contactNumber);
        setShowOtpDialog(true);
        setShowMobileForm(false);
        setFormData({ name: '', contact: '', email: '', address: '', requirementDetails: '', eventBudget: '' });
        setTimeout(() => inputRefs.current[0].current?.focus(), 100);
      } else {
        toast.error(res?.data?.message || 'Submission failed');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };
 
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
 
  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    if (value && index < 5) inputRefs[index + 1].current?.focus();
  };
 
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0)
      inputRefs[index - 1].current?.focus();
  };
 
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pastedDigits) {
      const newOtpValues = [...otpValues];
      for (let i = 0; i < pastedDigits.length; i++) newOtpValues[i] = pastedDigits[i];
      setOtpValues(newOtpValues);
      const nextIndex = Math.min(pastedDigits.length, 5);
      inputRefs[nextIndex]?.current?.focus();
    }
  };
 
  const resetOtpDialog = () => {
    setOtpValues(['', '', '', '', '', '']);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhoneNumber('');
  };
 
  const redirectToThankYou = () => {
    router.push(
  `/thank-you?serviceSlug=${serviceData?.basicInfo?.slugUrl}&serviceName=${encodeURIComponent(serviceData?.basicInfo?.pageTitle)}`
);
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
          toast.info(`Dev OTP: ${response.data.data.otp}`, { autoClose: 10000 });
        }
      } else {
        toast.error(response?.data?.message || 'Failed to send OTP');
      }
    } catch (error) {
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
          toast.info(`Dev OTP: ${response.data.data.otp}`, { autoClose: 10000 });
        }
        setTimeout(() => inputRefs[0].current?.focus(), 100);
      } else {
        toast.error(response?.data?.message || 'Failed to resend OTP');
      }
    } catch (error) {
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
    if (enteredOtp.length !== 6) { toast.error('Please enter complete 6-digit OTP'); return; }
    try {
      setOtpLoading(true);
      const response = await apiVerifyOTP(otpPhoneNumber, enteredOtp);
      if (response?.data?.success) {
        toast.success('OTP verified successfully!');
        setShowOtpDialog(false);
        resetOtpDialog();
        redirectToThankYou();
      } else {
        toast.error(response?.data?.message || 'Invalid OTP');
        setOtpValues(['', '', '', '', '', '']);
        setTimeout(() => inputRefs[0].current?.focus(), 100);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'OTP verification failed');
      setOtpValues(['', '', '', '', '', '']);
      setTimeout(() => inputRefs[0].current?.focus(), 100);
    } finally {
      setOtpLoading(false);
    }
  };

  const isCloudinaryHero = basicInfo?.bannerImage?.includes('res.cloudinary.com');
  const heroImageSrc = optimizedServiceHeroUrl(basicInfo?.bannerImage, 1920);
  const heroImageSrcSet = isCloudinaryHero
    ? SERVICE_HERO_WIDTHS
        .map((width) => `${optimizedServiceHeroUrl(basicInfo.bannerImage, width)} ${width}w`)
        .join(', ')
    : undefined;
 
  
 
  // Shared lead form JSX (used in both desktop sidebar and mobile popup)
  
 
  return (
    <div className="w-full">
      {/* ── HERO BANNER ── */}
      <div className="relative w-full overflow-hidden hidden lg:block">
        {/* Background */}
        {basicInfo?.bannerImage ? (
          <div className="absolute inset-0">
            <img
              src={resolveImageUrl(heroImageSrc)}
              srcSet={heroImageSrcSet}
              sizes="100vw"
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/20" />
          </div>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] via-[#16213e] to-[#0f3460]" />
        )}
 
        {/* Content */}
        <div className="relative w-full max-w-7xl mx-auto px-4 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
 
            {/* ── LEFT: Hero Content ── */}
            <div className="lg:col-span-3 text-white space-y-3">
              {basicInfo?.category && (
                <span className="inline-flex items-center gap-1.5 bg-[#F83482]/20 border border-[#F83482]/40 text-[#FF6BA8] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F83482] animate-pulse" />
                  {basicInfo.category}
                </span>
              )}
 
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tight">
                {basicInfo.pageTitle || 'Premium Service'}
              </h1>
 
              {(basicInfo.h1Description || content?.mainDescription) && (
                <p className="text-sm md:text-base text-white/75 leading-relaxed max-w-lg">
                  {basicInfo.h1Description || content?.mainDescription?.split('\n')[0]}
                </p>
              )}
            </div>
 
            {/* ── RIGHT: Lead Form (desktop only) ── */}
            <div className="lg:col-span-2 hidden lg:block">
              <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                <div className="bg-gradient-to-r from-[#F83482] to-[#BE1572] px-5 py-3">
                  <h2 className="text-base font-bold text-white">Get Free Quotes</h2>
                  <p className="text-white/80 text-xs mt-0.5">Connect with verified vendors instantly</p>
                </div>
                <LeadForm compact={true} handleSubmit={handleSubmit} handleChange={handleChange} formData={formData} loading={loading} />
              </div>
            </div>
          </div>
        </div>
      </div>
 
      {/* ── MOBILE: Sticky CTA Button ── */}
      <div className="lg:hidden fixed bottom-5 left-0 right-0 flex justify-center z-40 px-4">
        <button
          onClick={() => setShowMobileForm(true)}
          className="w-full max-w-sm bg-gradient-to-r from-[#F83482] to-[#BE1572] text-white py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-pink-300/40 active:scale-95 transition-transform"
        >
          Get Free Quotes →
        </button>
      </div>
 
      {/* ── MOBILE: Popup Form (after 15s or button tap) ── */}
      {showMobileForm && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => {
              setShowMobileForm(false);
              setMobilePopupDismissed(true);
            }}
          />
          <div className="relative bg-white rounded-t-2xl w-full max-w-lg z-10 pb-safe overflow-y-auto max-h-[90vh]">
            {/* Popup header */}
            <div className="bg-gradient-to-r from-[#F83482] to-[#BE1572] px-5 py-3.5 flex items-center justify-between rounded-t-2xl">
              <div>
                <h2 className="text-base font-bold text-white">Get Free Quotes</h2>
                <p className="text-white/80 text-xs mt-0.5">Connect with verified vendors instantly</p>
              </div>
              <button
                onClick={() => {
                  setShowMobileForm(false);
                  setMobilePopupDismissed(true);
                }}
                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>
            <LeadForm compact={true} handleSubmit={handleSubmit} handleChange={handleChange} formData={formData} loading={loading} />
          </div>
        </div>
      )}
 
      {/* ── OTP DIALOG ── */}
      {showOtpDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={handleOtpCancel} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 z-10">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-[#F83482] to-[#BE1572] rounded-full flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Verify Your Number</h3>
              <p className="text-xs text-gray-500 mb-5">
                Enter the 6-digit OTP sent to{' '}
                <span className="font-semibold text-gray-700">{otpPhoneNumber}</span>
              </p>
 
              <div className="flex justify-center gap-2 mb-4" onPaste={handleOtpPaste}>
                {otpValues.map((value, index) => (
                  <input
                    key={index}
                    ref={(el) => {
  inputRefs.current[index] = el;
}}
                    type="text"
                    value={value}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    maxLength={1}
                    disabled={otpLoading}
                    className="w-10 h-10 text-center text-base font-bold border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#F83482] disabled:bg-gray-50 transition-colors"
                  />
                ))}
              </div>
 
              <div className="mb-4">
                {otpTimer > 0 ? (
                  <p className="text-xs text-gray-500">
                    Resend in <span className="font-semibold text-[#F83482]">{otpTimer}s</span>
                  </p>
                ) : (
                  <button
                    onClick={handleResendOTP}
                    disabled={!canResend || otpLoading}
                    className="text-xs text-[#F83482] font-semibold hover:underline disabled:text-gray-400"
                  >
                    {otpLoading ? 'Sending...' : 'Resend OTP'}
                  </button>
                )}
              </div>
 
              <div className="flex gap-3">
                <button
                  onClick={handleOtpCancel}
                  disabled={otpLoading}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOtpSubmit}
                  disabled={otpLoading || otpValues.join('').length !== 6}
                  className="flex-1 py-2.5 bg-gradient-to-r from-[#F83482] to-[#BE1572] text-white rounded-lg text-sm font-bold disabled:opacity-50"
                >
                  {otpLoading ? 'Verifying...' : 'Verify OTP'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
 
    </div>
  );
};
 
export default ServiceHero;
