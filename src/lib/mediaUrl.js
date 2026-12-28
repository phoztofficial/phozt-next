// [FRONTEND] src/lib/mediaUrl.js
const MEDIA_BASE =
  process.env.NEXT_PUBLIC_MEDIA_URL || process.env.NEXT_PUBLIC_API_URL || "";

export const mediaUrl = (path, fallback = "/phoztlogo.webp") => {
  if (!path) return fallback;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${MEDIA_BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};