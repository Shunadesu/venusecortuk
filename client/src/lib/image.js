/**
 * Non-image hosts (social links, etc.) that should never be rendered as an image.
 */
const NON_IMAGE_HOSTS = [
  'facebook.com',
  'fb.com',
  'twitter.com',
  'x.com',
  'instagram.com',
  'linkedin.com',
  'youtube.com',
  'tiktok.com',
];

export function isValidImageUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return !NON_IMAGE_HOSTS.some((h) => host === h || host.endsWith('.' + h));
  } catch {
    return false;
  }
}

const API_BASE = import.meta.env.VITE_API_URL || '/api';
const UPLOADS_BASE = API_BASE.replace(/\/api\/?$/, '');

/**
 * Turn a stored image path into a displayable URL.
 * `/uploads/...` paths are served through the dev proxy (or the API origin).
 */
export function resolveImageUrl(raw) {
  if (!raw || typeof raw !== 'string') return null;
  if (raw.startsWith('http')) return isValidImageUrl(raw) ? raw : null;
  if (raw.startsWith('/')) return `${UPLOADS_BASE}${raw}`;
  return isValidImageUrl(raw) ? raw : `${UPLOADS_BASE}/${raw}`;
}

export const SITE_URL =
  import.meta.env.VITE_SITE_URL || 'https://www.venusescort.uk';

/** Absolute URL for Open Graph / link previews. */
export function toAbsoluteImageUrl(raw) {
  const url = resolveImageUrl(raw);
  if (!url) return null;
  if (url.startsWith('http')) return url;
  const base = SITE_URL.replace(/\/$/, '');
  return url.startsWith('/') ? `${base}${url}` : `${base}/${url}`;
}
