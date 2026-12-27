import { siteConfig } from '../config/siteConfig';

/**
 * Resolve media asset URLs with optional CDN prefix (ready for Cloudinary or S3).
 */
export function resolveMediaUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const cdnBase = import.meta.env.VITE_MEDIA_CDN_URL?.replace(/\/$/, '') || '';
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return cdnBase ? `${cdnBase}${normalizedPath}` : normalizedPath;
}

/**
 * Build WhatsApp deep link using centralized siteConfig.
 */
export function buildWhatsAppUrl(customMessage) {
  const digits = (siteConfig.whatsappNumber || '').replace(/[^\d]/g, '');
  if (!digits) return null;
  const message = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${digits}?text=${message}`;
}

/**
 * Group album photos by their section label while preserving order.
 */
export function groupPhotosBySection(photos = []) {
  const groups = [];
  const map = new Map();

  for (const photo of photos) {
    const key = photo.section || 'Gallery';
    if (!map.has(key)) {
      const group = { title: key, items: [] };
      map.set(key, group);
      groups.push(group);
    }
    map.get(key).items.push(photo);
  }

  return groups;
}
