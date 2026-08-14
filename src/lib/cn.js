export function cn(...inputs) {
  return inputs
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}