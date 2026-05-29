
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from 'next/navigation';
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Star, Phone, Camera, Video, Image, Users, Flower2, Brush, Utensils,
  ChevronLeft, ChevronRight, Crown, X, MapPin, ArrowRight, Check, Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  apiCreatePublicLead, apiSendOTP, apiResendOTP, apiVerifyOTP,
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
 
const serviceListIcons = {
  Photography: Camera,
  "Drone and wall": Users,
  "Traditional photo and video": Video,
  "Editing and Album Design": Image,
  "Flower Decoration": Flower2,
  "Baloon Decoration": Flower2,
  "Customized Themes and Banner": Flower2,
  "Magic Show": Sparkles,
  "Bridal Makeup and Makeover": Brush,
  "Party and fashion": Brush,
  "Maybelline,Lakme,MAC": Brush,
  "Hair styling and saree draping": Brush,
  "South Meal and north Meal": Utensils,
  "Banana Leaf Catering": Utensils,
  "Live Counters and Food Stations": Utensils,
  "Buffet and Plated Service": Utensils,
};
 
// ─── Auto-scroll image card component ────────────────────────────────────────
const AutoScrollImage = ({ imgs, vendorName, isPremium, sectionId, vendorId, imgIndexes, setImgIndexes }) => {
  const cardRef = useRef(null);
  const timerRef = useRef(null);
  const key = `${sectionId}-${vendorId}`;
  const idx = imgIndexes[key] || 0;
  const multi = imgs.length > 1;
 
  // IntersectionObserver — only scroll when card is visible
  useEffect(() => {
    if (!multi) return;
    const el = cardRef.current;
    if (!el) return;
 
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Card is visible — start auto scroll
          timerRef.current = setInterval(() => {
            setImgIndexes((p) => ({
              ...p,
              [key]: ((p[key] || 0) + 1) % imgs.length,
            }));
          }, 2500);
        } else {
          // Card left viewport — stop
          clearInterval(timerRef.current);
        }
      },
      { threshold: 0.5 }
    );
 
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timerRef.current);
    };
  }, [multi, imgs.length, key]);
 
  const prevImg = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current); // pause auto-scroll on manual nav
    setImgIndexes((p) => ({
      ...p,
      [key]: (p[key] || 0) === 0 ? imgs.length - 1 : (p[key] || 0) - 1,
    }));
  };
 
  const nextImg = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current);
    setImgIndexes((p) => ({
      ...p,
      [key]: ((p[key] || 0) + 1) % imgs.length,
    }));
  };
 
  const curImg = imgs[idx] || "";
 
  return (
    <div
  ref={cardRef}
  className="relative aspect-[4/3] overflow-hidden bg-gray-100"
>
  {imgs?.length > 0 ? (
    <div
      className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        width: `${imgs.length * 100}%`,
        transform: `translateX(-${idx * (100 / imgs.length)}%)`,
      }}
    >
      {imgs.map((img, i) => (
        <div
          key={i}
          className="h-full flex-shrink-0"
          style={{ width: `${100 / imgs.length}%` }}
        >
          <img
            src={img}
            alt={`${vendorName}-${i}`}
            className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      ))}
    </div>
  ) : (
    <div
      style={{ background: placeholderGradient(vendorName) }}
      className="flex h-full w-full items-center justify-center"
    >
      <span className="font-['Playfair_Display'] text-3xl font-bold text-gray-600">
        {vendorName?.charAt(0)}
      </span>
    </div>
  )}

  {isPremium && (
    <div className="absolute left-1.5 top-1.5">
      <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-1.5 py-0.5 text-[8px] font-bold text-white shadow-md backdrop-blur-sm">
        <Crown size={7} fill="white" /> Premium
      </span>
    </div>
  )}

  {multi && (
    <>
      <button
        onClick={prevImg}
        className="absolute left-1 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full  shadow-md transition hover:scale-110"
      >
        <ChevronLeft size={12} />
      </button>

      <button
        onClick={nextImg}
        className="absolute right-1 top-1/2 z-10 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition hover:scale-110"
      >
        <ChevronRight size={12} />
      </button>

      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
        {imgs.map((_, di) => (
          <span
            key={di}
            className={`block rounded-full transition-all duration-500 ${
              di === idx
                ? "h-1.5 w-4 bg-white"
                : "h-1.5 w-1.5 bg-white/50"
            }`}
          />
        ))}
      </div>
    </>
  )}
</div>
  );
};
 
// ─── WhatsApp message builder ─────────────────────────────────────────────────
const buildWhatsAppMessage = (vendor, serviceName) => {
  const services = vendor.services?.map((s) => s.text).join(", ") || "N/A";
  return `Hello! 🙏
 
I am interested in the following vendor:
 
*Vendor Details:*
• Studio Name: ${vendor.name}
• Location: ${vendor.eventLocation || "N/A"}
• Service Category: ${serviceName || "N/A"}
• Sub-services: ${services}
• Starting Price: ${vendor.pricing || "N/A"}
• Rating: ${vendor.rating || "N/A"}
 
Please share more details and a customised quote for my event.
 
Thank you!`;
};
 
// ─── Main Component ───────────────────────────────────────────────────────────
const OurFinestServiceVendors = ({ vendorsData, serviceTitle }) => {
  const router = useRouter();
  const [vendorSections, setVendorSections] = useState([]);
  const [imgIndexes, setImgIndexes] = useState({});
  const [showPricing, setShowPricing] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [form, setForm] = useState({
    name: "", contact: "", email: "",
    requirementDetails: "", address: "", eventBudget: "",
  });
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpVals, setOtpVals] = useState(["", "", "", "", "", ""]);
  const [otpPhone, setOtpPhone] = useState("");
  const [otpTimer, setOtpTimer] = useState(0);
  const [canResend, setCanResend] = useState(false);
  const otpRefs = useRef([...Array(6)].map(() => React.createRef()));
 
  useEffect(() => {
    if (otpTimer <= 0) return;
    const id = setInterval(() => {
      setOtpTimer((t) => {
        if (t <= 1) { setCanResend(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [otpTimer]);
 
  useEffect(() => {
    if (!Array.isArray(vendorsData)) return;
    setVendorSections(
      vendorsData.map((g, gi) => ({
        id: g._id || `g${gi}`,
        title: g.title || `Our Finest ${g.selectedService || serviceTitle?.split(" ")[0] || "Vendors"}`,
        selectedService: g.selectedService || serviceTitle?.split(" ")[0] || "General",
        vendors: (g.vendors || []).map((v) => ({
          id: v._id,
          name: v.studioName || "Studio",
          description: v.studioDescription || "",
          eventLocation: v.eventLocation || "",
          pricing: v.pricing || "Contact for pricing",
          rating: v.rating || "0(0)",
          services: (v.services || []).slice(0, 3).map((s) => ({ icon: serviceListIcons[s] || Users, text: s })),
          portfolioImages: v.portfolioImages || [],
          vendorSlug: v.vendorSlug || v._id,
          isPremium: v.isPremium || false,
          phone: v.phone || "9071010096",
        })),
      }))
    );
  }, [vendorsData, serviceTitle]);
 
  const goVendor = (v) => {
    router.push(v.vendorSlug ? `/service/vendor/${v.vendorSlug}` : "/vendor-details");
  };
 
  const openPricing = (e, vendor, svc) => {
    e.stopPropagation();
    setSelectedVendor({ ...vendor, serviceName: svc });
    setShowPricing(true);
  };
 
  const closePricing = () => {
    setShowPricing(false);
    setSelectedVendor(null);
    setForm({ name: "", contact: "", email: "", requirementDetails: "", address: "", eventBudget: "" });
  };
 
  const resetOtp = () => {
    setOtpVals(["", "", "", "", "", ""]);
    setOtpTimer(0);
    setCanResend(false);
    setOtpPhone("");
  };
 
  const handleOtpChange = (i, val) => {
    if (val && !/^\d$/.test(val)) return;
    const next = [...otpVals];
    next[i] = val;
    setOtpVals(next);
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  };
 
  const handleOtpKey = (i, e) => {
    if (e.key === "Backspace" && !otpVals[i] && i > 0) otpRefs.current[i - 1]?.focus();
  };
 
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    const next = [...otpVals];
    digits.split("").forEach((d, i) => { next[i] = d; });
    setOtpVals(next);
    otpRefs.current[Math.min(digits.length, 5)]?.focus();
  };
 
  const sendOtp = async (phone) => {
    setOtpLoading(true);
    try {
      const r = await apiSendOTP(phone);
      if (r?.data?.success) { toast.success("OTP sent!"); setOtpTimer(60); setCanResend(false); }
      else toast.error(r?.data?.message || "Failed to send OTP");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to send OTP");
    } finally { setOtpLoading(false); }
  };
 
  const resendOtp = async () => {
    if (!canResend) return;
    setOtpLoading(true);
    try {
      const r = await apiResendOTP(otpPhone);
      if (r?.data?.success) {
        toast.success("OTP resent!"); setOtpTimer(60); setCanResend(false);
        setOtpVals(["", "", "", "", "", ""]);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else toast.error(r?.data?.message || "Failed");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed");
    } finally { setOtpLoading(false); }
  };
 
  const verifyOtp = async () => {
    const code = otpVals.join("");
    if (code.length !== 6) { toast.error("Enter 6-digit OTP"); return; }
    setOtpLoading(true);
    try {
      const r = await apiVerifyOTP(otpPhone, code);
      if (r?.data?.success) {
        toast.success("Verified!"); setShowOtp(false); resetOtp(); closePricing();
        router.push("/thank-you", {
          state: {
            vendorName: selectedVendor?.name,
            vendorId: selectedVendor?.id,
            serviceName: selectedVendor?.serviceName || serviceTitle,
          },
        });
      } else toast.error(r?.data?.message || "Invalid OTP");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Verification failed");
    } finally { setOtpLoading(false); }
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, contact, email, requirementDetails, eventBudget } = form;
    if (!name.trim()) return toast.error("Please enter your name");
    if (!contact.trim()) return toast.error("Please enter mobile number");
    if (!email.trim()) return toast.error("Please enter email");
    if (!requirementDetails.trim()) return toast.error("Describe your requirements");
    if (!eventBudget) return toast.error("Select event budget");
    if (!/^[6-9]\d{9}$/.test(contact)) return toast.error("Enter valid 10-digit Indian mobile number");
    if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return toast.error("Enter valid email");
    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        contact: contact.trim(),
        email: email.trim().toLowerCase(),
        address: form.address?.trim() || "",
        requirementDetails: requirementDetails.trim(),
        eventBudget,
        vendorId: selectedVendor?.id,
        vendorName: selectedVendor?.name,
        vendorLocation: selectedVendor?.eventLocation,
        vendorPricing: selectedVendor?.pricing,
        vendorRating: selectedVendor?.rating,
        serviceName: selectedVendor?.serviceName,
        subServices: selectedVendor?.services?.map((s) => s.text).join(", "),
        source: "vendor_pricing_request",
      };
      const res = await apiCreatePublicLead(payload);
      if (res?.data?.success) {
        toast.success("Request submitted!");
        setOtpPhone(contact.trim());
        await sendOtp(contact.trim());
        setShowOtp(true);
        setTimeout(() => otpRefs.current[0]?.focus(), 100);
      } else toast.error(res?.data?.message || "Submission failed");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed. Check your connection.");
    } finally { setLoading(false); }
  };
 
  return (
    <div className="min-h-screen bg-[#fafafa] font-['DM_Sans']">
      <div className="mx-auto w-full px-3 pt-5 pb-10 sm:px-4 sm:pt-6">
 
        {vendorSections.map((section) => (
          <div key={section.id} className="mb-10">
 
            {/* Section Header */}
            <div className="mb-4">
              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-pink-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#F83482]">
                <Sparkles size={9} /> {section.selectedService}
              </span>
              <h2 className="font-['Playfair_Display'] text-xl font-bold leading-tight text-[#111118] sm:text-2xl">
                {section.title.split(" ").map((w, i, arr) =>
                  i === arr.length - 1
                    ? <span key={i} className="text-[#F83482]"> {w} </span>
                    : `${w} `
                )}
              </h2>
              <div className="mt-2.5 h-[2px] w-full rounded-full bg-gray-100">
                <div className="h-full w-9 rounded-full bg-[#F83482]" />
              </div>
            </div>
 
            {/* Cards Grid: 2 col mobile, 3 tablet, 4 desktop */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {section.vendors.map((vendor) => {
                const [rNum, rCount] = (vendor.rating + "").split("(");
                const reviewCount = rCount?.replace(")", "") || "0";
 
                return (
                  <div
                    key={vendor.id}
                    onClick={() => goVendor(vendor)}
                    className="cursor-pointer overflow-hidden rounded-xl border border-gray-100 bg-white transition-all duration-200 active:scale-[0.97] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(248,52,130,0.12)]"
                  >
                    {/* Auto-scroll image */}
                    <AutoScrollImage
                      imgs={vendor.portfolioImages}
                      vendorName={vendor.name}
                      isPremium={vendor.isPremium}
                      sectionId={section.id}
                      vendorId={vendor.id}
                      imgIndexes={imgIndexes}
                      setImgIndexes={setImgIndexes}
                    />
 
                    {/* Card Body */}
                    <div className="p-2 sm:p-2.5">
                      {/* Location + Rating */}
                      <div className="mb-1.5 flex items-center justify-between gap-1">
                        <div className="flex min-w-0 items-center gap-0.5">
                          <MapPin size={9} className="shrink-0 text-[#F83482]" />
                          <span className="truncate text-[9px] text-gray-400">{vendor.eventLocation}</span>
                        </div>
                        <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-yellow-200 bg-yellow-50 px-1.5 py-0.5 text-[9px] font-bold text-yellow-800">
                          <Star size={8} fill="#d97706" stroke="none" /> {rNum}
                          <span className="font-normal text-yellow-600">({reviewCount})</span>
                        </div>
                      </div>
 
                      {/* Name */}
                      <h3 className="mb-1 truncate font-['Playfair_Display'] text-[13px] font-bold leading-tight text-[#111118] sm:text-[14px]">
                        {vendor.name}
                      </h3>
 
                      {/* Description */}
                      {vendor.description && (
                        <p className="mb-2 line-clamp-2 text-[10px] leading-relaxed text-gray-400">
                          {vendor.description}
                        </p>
                      )}
 
                      {/* Service Tags */}
                      {vendor.services.length > 0 && (
                        <div className="mb-2 flex flex-wrap gap-1">
                          {vendor.services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                              <span key={i} className="inline-flex items-center gap-0.5 rounded-md border border-gray-100 bg-gray-50 px-1.5 py-0.5 text-[8px] text-gray-500">
                                <Icon size={8} /> {s.text}
                              </span>
                            );
                          })}
                        </div>
                      )}
 
                      {/* Pricing */}
                      <div className="mb-2 flex items-center justify-between border-t border-gray-100 pt-2">
                        <span className="text-[9px] text-gray-400">Starting at</span>
                        <span className="text-[11px] font-bold text-[#111118]">{vendor.pricing}</span>
                      </div>
 
                      {/* Action Buttons */}
                      <div className="flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={(e) => openPricing(e, vendor, section.selectedService)}
                          className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#F83482] py-1.5 text-[10px] font-semibold text-white transition hover:opacity-90 active:scale-[0.97] sm:text-[11px]"
                        >
                          Pricing <ArrowRight size={10} />
                        </button>
                        {/* WhatsApp — full vendor details in message */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const msg = buildWhatsAppMessage(vendor, section.selectedService);
                            window.open(`https://wa.me/${vendor.phone || "9071010096"}?text=${encodeURIComponent(msg)}`, "_blank");
                          }}
                          className="flex h-[28px] w-[28px] items-center justify-center rounded-lg border border-gray-100 bg-gray-50"
                        >
                          <FaWhatsapp size={13} className="text-[#25d366]" />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); e.preventDefault(); window.location.href = `tel:${vendor.phone || "9071010096"}`; }}
                          className="flex h-[28px] w-[28px] items-center justify-center rounded-lg border border-gray-100 bg-gray-50"
                        >
                          <Phone size={12} className="text-gray-400" />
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
 
      {/* ── Pricing Modal ── */}
      {showPricing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" onClick={closePricing}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[440px] overflow-y-auto rounded-t-3xl bg-white p-5 md:rounded-2xl"
          >
            <div className="mx-auto mb-4 h-1 w-8 rounded-full bg-gray-200" />
 
            {/* Modal Header */}
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-[#F83482]">Get a Quote</p>
                <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#111118]">Request Pricing</h3>
              </div>
              <button onClick={closePricing} className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
                <X size={14} />
              </button>
            </div>
 
            {/* Vendor Info Card inside Modal */}
            {selectedVendor && (
              <div className="mb-4 flex items-center gap-3 rounded-xl border border-pink-100 bg-pink-50/60 p-3">
                <div
                  style={{ background: placeholderGradient(selectedVendor.name) }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                >
                  <span className="font-['Playfair_Display'] text-base font-bold text-gray-600">
                    {selectedVendor.name?.charAt(0)}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-[#111118]">{selectedVendor.name}</p>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    {selectedVendor.eventLocation && (
                      <span className="flex items-center gap-0.5 text-[10px] text-gray-500">
                        <MapPin size={8} className="text-[#F83482]" /> {selectedVendor.eventLocation}
                      </span>
                    )}
                    {selectedVendor.serviceName && (
                      <span className="rounded-full bg-pink-100 px-2 py-0.5 text-[9px] font-medium text-[#F83482]">
                        {selectedVendor.serviceName}
                      </span>
                    )}
                  </div>
                  {selectedVendor.pricing && (
                    <p className="mt-0.5 text-[10px] text-gray-400">
                      Starting at <span className="font-semibold text-[#111118]">{selectedVendor.pricing}</span>
                    </p>
                  )}
                </div>
              </div>
            )}
 
            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text" placeholder="Full Name" value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] outline-none focus:border-[#F83482]"
              />
              <input
                type="tel" placeholder="Mobile Number" value={form.contact}
                onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 10) setForm((p) => ({ ...p, contact: v })); }}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] outline-none focus:border-[#F83482]"
              />
              <input
                type="email" placeholder="Email Address" value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] outline-none focus:border-[#F83482]"
              />
              <input
                type="text" placeholder="Address (optional)" value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] outline-none focus:border-[#F83482]"
              />
              <textarea
                rows={3} placeholder="Requirement Details" value={form.requirementDetails}
                onChange={(e) => setForm((p) => ({ ...p, requirementDetails: e.target.value }))}
                className="w-full resize-none rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] outline-none focus:border-[#F83482]"
              />
              <select
                value={form.eventBudget}
                onChange={(e) => setForm((p) => ({ ...p, eventBudget: e.target.value }))}
                className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] text-gray-600 outline-none focus:border-[#F83482]"
              >
                <option value="" disabled>Select Event Budget</option>
                <option value="under_50k">Under ₹50,000</option>
                <option value="50k_150k">₹50,000 – ₹1,50,000</option>
                <option value="150k_300k">₹1,50,000 – ₹3,00,000</option>
                <option value="above_300k">Above ₹3,00,000</option>
              </select>
              <button
                type="submit" disabled={loading}
                className="rounded-xl bg-[#F83482] py-2.5 text-[13px] font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Send Request"}
              </button>
            </form>
          </div>
        </div>
      )}
 
      {/* ── OTP Modal ── */}
      {showOtp && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center"
          onClick={() => { setShowOtp(false); resetOtp(); }}
        >
          <div onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-t-3xl bg-white p-5 md:rounded-2xl">
            <div className="mx-auto mb-4 h-1 w-8 rounded-full bg-gray-200" />
            <div className="mb-5 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-50">
                <Phone size={20} className="text-[#F83482]" />
              </div>
              <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#111118]">Verify OTP</h3>
              <p className="mt-1 text-[12px] text-gray-400">
                Code sent to <strong className="text-[#111118]">{otpPhone}</strong>
              </p>
            </div>
 
            <div onPaste={handleOtpPaste} className="mb-4 flex justify-center gap-2">
              {otpVals.map((v, i) => (
                <input
                  key={i} ref={(el) => (otpRefs.current[i] = el)}
                  type="text" maxLength={1} value={v} disabled={otpLoading}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKey(i, e)}
                  className="h-11 w-10 rounded-xl border border-gray-200 text-center text-lg font-bold outline-none focus:border-[#F83482]"
                />
              ))}
            </div>
 
            <button
              onClick={verifyOtp} disabled={otpLoading || otpVals.join("").length !== 6}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#F83482] py-2.5 text-[13px] font-semibold text-white disabled:opacity-50"
            >
              {otpLoading ? "Verifying..." : <><Check size={14} /> Verify</>}
            </button>
 
            <div className="text-center">
              {otpTimer > 0 ? (
                <p className="text-[11px] text-gray-400">
                  Resend in <span className="font-semibold text-[#F83482]">{otpTimer}s</span>
                </p>
              ) : (
                <button onClick={resendOtp} disabled={!canResend || otpLoading}
                  className="text-[11px] font-semibold text-[#F83482] disabled:opacity-40">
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
 
export default OurFinestServiceVendors;