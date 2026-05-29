'use client';

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  X,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  apiCreatePublicLead,
  apiSendOTP,
  apiResendOTP,
  apiVerifyOTP,
} from "../helper/api";

import { ShieldCheck } from "lucide-react";
import { useRouter } from 'next/navigation'

// ─── Lead Form Modal ──────────────────────────────────────────────────────────
const LeadFormModal = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    address: "",
    requirementDetails: "",
    eventBudget: "",
  });
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const [otpPhoneNumber, setOtpPhoneNumber] = useState("");
  const inputRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null),
  ];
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
  if (!isOpen) return null;
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    if (value && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };
  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedDigits = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (pastedDigits) {
      const newOtpValues = [...otpValues];
      for (let i = 0; i < pastedDigits.length; i++) {
        newOtpValues[i] = pastedDigits[i];
      }
      setOtpValues(newOtpValues);
      const nextIndex = Math.min(pastedDigits.length, 5);
      inputRefs[nextIndex]?.current?.focus();
    }
  };
  const resetOtpDialog = () => {
    setOtpValues(["", "", "", "", "", ""]);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhoneNumber("");
  };
  const handleSendOTP = async (phoneNumber) => {
    try {
      setOtpLoading(true);
      const response = await apiSendOTP(phoneNumber);
      if (response?.data?.success) {
        toast.success("OTP sent successfully!");
        setOtpTimer(60);
        setCanResend(false);
        if (process.env.NODE_ENV === "development" && response.data.data?.otp) {
          toast.info(`Dev OTP: ${response.data.data.otp}`, {
            autoClose: 10000,
          });
        }
      } else {
        toast.error(response?.data?.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send OTP");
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
        toast.success("OTP resent successfully!");
        setOtpTimer(60);
        setCanResend(false);
        setOtpValues(["", "", "", "", "", ""]);
        setTimeout(() => {
          inputRefs[0].current?.focus();
        }, 100);
      } else {
        toast.error(response?.data?.message || "Failed to resend OTP");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to resend OTP");
    } finally {
      setOtpLoading(false);
    }
  };
  const handleOtpSubmit = async () => {
    const enteredOtp = otpValues.join("");
    if (enteredOtp.length !== 6) {
      toast.error("Please enter complete 6-digit OTP");
      return;
    }
    try {
      setOtpLoading(true);
      const response = await apiVerifyOTP(otpPhoneNumber, enteredOtp);
      if (response?.data?.success) {
        toast.success("OTP verified successfully!");
        setShowOtpDialog(false);
        resetOtpDialog();
        onClose();
        router.push("/thank-you");
      } else {
        toast.error(response?.data?.message || "Invalid OTP");
        setOtpValues(["", "", "", "", "", ""]);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "OTP verification failed");
    } finally {
      setOtpLoading(false);
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(formData.contact)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...formData, serviceSlug: "home-page" };
      const res = await apiCreatePublicLead(payload);
      if (res?.data?.success) {
        toast.success("Your request has been submitted successfully!");
        const contactNumber = formData.contact;
        setOtpPhoneNumber(contactNumber);
        await handleSendOTP(contactNumber);
        setShowOtpDialog(true);
        setFormData({
          name: "",
          contact: "",
          email: "",
          address: "",
          requirementDetails: "",
          eventBudget: "",
        });
      } else {
        toast.error(res?.data?.message || "Submission failed");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      {" "}
      {/* BACKDROP */}{" "}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{
          background: "rgba(15,23,42,0.55)",
          backdropFilter: "blur(8px)",
        }}
        onClick={onClose}
      >
        {" "}
        {/* MODAL */}{" "}
        <div
          className="relative w-full max-w-[420px] rounded-[24px] overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, #fff8fc 100%)",
            border: "1px solid rgba(244,114,182,0.12)",
            boxShadow: "0 20px 60px rgba(223,14,119,0.16)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {" "}
          {/* TOP GLOW */}{" "}
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-r from-pink-100 via-rose-50 to-pink-100 opacity-70" />{" "}
          <div className="relative px-5 py-5">
            {" "}
            {/* CLOSE */}{" "}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center bg-white shadow-sm hover:scale-105 transition-all"
            >
              {" "}
              <X className="w-4 h-4 text-gray-500" />{" "}
            </button>{" "}
            {/* HEADER */}{" "}
            <div className="mb-5">
              {" "}
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-pink-50 border border-pink-100 text-[#DF0E77] text-[10px] font-bold tracking-wider uppercase">
                {" "}
                <span className="w-1.5 h-1.5 rounded-full bg-[#DF0E77] animate-pulse" />{" "}
                Premium Support{" "}
              </div>{" "}
              <h2 className="text-[24px] font-bold text-gray-900 mt-3 leading-tight">
                {" "}
                Get Free Quotes{" "}
              </h2>{" "}
              <p className="text-gray-500 text-xs mt-1">
                {" "}
                Connect with verified vendors instantly{" "}
              </p>{" "}
            </div>{" "}
            {/* FORM */}{" "}
            <form onSubmit={handleSubmit} className="space-y-3">
              {" "}
              {/* NAME */}{" "}
              <div className="relative">
                {" "}
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />{" "}
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-pink-100 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
                />{" "}
              </div>{" "}
              {/* CONTACT */}{" "}
              <div className="relative">
                {" "}
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />{" "}
                <input
                  type="text"
                  name="contact"
                  placeholder="Mobile Number *"
                  value={formData.contact}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setFormData((prev) => ({ ...prev, contact: value }));
                  }}
                  maxLength={10}
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-pink-100 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
                />{" "}
              </div>{" "}
              {/* EMAIL */}{" "}
              <div className="relative">
                {" "}
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />{" "}
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-pink-100 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
                />{" "}
              </div>{" "}
              {/* REQUIREMENT */}{" "}
              <div className="relative">
                {" "}
                <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-pink-400" />{" "}
                <textarea
                  name="requirementDetails"
                  placeholder="Requirement Details *"
                  value={formData.requirementDetails}
                  onChange={handleChange}
                  rows={3}
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-pink-100 text-sm text-gray-900 placeholder-gray-400 outline-none resize-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
                />{" "}
              </div>{" "}
              {/* ADDRESS */}{" "}
              <input
                type="text"
                name="address"
                placeholder="Address (Optional)"
                value={formData.address}
                onChange={handleChange}
                className="w-full h-11 px-4 rounded-xl bg-white border border-pink-100 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
              />{" "}
              {/* BUDGET */}{" "}
              <select
                name="eventBudget"
                value={formData.eventBudget}
                onChange={handleChange}
                required
                className="w-full h-11 px-4 rounded-xl bg-white border border-pink-100 text-sm text-gray-700 outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100 transition-all"
              >
                {" "}
                <option value="">Budget Range *</option>{" "}
                <option value="0-5000"> ₹0 – ₹5,000 </option>{" "}
                <option value="5000-10000"> ₹5,000 – ₹10,000 </option>{" "}
                <option value="10000-25000"> ₹10,000 – ₹25,000 </option>{" "}
                <option value="25000-50000"> ₹25,000 – ₹50,000 </option>{" "}
                <option value="50000-100000"> ₹50,000 – ₹1 Lac </option>{" "}
                <option value="100000+"> ₹1 Lac & Above </option>{" "}
              </select>{" "}
              {/* BUTTON */}{" "}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                style={{
                  background:
                    "linear-gradient(135deg, #DF0E77 0%, #BE1572 100%)",
                  boxShadow: "0 10px 25px rgba(223,14,119,0.22)",
                }}
              >
                {" "}
                {loading ? (
                  <>
                    {" "}
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />{" "}
                    Submitting...{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    <Send className="w-4 h-4" /> Get Free Quotes{" "}
                  </>
                )}{" "}
              </button>{" "}
              {/* TRUST */}{" "}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500 pt-1">
                {" "}
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" /> Your
                details are safe & private{" "}
              </div>{" "}
            </form>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      {/* OTP DIALOG */}{" "}
      {showOtpDialog && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {" "}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowOtpDialog(false)}
          />{" "}
          <div className="relative bg-white rounded-3xl p-7 w-full max-w-sm shadow-2xl">
            {" "}
            <div className="text-center">
              {" "}
              <div className="w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-4">
                {" "}
                <ShieldCheck className="w-7 h-7 text-[#DF0E77]" />{" "}
              </div>{" "}
              <h3 className="text-xl font-bold text-gray-900"> Verify OTP </h3>{" "}
              <p className="text-sm text-gray-500 mt-2 mb-6">
                {" "}
                Enter OTP sent to{" "}
                <span className="font-semibold text-gray-800">
                  {" "}
                  {otpPhoneNumber}{" "}
                </span>{" "}
              </p>{" "}
              <div
                className="flex justify-center gap-2 mb-5"
                onPaste={handleOtpPaste}
              >
                {" "}
                {otpValues.map((value, index) => (
                  <input
                    key={index}
                    ref={inputRefs[index]}
                    type="text"
                    maxLength={1}
                    value={value}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(index, e)}
                    className="w-11 h-12 rounded-xl border border-pink-100 text-center font-bold text-lg outline-none focus:border-[#DF0E77] focus:ring-4 focus:ring-pink-100"
                  />
                ))}{" "}
              </div>{" "}
              {otpTimer > 0 ? (
                <p className="text-sm text-gray-500 mb-5">
                  {" "}
                  Resend in{" "}
                  <span className="text-[#DF0E77] font-semibold">
                    {" "}
                    {otpTimer}s{" "}
                  </span>{" "}
                </p>
              ) : (
                <button
                  onClick={handleResendOTP}
                  className="text-sm text-[#DF0E77] font-semibold mb-5"
                >
                  {" "}
                  Resend OTP{" "}
                </button>
              )}{" "}
              <button
                onClick={handleOtpSubmit}
                disabled={otpLoading || otpValues.join("").length !== 6}
                className="w-full h-12 rounded-xl text-white font-semibold"
                style={{
                  background:
                    "linear-gradient(135deg, #DF0E77 0%, #BE1572 100%)",
                }}
              >
                {" "}
                {otpLoading ? "Verifying..." : "Verify OTP"}{" "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>
      )}{" "}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />{" "}
    </>
  );
};

// ─── Hero Component ───────────────────────────────────────────────────────────
const Hero = ({ homeData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const backgroundImage = homeData?.basicInfo?.bannerImage;

  const backgroundStyle = backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    : {
        background:
          "radial-gradient(ellipse 80% 60% at 60% 110%, rgba(180,10,60,0.35) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 80% 90%, rgba(120,5,40,0.2) 0%, transparent 60%), #0a0a0a",
      };

  const getDynamicTitle = () => {
    if (homeData?.basicInfo?.h1Description)
      return homeData.basicInfo.h1Description;
    return "Celebrate Moments, Create Memories!!";
  };

  const getDynamicDescription = () => {
    if (homeData?.basicInfo?.pageTitle) return homeData.basicInfo.pageTitle;
    if (homeData?.seo?.metaDescription) return homeData.seo.metaDescription;
    return "Start planning your event with confidence with our trusted vendors";
  };

  return (
    <>
      <LeadFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <div
        className="relative w-full min-h-[70vh] flex items-center justify-center px-6 py-16 overflow-hidden"
        style={backgroundStyle}
      >
        {/* Subtle noise grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "200px",
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(223,14,119,0.10)",
                border: "1px solid rgba(223,14,119,0.22)",
                color: "#DF0E77",
                backdropFilter: "blur(8px)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#DF0E77] animate-pulse" />
              Trusted Event Vendors
            </div>
          </div>

          {/* Main Headline */}
          <h1
            className="font-bold text-white leading-[1.08] tracking-tight mb-6"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.75rem)",
              textShadow: "0 2px 40px rgba(0,0,0,0.4)",
            }}
          >
            {getDynamicDescription()}
          </h1>

          {/* Subtitle */}
          <p
            className="mx-auto mb-7 leading-relaxed"
            style={{
              fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
              color: "rgba(255,255,255,0.55)",
              maxWidth: "540px",
            }}
          >
            {getDynamicTitle()}
          </p>

          {/* CTA Button — "Let's Connect" style from reference */}
          <div className="flex justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="group relative inline-flex items-center gap-3 font-semibold text-white transition-all duration-300"
              style={{
                fontSize: "0.9375rem",
                padding: "14px 28px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.18)",
                backdropFilter: "blur(12px)",
                boxShadow:
                  "0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.13)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.28)";
                e.currentTarget.style.boxShadow =
                  "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                e.currentTarget.style.boxShadow =
                  "0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)";
              }}
            >
              <span>Let &apos; Connect</span>
              {/* Arrow icon in a circle — matches reference design */}
              <span
  className="relative flex items-center justify-center w-7 h-7 rounded-full overflow-hidden"
  style={{
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.15)",
  }}
>
  {/* Current Arrow */}
  <span className="absolute rotate-[-13deg] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[180%] group-hover:-translate-y-[180%]">
    <ArrowUpRight className="w-4 h-4" />
  </span>

  {/* Incoming Arrow */}
  <span className="absolute rotate-[-13deg] translate-x-[-180%] translate-y-[180%] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0">
    <ArrowUpRight className="w-4 h-4" />
  </span>
</span>
            </button>
          </div>

          {/* Trust indicators */}
          <div
            className="flex items-center justify-center gap-6 mt-8 flex-wrap"
            style={{ color: "rgba(255,255,255,0.28)", fontSize: "0.75rem" }}
          >
            {[
              "500+ Verified Vendors",
              "Trusted by 10,000+ Couples",
              "4.9★ Average Rating",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span
                  className="w-1 h-1 rounded-full"
                  style={{ background: "rgba(223,14,119,0.6)" }}
                />
                <span className="font-medium tracking-wide">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
