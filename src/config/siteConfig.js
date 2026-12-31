/**
 * Centralized Studio Brand Configuration
 * ---------------------------------------------------------------------------
 * Replace placeholder values below with the studio's verified business details.
 * Do NOT publish placeholder contact numbers, emails, or social URLs live
 * before updating this file.
 */

export const siteConfig = {
  // Brand Identity
  studioName: 'SAURABH INGLE',
  shortMark: 'SI',
  logoPath: '/logo/ssi-letters-dark.png',
  logoLightPath: '/logo/ssi-letters-light.png',
  tagline: 'Every Frame, A Story.',
  altTagline: 'Capturing Moments. Creating Memories.',
  heroLabel: 'PHOTOGRAPHY & CINEMATOGRAPHY',
  description:
    'From unforgettable celebrations to life’s most beautiful little moments, we capture your stories with creativity, passion and emotion.',

  // Hero Media Configuration
  // Drop a 12–20s compressed H.264 MP4 montage at public/videos/home/hero-montage.mp4
  // Optional: supply a vertical (9:16 or 4:5) mobile cut at heroVideoMobile for zero-crop phones.
  heroVideo: '/videos/home/hero-rituals-hd.mp4',
  heroVideoMobile: '', // e.g. '/videos/home/hero-montage-mobile.mp4'
  expectedHeroVideoPath: '/videos/home/hero-montage.mp4',
  heroPoster: '/images/home/hero-rituals-poster.jpg',

  // Optional factual booking notice shown subtly in the hero spread (leave empty until confirmed)
  bookingStatus: '', // e.g. 'Now Booking 2027'

  // Contact Details
  contactPhone: '+91 93566 00839',
  whatsappNumber: '919225311078',
  whatsappDefaultMessage:
    'Hello Saurabh Ingle Studio! I visited your website and would love to enquire about photography and cinematography availability for my upcoming occasion.',
  email: 'saurabhingle3013@gmail.com',
  enquiryEmail: 'saurabhingle3013@gmail.com',
  location: 'Akola | Pune | Nashik',
  serviceAreas: ['Akola', 'Pune', 'Nashik'],

  // Social Media Links (Add URLs here when ready)
  social: {
    instagram: '',
    instagramHandle: '',
    facebook: '',
    youtube: '',
  },

  // Website URL for SEO / Canonical metadata (update when your real domain is live)
  siteUrl: 'https://your-studio-domain.com',

  // Optional Feature Flags
  features: {
    // Only renders client testimonials when real entries exist in testimonialsData.js
    showTestimonials: true,
    // Curated journal gallery strip on homepage
    showInstagramSection: true,
    showSetupHints: false,
  },

  // Legal / Footer
  copyrightName: 'SAURABH INGLE',
  establishedYear: new Date().getFullYear(),
  developerName: 'Yash Lodam',
  developerUrl: 'https://www.linkedin.com/in/yashlodam/',
};

export const isContactConfigured = () =>
  Boolean(siteConfig.contactPhone || siteConfig.whatsappNumber || siteConfig.email);
