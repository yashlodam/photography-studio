import imageVariants from '../data/imageVariants.json';
import { resolveMediaUrl } from './mediaUtils';

/**
 * Resolve optimized WebP delivery variants generated from untouched originals.
 * Falls back cleanly to the original source URL if no variant is registered.
 */
export function getOptimizedImage(src) {
  const originalUrl = resolveMediaUrl(src);
  if (!src || /^https?:\/\//i.test(src) || src.startsWith('data:')) {
    return {
      src: originalUrl,
      webpSrc: null,
      srcSet: null,
      width: undefined,
      height: undefined,
    };
  }

  const normalizedKey = src.startsWith('/') ? src : `/${src}`;
  const entry = imageVariants[normalizedKey];

  if (!entry) {
    return {
      src: originalUrl,
      webpSrc: null,
      srcSet: null,
      width: undefined,
      height: undefined,
    };
  }

  const w1600Url = resolveMediaUrl(entry.w1600);
  const w800Url = entry.w800 ? resolveMediaUrl(entry.w800) : null;
  const srcSet = w800Url
    ? `${w800Url} ${entry.w800_width}w, ${w1600Url} ${entry.width}w`
    : `${w1600Url} ${entry.width}w`;

  return {
    src: w1600Url,
    originalSrc: originalUrl,
    webpSrc: w1600Url,
    srcSet,
    width: entry.width,
    height: entry.height,
  };
}
