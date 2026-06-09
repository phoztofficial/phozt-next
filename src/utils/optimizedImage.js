export const optimizedImageUrl = (src, width = 800, quality = 72) => {
  if (!src || typeof src !== 'string') return src;
  if (!src.includes('res.cloudinary.com') || !src.includes('/upload/')) return src;
  if (/\/upload\/[^/]*(f_auto|q_auto|q_\d+|w_\d+)/.test(src)) return src;

  const transform = `f_auto,q_auto:eco,c_limit,w_${width}`;
  return src.replace('/upload/', `/upload/${transform}/`);
};
