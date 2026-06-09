import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
  Star, Phone, Camera, Video, Image, Users, Flower2, Brush, Utensils,
  ChevronLeft, ChevronRight, Crown, X, MapPin, ArrowRight, Check, Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import {
  apiCreatePublicLead, apiSendOTP, apiResendOTP, apiVerifyOTP,
} from "../helper/api";
import { optimizedImageUrl } from "../utils/optimizedImage";
 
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
 
// ─── Auto-scroll image card ───────────────────────────────────────────────────
const AutoScrollImage = ({ imgs, vendorName, isPremium, sectionId, vendorId, imgIndexes, setImgIndexes }) => {
  const cardRef = useRef(null);
  const timerRef = useRef(null);
  const key = `${sectionId}-${vendorId}`;
  const idx = imgIndexes[key] || 0;
  const multi = imgs.length > 1;
 
  useEffect(() => {
    if (!multi) return;
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timerRef.current = setInterval(() => {
            setImgIndexes((p) => ({ ...p, [key]: ((p[key] || 0) + 1) % imgs.length }));
          }, 2500);
        } else {
          clearInterval(timerRef.current);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => { observer.disconnect(); clearInterval(timerRef.current); };
  }, [multi, imgs.length, key]);
 
  const prevImg = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current);
    setImgIndexes((p) => ({ ...p, [key]: (p[key] || 0) === 0 ? imgs.length - 1 : (p[key] || 0) - 1 }));
  };
 
  const nextImg = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current);
    setImgIndexes((p) => ({ ...p, [key]: ((p[key] || 0) + 1) % imgs.length }));
  };
 
  return (
    <div ref={cardRef} className="relative w-full overflow-hidden bg-gray-100" style={{ aspectRatio: "4/3" }}>
      {imgs?.length > 0 ? (
        <>
          <div
            className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${imgs.length * 100}%`, transform: `translateX(-${idx * (100 / imgs.length)}%)` }}
          >
            {imgs.map((img, i) => (
              <div key={i} className="h-full flex-shrink-0" style={{ width: `${100 / imgs.length}%` }}>
                <img src={img} alt={`${vendorName}-${i}`} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
          {/* bottom gradient for overlay readability */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 55%)" }} />
        </>
      ) : (
        <div style={{ background: placeholderGradient(vendorName) }} className="flex h-full w-full items-center justify-center">
          <span className="text-5xl font-bold text-gray-500">{vendorName?.charAt(0)}</span>
        </div>
      )}
 
      {/* Premium badge — top left, only if premium */}
      {isPremium && (
        <div className="absolute left-3 top-3 z-10">
          <span className="inline-flex items-center gap-1 rounded-md bg-white/95 px-2.5 py-1 text-[12px] font-bold shadow-sm" style={{ color: "#b8860b" }}>
            <Crown size={11} fill="#d4a017" stroke="none" /> Premium
          </span>
        </div>
      )}
 
      {/* Nav arrows */}
      {multi && (
        <>
          <button onClick={prevImg} className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow transition hover:scale-110">
            <ChevronLeft size={16} className="text-gray-700" />
          </button>
          <button onClick={nextImg} className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow transition hover:scale-110">
            <ChevronRight size={16} className="text-gray-700" />
          </button>
          <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {imgs.map((_, di) => (
              <span key={di} className={`block rounded-full transition-all duration-500 ${di === idx ? "h-1.5 w-4 bg-white" : "h-1.5 w-1.5 bg-white/50"}`} />
            ))}
          </div>
        </>
      )}
 
      {/* Rating pill — bottom left, overlaid on image */}
      <div className="absolute bottom-3 left-3 z-10">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1.5 text-[14px] font-bold text-gray-900 shadow-sm">
          <Star size={13} fill="#f5a623" stroke="none" />
          {/* rNum and reviewCount passed via props not available here — rendered in parent */}
        </span>
      </div>
    </div>
  );
};
 
// ─── WhatsApp message ─────────────────────────────────────────────────────────
const buildWhatsAppMessage = (vendor, serviceName) => {
  const services = vendor.services?.map((s) => s.text).join(", ") || "N/A";
  return `Hello! 🙏\n\nI am interested in the following vendor:\n\n*Vendor Details:*\n• Studio Name: ${vendor.name}\n• Location: ${vendor.eventLocation || "N/A"}\n• Service Category: ${serviceName || "N/A"}\n• Sub-services: ${services}\n• Starting Price: ${vendor.pricing || "N/A"}\n• Rating: ${vendor.rating || "N/A"}\n\nPlease share more details and a customised quote for my event.\n\nThank you!`;
};
 
const fieldClass =
  "w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-[16px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal outline-none transition-all focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100";
 
// ─── Main Component ───────────────────────────────────────────────────────────
const OurFinestServiceVendors = ({ vendorsData, serviceTitle, basicInfo }) => {
  const router = useRouter();
  const [vendorSections, setVendorSections] = useState([]);
  const [imgIndexes, setImgIndexes] = useState({});
  const [showPricing, setShowPricing] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [form, setForm] = useState({ name: "", contact: "", email: "", requirementDetails: "", address: "", eventBudget: "" });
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
      setOtpTimer((t) => { if (t <= 1) { setCanResend(true); return 0; } return t - 1; });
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
          phone: v.phone || "9148721299",
        })),
      }))
    );
  }, [vendorsData, serviceTitle]);
 
  const goVendor = (v) => router.push(v.vendorSlug ? `/service/vendor/${v.vendorSlug}` : "/vendor-details");
 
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
 
  const resetOtp = () => { setOtpVals(["", "", "", "", "", ""]); setOtpTimer(0); setCanResend(false); setOtpPhone(""); };
 
  const handleOtpChange = (i, val) => {
    if (val && !/^\d$/.test(val)) return;
    const next = [...otpVals]; next[i] = val; setOtpVals(next);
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
    } catch (err) { toast.error(err?.response?.data?.message || "Failed to send OTP"); }
    finally { setOtpLoading(false); }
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
    } catch (err) { toast.error(err?.response?.data?.message || "Failed"); }
    finally { setOtpLoading(false); }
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
          state: { vendorName: selectedVendor?.name, vendorId: selectedVendor?.id, serviceName: selectedVendor?.serviceName || serviceTitle },
        });
      } else toast.error(r?.data?.message || "Invalid OTP");
    } catch (err) { toast.error(err?.response?.data?.message || "Verification failed"); }
    finally { setOtpLoading(false); }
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
        name: name.trim(), contact: contact.trim(), email: email.trim().toLowerCase(),
        address: form.address?.trim() || "", requirementDetails: requirementDetails?.trim() || "", eventBudget: eventBudget || "",
        vendorId: selectedVendor?.id, vendorName: selectedVendor?.name,
        vendorLocation: selectedVendor?.eventLocation, vendorPricing: selectedVendor?.pricing,
        vendorRating: selectedVendor?.rating, serviceName: selectedVendor?.serviceName,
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
    } catch (err) { toast.error(err?.response?.data?.message || "Failed. Check your connection."); }
    finally { setLoading(false); }
  };
 
  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <div className="mx-auto w-full px-4 pt-0 lg:pt-6 pb-14 sm:px-5">
 
        {vendorSections.map((section, sectionIndex) => (
          <div
            key={section.id}
            className="mb-12"
            style={{ contentVisibility: "auto", containIntrinsicSize: "0 720px" }}
          >
 
            {/* ── Section Header ── */}
            <div className="mb-6">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1.5 text-[12px] font-bold uppercase tracking-widest text-[#F83482]">
                <Sparkles size={10} /> {section.selectedService}
              </span>
              <div className="lg:hidden px-4 pt-3 pb-2">
  <h1 className="text-2xl font-bold leading-tight text-gray-900">
    {basicInfo?.pageTitle}
  </h1>
</div>
              <h2 className="text-[28px] font-bold leading-snug hidden lg:block text-gray-900 sm:text-[32px]">
                {section.title.split(" ").map((w, i, arr) =>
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
 
            {/* ── Cards: 1 col mobile, 2 col sm, 3 col lg ── */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.vendors.map((vendor, vendorIndex) => {
                const parts = (vendor.rating + "").split("(");
                const rNum = parts[0]?.trim() || "0";
                const reviewCount = parts[1]?.replace(")", "") || "0";
 
                return (
                  <div
                    key={vendor.id}
                    onClick={() => goVendor(vendor)}
                    className="cursor-pointer overflow-hidden rounded-2xl bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(248,52,130,0.13)]"
                    style={{ border: "1px solid #f0f0f0" }}
                  >
                    {/* Image block with overlay rating */}
                    <div className="relative w-full overflow-hidden bg-gray-100" style={{ aspectRatio: "4/3" }}>
                      {vendor.portfolioImages?.length > 0 ? (
                        <>
                          <ImageSlider
                            imgs={vendor.portfolioImages}
                            vendorName={vendor.name}
                            sectionId={section.id}
                            vendorId={vendor.id}
                            imgIndexes={imgIndexes}
                            setImgIndexes={setImgIndexes}
                            priority={sectionIndex === 0 && vendorIndex === 0}
                          />
                          {/* bottom fade */}
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.52) 0%, transparent 52%)" }}
                          />
                        </>
                      ) : (
                        <div style={{ background: placeholderGradient(vendor.name) }} className="flex h-full w-full items-center justify-center">
                          <span className="text-5xl font-bold text-gray-400">{vendor.name?.charAt(0)}</span>
                        </div>
                      )}
 
                      {/* Premium — top left, only if premium */}
                      {vendor.isPremium && (
                        <div className="absolute left-3 top-3 z-10">
                          <span
                            className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[12px] font-bold"
                            style={{ background: "rgba(255,255,255,0.95)", color: "#a07010" }}
                          >
                            <Crown size={11} fill="#c9920a" stroke="none" /> Premium
                          </span>
                        </div>
                      )}
 
                      {/* Rating — bottom left, overlaid */}
                      <div className="absolute bottom-3 left-3 z-10">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/92 px-2.5 py-1.5 text-[14px] font-bold text-gray-900 shadow-sm backdrop-blur-sm">
                          <Star size={13} fill="#f5a623" stroke="none" />
                          {rNum}
                          <span className="text-[13px] font-normal text-gray-500">({reviewCount})</span>
                        </span>
                      </div>
                    </div>
 
                    {/* Card body */}
                    <div className="p-4">
 
                      {/* Location */}
                      <div className="mb-2 flex items-center gap-1.5">
                        <MapPin size={13} className="shrink-0 text-[#F83482]" />
                        <span className="text-[14px] text-gray-500">{vendor.eventLocation}</span>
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
                          {vendor.services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                              <span key={i} className="inline-flex items-center gap-1 rounded-lg bg-gray-50 px-2.5 py-1 text-[13px] font-medium text-gray-600" style={{ border: "1px solid #ececec" }}>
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
                        <p className="text-[14px] font-bold text-gray-900">
                          {vendor.pricing}
                        </p>
                      </div>
 
                      {/* Buttons */}
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={(e) => openPricing(e, vendor, section.selectedService)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F83482] py-3 text-[15px] font-semibold text-white transition hover:opacity-90 active:scale-[0.97]"
                        >
                          Get Pricing <ArrowRight size={15} />
                        </button>
 
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const msg = buildWhatsAppMessage(vendor, section.selectedService);
                            window.open(`https://wa.me/${vendor.phone || "9148721299"}?text=${encodeURIComponent(msg)}`, "_blank");
                          }}
                          className="flex h-[46px] w-[46px] items-center justify-center rounded-xl transition hover:bg-green-50 active:scale-95"
                          style={{ border: "1px solid #ececec", background: "#fafafa" }}
                          aria-label="WhatsApp"
                        >
                          <FaWhatsapp size={30} className="text-[#25d366]" />
                        </button>
 
                        <button
                          onClick={(e) => { e.stopPropagation(); window.location.href = `tel:${vendor.phone || "9148721299"}`; }}
                          className="flex h-[46px] w-[46px] items-center justify-center rounded-xl transition hover:bg-pink-50 active:scale-95"
                          style={{ border: "1px solid #ececec", background: "#fafafa" }}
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
 
      {/* ══════════════════════ PRICING MODAL ══════════════════════ */}
      {showPricing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" onClick={closePricing}>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-[460px] overflow-y-auto bg-white px-5 pb-8 pt-4 md:rounded-3xl"
            style={{ borderRadius: "24px 24px 0 0" }}
          >
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-gray-200" />
 
            {/* Modal header */}
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="mb-1 text-[12px] font-bold uppercase tracking-widest text-[#F83482]">Get a Quote</p>
                <h3 className="text-[24px] font-bold text-gray-900">Request Pricing</h3>
              </div>
              <button onClick={closePricing} className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200">
                <X size={16} className="text-gray-600" />
              </button>
            </div>
 
            {/* Vendor info inside modal — fully dynamic */}
            {selectedVendor && (
              <div className="mb-5 flex items-center gap-3 rounded-2xl p-4" style={{ background: "#fff5f8", border: "1px solid #fce" }}>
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
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input type="text" placeholder="Full Name" value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className={fieldClass} />
              <input type="tel" placeholder="WhatsApp Number" value={form.contact}
                onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); if (v.length <= 10) setForm((p) => ({ ...p, contact: v })); }}
                className={fieldClass} />
              <input type="email" placeholder="Email Address" value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                className={fieldClass} />
              <input type="text" placeholder="Address" value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                className={fieldClass} />
              <textarea rows={3} placeholder="Describe your requirements..." value={form.requirementDetails}
                onChange={(e) => setForm((p) => ({ ...p, requirementDetails: e.target.value }))}
                className={fieldClass + " resize-none"} />
              <select value={form.eventBudget}
                onChange={(e) => setForm((p) => ({ ...p, eventBudget: e.target.value }))}
                className={fieldClass + " appearance-none cursor-pointer"}>
                <option value="" disabled>Select Event Budget</option>
                <option value="below_5k">Below ₹5,000</option>
                <option value="5k_10k">₹5,000 – ₹10,000</option>
                <option value="10k_300k">₹10,000 – ₹25,000</option>
                <option value="25k_50k">₹25,000 – ₹50,000</option>
                <option value="50k_100k">₹50,000 – ₹1,00,000</option>
                <option value="above_100k">Above ₹1,00,000</option>
              </select>
              <button type="submit" disabled={loading}
                className="mt-1 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 active:scale-[0.98] disabled:opacity-60">
                {loading ? "Submitting..." : "Send Request →"}
              </button>
            </form>
          </div>
        </div>
      )}
 
      {/* ══════════════════════ OTP MODAL ══════════════════════ */}
      {showOtp && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center"
          onClick={() => { setShowOtp(false); resetOtp(); }}>
          <div onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] bg-white px-5 pb-8 pt-4 md:rounded-3xl"
            style={{ borderRadius: "24px 24px 0 0" }}>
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
                <input key={i} ref={(el) => (otpRefs.current[i] = el)}
                  type="text" maxLength={1} value={v} disabled={otpLoading}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKey(i, e)}
                  className="h-[54px] w-[46px] rounded-2xl border-2 border-gray-200 bg-gray-50 text-center text-[20px] font-bold text-gray-900 outline-none transition focus:border-[#F83482] focus:bg-white focus:ring-4 focus:ring-pink-100 disabled:opacity-50" />
              ))}
            </div>
 
            <button onClick={verifyOtp} disabled={otpLoading || otpVals.join("").length !== 6}
              className="mb-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F83482] py-4 text-[16px] font-bold text-white transition hover:opacity-90 disabled:opacity-50">
              {otpLoading ? "Verifying..." : <><Check size={16} /> Verify & Continue</>}
            </button>
 
            <div className="text-center">
              {otpTimer > 0 ? (
                <p className="text-[14px] text-gray-400">Resend in <span className="font-bold text-[#F83482]">{otpTimer}s</span></p>
              ) : (
                <button onClick={resendOtp} disabled={!canResend || otpLoading}
                  className="text-[14px] font-bold text-[#F83482] disabled:opacity-40 hover:underline">
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </div>
      )}
 
    </div>
  );
};
 
// ─── Internal ImageSlider (used inside vendor card) ───────────────────────────
const ImageSlider = ({ imgs, vendorName, sectionId, vendorId, imgIndexes, setImgIndexes, priority = false }) => {
  const timerRef = useRef(null);
  const cardRef = useRef(null);
  const key = `${sectionId}-${vendorId}`;
  const idx = imgIndexes[key] || 0;
  const multi = imgs.length > 1;
  const nextIdx = multi ? (idx + 1) % imgs.length : idx;
 
  useEffect(() => {
    if (!multi) return;
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timerRef.current = setInterval(() => {
            setImgIndexes((p) => ({ ...p, [key]: ((p[key] || 0) + 1) % imgs.length }));
          }, 2500);
        } else {
          clearInterval(timerRef.current);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => { observer.disconnect(); clearInterval(timerRef.current); };
  }, [multi, imgs.length, key]);
 
  const prev = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current);
    setImgIndexes((p) => ({ ...p, [key]: (p[key] || 0) === 0 ? imgs.length - 1 : (p[key] || 0) - 1 }));
  };
  const next = (e) => {
    e.stopPropagation();
    clearInterval(timerRef.current);
    setImgIndexes((p) => ({ ...p, [key]: ((p[key] || 0) + 1) % imgs.length }));
  };
 
  return (
    <div ref={cardRef} className="h-full w-full">
      <div
        className="flex h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ width: `${imgs.length * 100}%`, transform: `translateX(-${idx * (100 / imgs.length)}%)` }}
      >
        {imgs.map((img, i) => {
          const shouldLoad = i === idx || i === nextIdx || (priority && i === 0);

          return (
          <div key={i} className="h-full flex-shrink-0 bg-gray-100" style={{ width: `${100 / imgs.length}%` }}>
            {shouldLoad && (
              <img
                src={optimizedImageUrl(img, priority ? 720 : 560)}
                alt={`${vendorName}-${i}`}
                loading={priority && i === 0 ? "eager" : "lazy"}
                fetchPriority={priority && i === 0 ? "high" : "low"}
                decoding="async"
                width="640"
                height="480"
                sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw"
                className="h-full w-full object-cover"
              />
            )}
          </div>
        );
        })}
      </div>
 
      {multi && (
        <>
          <button onClick={prev} className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow transition hover:scale-110">
            <ChevronLeft size={16} className="text-gray-700" />
          </button>
          <button onClick={next} className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow transition hover:scale-110">
            <ChevronRight size={16} className="text-gray-700" />
          </button>
          <div className="absolute bottom-12 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {imgs.map((_, di) => (
              <span key={di} className={`block rounded-full transition-all duration-500 ${di === idx ? "h-1.5 w-4 bg-white" : "h-1.5 w-1.5 bg-white/50"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
 
export default OurFinestServiceVendors;
