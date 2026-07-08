import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import {
  Star, Phone, Camera, Video, Image, Users, Flower2, Brush, Utensils,
  Crown, X, MapPin, ArrowRight, Check, Sparkles,
} from "lucide-react";
import { optimizedImageUrl } from "../utils/optimizedImage";
import { trackWhatsappClick } from "../utils/analytics";

const ServiceVendorPricingModal = dynamic(() => import("./ServiceVendorPricingModal"), {
  ssr: false,
  loading: () => null,
});
 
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
 
// ─── WhatsApp message ─────────────────────────────────────────────────────────
const buildWhatsAppMessage = (vendor, serviceName) => {
  const services = vendor.services?.map((s) => s.text).join(", ") || "N/A";
  return `Hello! 🙏\n\nI am interested in the following vendor:\n\n*Vendor Details:*\n• Studio Name: ${vendor.name}\n• Location: ${vendor.eventLocation || "N/A"}\n• Service Category: ${serviceName || "N/A"}\n• Sub-services: ${services}\n• Starting Price: ${vendor.pricing || "N/A"}\n• Rating: ${vendor.rating || "N/A"}\n\nPlease share more details and a customised quote for my event.\n\nThank you!`;
};
 
const WhatsAppIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 32 32" className="h-[30px] w-[30px] fill-[#25d366]">
    <path d="M16.04 3.2A12.74 12.74 0 0 0 5.1 22.48L3.2 29.4l7.08-1.86A12.73 12.73 0 1 0 16.04 3.2Zm0 23.3a10.57 10.57 0 0 1-5.39-1.48l-.39-.23-4.2 1.1 1.12-4.09-.26-.42a10.54 10.54 0 1 1 9.12 5.12Zm5.79-7.9c-.31-.16-1.86-.92-2.15-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.24-.68.08-.31-.16-1.33-.49-2.53-1.56-.94-.84-1.57-1.87-1.75-2.18-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.7-.97-2.33-.25-.61-.51-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.62 0 1.55 1.13 3.04 1.29 3.25.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.79.66.75.24 1.44.21 1.98.13.6-.09 1.86-.76 2.12-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z" />
  </svg>
);
 
// ─── Main Component ───────────────────────────────────────────────────────────
const OurFinestServiceVendors = ({ vendorsData, serviceTitle, basicInfo }) => {
  const router = useRouter();
  const [vendorSections, setVendorSections] = useState([]);
  const [showPricing, setShowPricing] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [selectedImageIndexes, setSelectedImageIndexes] = useState({});
  const imageTouchStarts = useRef({});
  const swipedImageVendors = useRef({});
 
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
          phone: v.phone || "918088790096",
        })),
      }))
    );
  }, [vendorsData, serviceTitle]);
 
  const goVendor = (v) => {
    if (swipedImageVendors.current[v.id]) {
      swipedImageVendors.current[v.id] = false;
      return;
    }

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
                const vendorImages = (vendor.portfolioImages || []).filter(
                  (imageUrl) => typeof imageUrl === "string" && imageUrl.trim(),
                );
                const selectedImageIndex = Math.min(
                  selectedImageIndexes[vendor.id] || 0,
                  Math.max(vendorImages.length - 1, 0),
                );
                const vendorImage = vendorImages[selectedImageIndex];
 
                return (
                  <div
                    key={vendor.id}
                    onClick={() => goVendor(vendor)}
                    className="cursor-pointer overflow-hidden rounded-2xl bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(248,52,130,0.13)]"
                    style={{ border: "1px solid #f0f0f0" }}
                  >
                    {/* Image block with overlay rating */}
                    <div
                      className="relative w-full overflow-hidden bg-gray-100"
                      style={{ aspectRatio: "4/3", touchAction: "pan-y" }}
                      onTouchStart={(e) => handleImageTouchStart(e, vendor.id, vendorImages.length)}
                      onTouchEnd={(e) => handleImageTouchEnd(e, vendor.id, vendorImages.length)}
                    >
                      {vendorImage ? (
                        <>
                          <img
                            src={optimizedImageUrl(
                              vendorImage,
                              sectionIndex === 0 && vendorIndex === 0 ? 720 : 560,
                            )}
                            alt={vendor.name}
                            loading={sectionIndex === 0 && vendorIndex === 0 ? "eager" : "lazy"}
                            fetchPriority={sectionIndex === 0 && vendorIndex === 0 ? "high" : "low"}
                            decoding="async"
                            width="640"
                            height="480"
                            sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw"
                            className="h-full w-full object-cover"
                          />
                          {/* bottom fade */}
                          <div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.52) 0%, transparent 52%)" }}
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
                                      ? "w-5 bg-white"
                                      : "w-2 bg-white/55 hover:bg-white/80"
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
 
                    </div>
 
                    {/* Card body */}
                    <div className="p-4">
 
                      {/* Location */}
                      <div className="mb-2 flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <MapPin size={13} className="shrink-0 text-[#F83482]" />
                          <span className="truncate text-[14px] text-gray-500">{vendor.eventLocation}</span>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-gray-50 px-2.5 py-1.5 text-[14px] font-bold text-gray-900" style={{ border: "1px solid #ececec" }}>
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
                            trackWhatsappClick(vendor);
                            window.open(`https://wa.me/${vendor.phone || "918088790096"}?text=${encodeURIComponent(msg)}`, "_blank");
                          }}
                          className="flex h-[46px] w-[46px] items-center justify-center rounded-xl transition hover:bg-green-50 active:scale-95"
                          style={{ border: "1px solid #ececec", background: "#fafafa" }}
                          aria-label="WhatsApp"
                        >
                          <WhatsAppIcon />
                        </button>
 
                        <button
                          onClick={(e) => { e.stopPropagation(); window.location.href = `tel:${vendor.phone || "918088790096"}`; }}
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
      {false && showPricing && (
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
      {false && showOtp && (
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
      <ServiceVendorPricingModal
        show={showPricing}
        vendor={selectedVendor}
        onClose={closePricing}
        serviceTitle={serviceTitle}
      />

    </div>
  );
};
 
export default OurFinestServiceVendors;
