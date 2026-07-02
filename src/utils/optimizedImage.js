export const optimizedImageUrl = (src, width = 800, quality = 72) => {
  if (!src || typeof src !== 'string') return src;
  if (!src.includes('res.cloudinary.com') || !src.includes('/upload/')) return src;
  if (/\/upload\/[^/]*(f_auto|q_auto|q_\d+|w_\d+)/.test(src)) return src;

  const transform = `f_auto,q_auto:eco,c_limit,w_${width}`;
  return src.replace('/upload/', `/upload/${transform}/`);
};

const CLOUDINARY_TRANSFORM_PART =
  /(?:^|,)(?:f|q|c|w|h|dpr|g|e|ar|fl)_[^,/]+/;

export const optimizedServiceHeroUrl = (src, width = 1920) => {
  if (!src || typeof src !== 'string') return src;
  if (!src.includes('res.cloudinary.com') || !src.includes('/upload/')) return src;

  const [prefix, remainder] = src.split('/upload/');
  const pathParts = remainder.split('/');

  while (pathParts.length && CLOUDINARY_TRANSFORM_PART.test(pathParts[0])) {
    pathParts.shift();
  }

  const transform = `f_auto,q_auto:good,c_limit,w_${width}`;
  return `${prefix}/upload/${transform}/${pathParts.join('/')}`;
};
