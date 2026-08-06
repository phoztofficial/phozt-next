export function optimizedImageUrl(url, width = 900) {
  if (!url) return "";

  // Cloudinary optimization
  if (url.includes("res.cloudinary.com")) {
    return url.replace(
      "/upload/",
      `/upload/f_auto,q_auto,w_${width}/`
    );
  }

  return url;
}