// Images are stored in the database as relative S3 keys, for example
// "footer/3f2a9c.jpg". This turns a stored value into a URL the browser can load.
//
// Values that are already usable are returned unchanged:
//   - full URLs (images saved before the S3 move, e.g. res.cloudinary.com)
//   - data: and blob: previews
//   - local paths that start with "/" (files bundled with the site)
//
// NEXT_PUBLIC_ variables are inlined at build time, so the name must stay
// written out in full like this.
const IMAGE_BASE_URL = (process.env.NEXT_PUBLIC_IMAGE_BASE_URL || "").replace(/\/+$/, "");

export function resolveImageUrl(value) {
  if (typeof value !== "string") return undefined;

  const trimmed = value.trim();
  if (!trimmed) return undefined;

  if (/^(https?:|data:|blob:)/i.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }

  if (!IMAGE_BASE_URL) {
    if (process.env.NODE_ENV === "development") {
      console.warn("NEXT_PUBLIC_IMAGE_BASE_URL is not set; image key:", trimmed);
    }
    return trimmed;
  }

  return `${IMAGE_BASE_URL}/${trimmed.replace(/^\/+/, "")}`;
}
