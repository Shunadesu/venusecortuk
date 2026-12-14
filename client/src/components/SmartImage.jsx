import { useState } from 'react';
import { resolveImageUrl } from '@/lib/image';

/**
 * Lazy-loading image with a graceful placeholder and letter fallback.
 *
 * Props:
 *  - src: raw image path or URL
 *  - alt, className, name (used for the letter fallback)
 *  - eager: load immediately (hero images)
 *  - sizes, width, height, fill (fill = absolutely cover the parent container)
 */
export default function SmartImage({
  src,
  alt = '',
  name = '',
  className = '',
  eager = false,
  fill = false,
  sizes,
  width,
  height,
  fallbackClassName = '',
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = resolveImageUrl(src);
  const showFallback = !url || failed;

  const baseClass = fill ? 'absolute inset-0 w-full h-full' : '';

  if (showFallback) {
    return (
      <div
        className={`${baseClass} flex items-center justify-center bg-gradient-to-br from-noir/10 to-noir/5 text-noir/25 font-serif text-6xl ${fallbackClassName} ${fill ? '' : className}`}
        aria-label={alt || undefined}
        role="img"
      >
        {(name || alt || '?').charAt(0).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={eager ? 'high' : 'auto'}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${baseClass} transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
