/**
 * Centralized SEO Configuration for Saurabh Ingle Photography
 * ---------------------------------------------------------------------------
 * Update `productionDomain` (and `siteConfig.siteUrl`) with your real live
 * HTTPS domain once connected, then regenerate `public/sitemap.xml`.
 *
 * Notice: No fake addresses, reviews, ratings, prices, or awards are used.
 */

import { siteConfig } from './siteConfig';

export const SEO_BRAND_NAME = 'Saurabh Ingle Photography';
export const SEO_DEFAULT_DOMAIN = 'https://saurabhinglephotography.vercel.app';
export const SEO_DEFAULT_OG_IMAGE = '/images/home/hero-video-poster.jpg';

export function getCanonicalBaseUrl() {
  const raw = (siteConfig.siteUrl || SEO_DEFAULT_DOMAIN).trim().replace(/\/$/, '');
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}

export function buildAbsoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) return path;
  const base = getCanonicalBaseUrl();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized === '//' ? '/' : normalized}`;
}

export const homeSeo = {
  title: 'Saurabh Ingle Photography | Wedding Photography & Cinematography',
  description:
    'Discover Saurabh Ingle Photography for wedding photography, cinematic wedding films, pre-wedding shoots, maternity, baby shower, newborn and event photography in Akola, Pune, and Nashik, Maharashtra.',
};

export const categorySeoMap = {
  all: {
    title: 'Portfolio | Saurabh Ingle Photography',
    description:
      'Explore wedding photography, pre-wedding stories, engagement ceremonies, maternity, newborn, birthday, family, portrait, and event photography by Saurabh Ingle Photography across Akola, Pune, and Nashik.',
  },
  weddings: {
    title: 'Wedding Photography in Akola, Pune & Nashik | Saurabh Ingle Photography',
    description:
      'Timeless wedding photography capturing traditional Maharashtrian rituals, bridal portraits, candid moments, and family celebrations across Akola, Pune, and Nashik.',
  },
  'pre-wedding': {
    title: 'Pre-Wedding Photography | Saurabh Ingle Photography',
    description:
      'Natural-light coastal, misty hills, heritage temple, and palace courtyard pre-wedding photography across Maharashtra by Saurabh Ingle Photography.',
  },
  engagement: {
    title: 'Engagement Photography | Saurabh Ingle Photography',
    description:
      'Candid ring exchange ceremonies, couple portraits, and family celebrations photographed warmly by Saurabh Ingle Photography.',
  },
  events: {
    title: 'Reception, Sangeet & Event Photography | Saurabh Ingle Photography',
    description:
      'Atmospheric evening reception, sangeet dance floor, private celebration, and event photography across Akola, Pune, and Nashik.',
  },
  family: {
    title: 'Family Photography | Saurabh Ingle Photography',
    description:
      'Warm golden-hour family portraits celebrating authentic connection and laughter across Akola, Pune, and Nashik.',
  },
  birthdays: {
    title: 'Birthday & First Birthday Photography | Saurabh Ingle Photography',
    description:
      'Milestone first birthdays, cake smash setups, and joyful family birthday celebration photography by Saurabh Ingle Photography.',
  },
  maternity: {
    title: 'Maternity Photography | Saurabh Ingle Photography',
    description:
      'Refined studio and portrait maternity photography celebrating motherhood with soft lighting and timeless styling by Saurabh Ingle Photography.',
  },
  'baby-shower': {
    title: 'Baby Shower & Dohale Jevan Photography | Saurabh Ingle Photography',
    description:
      'Warm Dohale Jevan and baby shower photography preserving family blessings, decor details, and celebration moments in Maharashtra.',
  },
  newborn: {
    title: 'Newborn & Baby Photography | Saurabh Ingle Photography',
    description:
      'Gentle, cozy newborn baby photography with curated studio setups and baby-led pacing by Saurabh Ingle Photography.',
  },
  professional: {
    title: 'Professional Portrait Photography | Saurabh Ingle Photography',
    description:
      'Editorial individual, formal, founder, and personal branding portrait photography across Akola, Pune, and Nashik.',
  },
};
