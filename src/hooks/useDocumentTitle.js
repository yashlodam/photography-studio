import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SEO_BRAND_NAME,
  SEO_DEFAULT_OG_IMAGE,
  buildAbsoluteUrl,
} from '../config/seoConfig';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Updates per-route document title, meta description, canonical URL,
 * robots directives, Open Graph tags, and Twitter Card metadata.
 *
 * Options:
 * - exactTitle: boolean — use `title` verbatim without appending brand suffix
 * - noindex: boolean — emit `noindex, nofollow` (used for /thank-you and 404)
 * - ogImage: string — override sharing image path
 * - ogType: string — default 'website'
 * - canonicalPath: string — override pathname for canonical URL
 */
export function useDocumentTitle(title, description, options = {}) {
  const { pathname } = useLocation();
  const {
    exactTitle = false,
    noindex = false,
    ogImage = SEO_DEFAULT_OG_IMAGE,
    ogType = 'website',
    canonicalPath,
  } = options;

  useEffect(() => {
    const resolvedTitle = exactTitle
      ? title
      : title
      ? `${title} | ${SEO_BRAND_NAME}`
      : `${SEO_BRAND_NAME} | Wedding Photography & Cinematography`;

    document.title = resolvedTitle;

    const cleanPath = (canonicalPath ?? pathname ?? '/').replace(/\/+$/, '') || '/';
    const canonicalUrl = buildAbsoluteUrl(cleanPath);
    const shareImageUrl = buildAbsoluteUrl(ogImage);

    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertLink('canonical', canonicalUrl);

    if (description) {
      upsertMeta('name', 'description', description);
    }

    // Open Graph metadata
    upsertMeta('property', 'og:site_name', SEO_BRAND_NAME);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', resolvedTitle);
    if (description) upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', shareImageUrl);

    // Twitter / X Card metadata
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', resolvedTitle);
    if (description) upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', shareImageUrl);
  }, [title, description, exactTitle, noindex, ogImage, ogType, canonicalPath, pathname]);
}
