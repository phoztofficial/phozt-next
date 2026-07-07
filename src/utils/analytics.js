export const trackWhatsappClick = (vendor = {}) => {
  if (typeof window === "undefined") return;

  const eventParams = {
    vendor_id: vendor.vendorId || vendor.id || vendor._id || "",
    vendor_name: vendor.name || vendor.studioName || "",
    page_path: window.location.pathname,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", "whatsapp_click", eventParams);
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "whatsapp_click",
    ...eventParams,
  });
};
