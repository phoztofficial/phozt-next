"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, Send } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import { useRouter } from "next/navigation";

import {
  apiCreatePublicLead,
  apiSendOTP,
  apiVerifyOTP,
  apiResendOTP,
} from "../helper/api";

import "react-toastify/dist/ReactToastify.css";

const EMPTY_FORM = {
  name: "",
  contact: "",
  email: "",
  address: "",
  requirementDetails: "",
  eventBudget: "",
};

const EMPTY_OTP = ["", "", "", "", "", ""];

const LeadFormModal = ({ isOpen, onClose, prefillService }) => {
  const router = useRouter();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [otpValues, setOtpValues] = useState(EMPTY_OTP);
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

  // Prefill service from search
  useEffect(() => {
    if (isOpen && prefillService) {
      setFormData((prev) => ({
        ...prev,
        requirementDetails:
          prev.requirementDetails || "Looking for: " + prefillService,
      }));
    }
  }, [isOpen, prefillService]);

  // OTP timer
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

  // Lock background scroll while modal is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleOtpChange = (index, value) => {
    if (value && !/^\d+$/.test(value)) return;

    const updated = [...otpValues];
    updated[index] = value;
    setOtpValues(updated);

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

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (pasted) {
      const updated = [...otpValues];
      pasted.split("").forEach((digit, index) => {
        updated[index] = digit;
      });
      setOtpValues(updated);
      inputRefs[Math.min(pasted.length, 5)]?.current?.focus();
    }
  };

  const resetOtpDialog = () => {
    setOtpValues(EMPTY_OTP);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhoneNumber("");
  };

  // Returns true if the OTP was sent
  const handleSendOTP = async (phoneNumber) => {
    try {
      setOtpLoading(true);
      const response = await apiSendOTP(phoneNumber);

      if (!response?.data?.success) {
        toast.error(response?.data?.message || "Failed to send OTP");
        return false;
      }

      toast.success("OTP sent successfully!");
      setOtpTimer(60);
      setCanResend(false);

      if (process.env.NODE_ENV === "development" && response.data.data?.otp) {
        toast.info("Dev OTP: " + response.data.data.otp, { autoClose: 10000 });
      }

      return true;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send OTP");
      return false;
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
        setOtpValues(EMPTY_OTP);

        setTimeout(() => {
          inputRefs[0]?.current?.focus();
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
        setOtpValues(EMPTY_OTP);
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "OTP verification failed"
      );
    } finally {
      setOtpLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^\d{10}$/.test(formData.contact)) {
      toast.error("Please enter valid 10-digit WhatsApp number");
      return;
    }

    setLoading(true);

    // A saved lead counts as success, even if the WhatsApp alert failed
    const onSaved = async (result) => {
      if (result.whatsappSent === false) {
        console.warn("Lead saved, WhatsApp failed:", result.whatsappError);
      }

      const phone = formData.contact;
      toast.success("Query Form Submitted Successfully");
      setFormData(EMPTY_FORM);

      if (await handleSendOTP(phone)) {
        setOtpPhoneNumber(phone);
        setShowOtpDialog(true);
      } else {
        // Enquiry is already saved, so don't keep the customer waiting for an OTP
        onClose();
        router.push("/thank-you");
      }
    };

    try {
      const response = await apiCreatePublicLead({
        ...formData,
        serviceSlug: "home-page",
      });

      if (response?.data?.leadSaved === true) {
        await onSaved(response.data);
      } else {
        toast.error(response?.data?.message || "Submission failed");
      }
    } catch (error) {
      const result = error?.response?.data;

      if (result?.leadSaved === true) {
        await onSaved(result);
      } else {
        console.error("Lead submission error:", error);
        toast.error(result?.message || "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // UI
  // =====================================================

  const field = `
    w-full rounded-lg border border-[#A8843F]/70 bg-[#FFFCF5]
    px-4 text-sm sm:text-base text-black placeholder:text-black/60
    outline-none transition [color-scheme:light]
    focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C]/60
  `;
  const input = `${field} h-11 sm:h-12`;

  const goldButton = `
    w-full h-11 sm:h-12 rounded-lg
    bg-gradient-to-r from-[#A8843F] via-[#E6CC8A] to-[#A8843F]
    text-black text-sm sm:text-base font-semibold tracking-wide
    flex items-center justify-center gap-2
    transition hover:brightness-110 disabled:opacity-60
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black
  `;

  const panel = `
    w-full rounded-2xl sm:rounded-3xl bg-[#F7F1E3]
    border border-[#A8843F]/70
    shadow-[0_25px_80px_-10px_rgba(201,164,92,0.25)]
  `;

  return createPortal(
    <>
      {/* LEAD FORM MODAL */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-4"
        onClick={onClose}
      >
        <div
          className={`${panel} relative max-w-sm sm:max-w-md max-h-[85vh] sm:max-h-[90vh] overflow-y-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-5 pt-6 pb-4 sm:px-7 sm:pt-8 text-center border-b border-[#A8843F]/70">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 h-8 w-8 rounded-full border border-[#A8843F]/70 text-black hover:bg-[#C9A45C]/15 flex items-center justify-center"
            >
              <X size={16} />
            </button>

            <h2 className="font-serif text-2xl sm:text-3xl text-black px-6">
              Get Free Quotes
            </h2>
            <p className="text-xs sm:text-sm mt-2 text-black">
              Tell us your requirements. Our experts will contact you.
            </p>
          </div>

          <div className="p-5 sm:p-7">
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <input
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                required
                className={input}
              />

              <input
                name="contact"
                type="tel"
                inputMode="numeric"
                placeholder="WhatsApp Number *"
                value={formData.contact}
                maxLength={10}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    contact: e.target.value.replace(/\D/g, ""),
                  }))
                }
                required
                className={input}
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className={input}
              />

              <textarea
                name="requirementDetails"
                placeholder="Requirement Details"
                value={formData.requirementDetails}
                onChange={handleChange}
                rows={2}
                className={`${field} py-3 resize-none`}
              />

              <input
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                className={input}
              />

              <select
                name="eventBudget"
                value={formData.eventBudget}
                onChange={handleChange}
                className={input}
              >
                <option value="">Select Budget Range</option>
                <option value="0-5000">₹0 - ₹5,000</option>
                <option value="50000-100000">₹50,000 - ₹1 Lac</option>
                <option value="100000-500000">₹1 Lac - ₹5 Lac</option>
                <option value="500000+">₹5 Lac+</option>
              </select>

              <button type="submit" disabled={loading} className={goldButton}>
                {loading ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send size={16} />
                    Get Free Quotes
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* OTP MODAL */}
      {showOtpDialog && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className={`${panel} max-w-xs sm:max-w-sm p-5 sm:p-7`}>
            <h3 className="font-serif text-2xl sm:text-3xl text-center text-black">
              Verify OTP
            </h3>
            <p className="text-center text-xs sm:text-sm text-black mt-2">
              OTP sent to {otpPhoneNumber}
            </p>

            <div
              className="flex justify-center gap-1.5 sm:gap-2 mt-5 sm:mt-6"
              onPaste={handleOtpPaste}
            >
              {otpValues.map((value, index) => (
                <input
                  key={index}
                  ref={inputRefs[index]}
                  value={value}
                  maxLength={1}
                  inputMode="numeric"
                  aria-label={`OTP digit ${index + 1}`}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  className="w-9 h-11 sm:w-11 sm:h-12 rounded-lg border border-[#A8843F]/70 bg-[#FFFCF5] text-center text-black text-lg font-semibold outline-none focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C]/60"
                />
              ))}
            </div>

            <button
              onClick={handleOtpSubmit}
              disabled={otpLoading}
              className={`${goldButton} mt-5 sm:mt-6`}
            >
              {otpLoading ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              disabled={!canResend || otpLoading}
              onClick={handleResendOTP}
              className="mt-4 w-full text-sm text-black disabled:opacity-50"
            >
              {canResend ? "Resend OTP" : `Resend OTP in ${otpTimer}s`}
            </button>
          </div>
        </div>
      )}

      <ToastContainer theme="light" />
    </>,
    document.body
  );
};

export default LeadFormModal;