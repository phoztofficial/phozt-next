import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Check, MapPin, Phone, X } from "lucide-react";
import {
  apiCreatePublicLead,
  apiResendOTP,
  apiSendOTP,
  apiVerifyOTP,
} from "../helper/api";

const gradients = [
  "linear-gradient(135deg,#fce4ec,#f8bbd9)",
  "linear-gradient(135deg,#e8f5e9,#c8e6c9)",
  "linear-gradient(135deg,#ede7f6,#d1c4e9)",
  "linear-gradient(135deg,#e3f2fd,#bbdefb)",
  "linear-gradient(135deg,#fff8e1,#ffecb3)",
];

const placeholderGradient = (name = "") => {
  const h = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return gradients[h % gradients.length];
};

const fieldClass =
  "w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-[16px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal outline-none transition-all focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100";

const ServiceVendorPricingModal = ({ show, vendor, onClose, serviceTitle }) => {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    contact: "",
    email: "",
    requirementDetails: "",
    address: "",
    eventBudget: "",
  });
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpVals, setOtpVals] = useState(["", "", "", "", "", ""]);
  const [otpPhone, setOtpPhone] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const otpRefs = useRef([]);

  useEffect(() => {
    if (!show) {
      setForm({ name: "", contact: "", email: "", requirementDetails: "", address: "", eventBudget: "" });
      setShowOtp(false);
      setOtpVals(["", "", "", "", "", ""]);
      setOtpTimer(0);
      setCanResend(false);
      setOtpPhone("");
    }
  }, [show]);

  useEffect(() => {
    if (otpTimer <= 0) return;
    const id = setInterval(() => {
      setOtpTimer((t) => {
        if (t <= 1) {
          setCanResend(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [otpTimer]);

  if (!show || !vendor) return null;

  const resetOtp = () => {
    setOtpVals(["", "", "", "", "", ""]);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhone("");
  };

  const sendOtp = async (phone) => {
    setOtpLoading(true);
    try {
      const r = await apiSendOTP(phone);
      if (r?.data?.success) {
        toast.success("OTP sent!");
        setOtpTimer(60);
        setCanResend(false);
      } else {
        toast.error(r?.data?.message || "Failed to send OTP");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send OTP");
    } finally {
      setOtpLoading(false);
    }
  };

  const resendOtp = async () => {
    if (!canResend) return;
    setOtpLoading(true);
    try {
      const r = await apiResendOTP(otpPhone);
      if (r?.data?.success) {
        toast.success("OTP resent!");
        setOtpTimer(60);
        setCanResend(false);
        setOtpVals(["", "", "", "", "", ""]);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else {
        toast.error(r?.data?.message || "Failed");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed");
    } finally {
      setOtpLoading(false);
    }
  };

  const verifyOtp = async () => {
    const code = otpVals.join("");
    if (code.length !== 6) {
      toast.error("Enter 6-digit OTP");
      return;
    }
    setOtpLoading(true);
    try {
      const r = await apiVerifyOTP(otpPhone, code);
      if (r?.data?.success) {
        toast.success("Verified!");
        setShowOtp(false);
        resetOtp();
        onClose();
        router.push("/thank-you", {
          state: { vendorName: vendor?.name, vendorId: vendor?.id, serviceName: vendor?.serviceName || serviceTitle },
        });
      } else {
        toast.error(r?.data?.message || "Invalid OTP");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Verification failed");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleOtpChange = (i, val) => {
    if (val && !/^\d$/.test(val)) return;
    const next = [...otpVals];
    next[i] = val;
    setOtpVals(next);
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    const next = [...otpVals];
    digits.split("").forEach((d, i) => {
      next[i] = d;
    });
    setOtpVals(next);
    otpRefs.current[Math.min(digits.length, 5)]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, contact, email, requirementDetails, eventBudget } = form;
    if (!name.trim()) return toast.error("Please enter your name");
    if (!contact.trim()) return toast.error("Please enter WhatsApp number");
    if (!/^[6-9]\d{9}$/.test(contact)) return toast.error("Enter valid 10-digit Indian WhatsApp number");
    if (email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return toast.error("Enter valid email");

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        contact: contact.trim(),
        email: email.trim().toLowerCase(),
        address: form.address?.trim() || "",
        requirementDetails: requirementDetails?.trim() || "",
        eventBudget: eventBudget || "",
        vendorId: vendor?.id,
        vendorName: vendor?.name,
        vendorLocation: vendor?.eventLocation,
        vendorPricing: vendor?.pricing,
        vendorRating: vendor?.rating,
        serviceName: vendor?.serviceName,
        subServices: vendor?.services?.map((s) => s.text).join(", "),
        source: "vendor_pricing_request",
      };
      const res = await apiCreatePublicLead(payload);
      if (res?.data?.success) {
        toast.success("Request submitted!");
        setOtpPhone(contact.trim());
        await sendOtp(contact.trim());
        setShowOtp(true);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else {
        toast.error(res?.data?.message || "Submission failed");
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" onClick={onClose}>
        <div
          onClick={(e) => e.stopPropagation()}
          className="max-h-[92vh] w-full max-w-[460px] overflow-y-auto bg-white px-5 pb-8 pt-4 md:rounded-3xl"
          style={{ borderRadius: "24px 24px 0 0" }}
        >
          <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-200" />

          <div className="mb-5 flex items-start justify-between">
            <div>
              <p className="mb-1 text-[12px] font-bold uppercase tracking-widest text-[#F83482]">Get a Quote</p>
              <h3 className="text-[24px] font-bold text-gray-900">Request Pricing</h3>
            </div>
            <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
              <X size={16} className="text-gray-600" />
            </button>
          </div>

          <div className="mb-5 flex items-center gap-3 rounded-2xl p-4" style={{ background: "#fff5f8", border: "1px solid #fce" }}>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl font-bold text-gray-500" style={{ background: placeholderGradient(vendor.name) }}>
              {vendor.name?.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[16px] font-semibold text-gray-900">{vendor.name}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {vendor.eventLocation && (
                  <span className="flex items-center gap-1 text-[13px] text-gray-500">
                    <MapPin size={11} className="text-[#F83482]" /> {vendor.eventLocation}
                  </span>
                )}
                {vendor.serviceName && (
                  <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-[12px] font-semibold text-[#F83482]">
                    {vendor.serviceName}
                  </span>
                )}
              </div>
              {vendor.pricing && (
                <p className="mt-1 text-[13px] text-gray-400">
                  Starting at <span className="text-[16px] font-bold text-gray-900">{vendor.pricing}</span>
                </p>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className={fieldClass} />
            <input type="tel" placeholder="WhatsApp Number" value={form.contact} onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 10) setForm((p) => ({ ...p, contact: v })); }} className={fieldClass} />
            <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={fieldClass} />
            <input type="text" placeholder="Address" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} className={fieldClass} />
            <textarea rows={3} placeholder="Describe your requirements..." value={form.requirementDetails} onChange={(e) => setForm((p) => ({ ...p, requirementDetails: e.target.value }))} className={fieldClass + " resize-none"} />
            <select value={form.eventBudget} onChange={(e) => setForm((p) => ({ ...p, eventBudget: e.target.value }))} className={fieldClass + " appearance-none cursor-pointer"}>
              <option value="" disabled>Select Event Budget</option>
              <option value="below_5k">Below &#8377;5,000</option>
              <option value="5k_10k">&#8377;5,000 - &#8377;10,000</option>
              <option value="10k_300k">&#8377;10,000 - &#8377;25,000</option>
              <option value="25k_50k">&#8377;25,000 - &#8377;50,000</option>
              <option value="50k_100k">&#8377;50,000 - &#8377;1,00,000</option>
              <option value="above_100k">Above &#8377;1,00,000</option>
            </select>
            <button type="submit" disabled={loading} className="mt-1 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-60">
              {loading ? "Submitting..." : "Send Request ->"}
            </button>
          </form>
        </div>
      </div>

      {showOtp && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" onClick={() => { setShowOtp(false); resetOtp(); }}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[460px] bg-white px-5 pb-8 pt-4 md:rounded-3xl" style={{ borderRadius: "24px 24px 0 0" }}>
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-200" />
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-50">
                <Phone size={26} className="text-[#F83482]" />
              </div>
              <h3 className="text-[24px] font-bold text-gray-900">Verify OTP</h3>
              <p className="mt-1.5 text-[15px] text-gray-500">
                Code sent to <strong className="text-gray-900">+91 {otpPhone}</strong>
              </p>
            </div>

            <div onPaste={handleOtpPaste} className="mb-6 flex justify-center gap-2">
              {otpVals.map((v, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRefs.current[i] = el)}
                  type="text"
                  maxLength={1}
                  value={v}
                  disabled={otpLoading}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Backspace" && !otpVals[i] && i > 0) otpRefs.current[i - 1]?.focus();
                  }}
                  className="h-[54px] w-[46px] rounded-2xl border-2 border-gray-200 bg-gray-50 text-center text-[20px] font-bold text-gray-900 outline-none transition focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100 disabled:opacity-50"
                />
              ))}
            </div>

            <button onClick={verifyOtp} disabled={otpLoading || otpVals.join("").length !== 6} className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 disabled:opacity-50">
              {otpLoading ? "Verifying..." : <><Check size={16} /> Verify & Continue</>}
            </button>

            <div className="text-center">
              {otpTimer > 0 ? (
                <p className="text-[14px] text-gray-400">Resend in <span className="font-bold text-[#F83482]">{otpTimer}s</span></p>
              ) : (
                <button onClick={resendOtp} disabled={!canResend || otpLoading} className="text-[14px] font-bold text-[#F83482] disabled:opacity-40 hover:underline">
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ServiceVendorPricingModal;
