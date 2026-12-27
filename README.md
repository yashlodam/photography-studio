# Photography & Cinematography Studio Website

A luxury, editorial, responsive portfolio and booking website built with **React**, **Vite**, **JavaScript (ES6+)**, **Tailwind CSS**, **React Router DOM**, **Motion for React**, **Lucide React**, and **Swiper.js**.

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Brand & Contact Configuration

Edit [`src/config/siteConfig.js`](./src/config/siteConfig.js) to replace placeholder values with the studio’s verified details:

- `studioName`, `shortMark`, `logoPath`
- `tagline`, `description`, `heroLabel`
- `contactPhone`, `whatsappNumber`, `email`, `enquiryEmail`
- `location`, `serviceAreas`
- `social.instagram`, `social.instagramHandle`, `social.facebook`, `social.youtube`
- `siteUrl` (for SEO / Open Graph / sitemap)

> **Important:** Do not publish placeholder contact info, example album titles, or unconfirmed package prices as real business data.

---

## Adding Your Real Photographs

Place optimized images (WebP, AVIF, or compressed JPG) inside the matching directory under `public/images/`:

```
public/images/
├── home/
│   ├── hero-poster.jpg        # Hero fallback & video poster
│   ├── intro-editorial.jpg    # Philosophy intro photograph
│   ├── about-studio.jpg       # Photographer / studio photograph
│   └── cta-banner.jpg         # Bottom full-width booking banner
└── portfolio/
    ├── weddings/
    │   └── wedding-story-01/
    │       ├── cover.jpg
    │       ├── couple/
    │       ├── details/
    │       └── reception/
    ├── pre-wedding/
    ├── baby-shower/
    ├── maternity/
    ├── newborn/
    ├── birthdays/
    ├── family/
    ├── events/
    └── professional/
```

Then register or update albums inside [`src/data/portfolioData.js`](./src/data/portfolioData.js).  
The same album data powers the homepage featured showcase, `/portfolio`, `/portfolio/:category`, `/portfolio/:category/:albumSlug`, and related album recommendations.

> **Placeholder notice:** The editorial imagery currently placed in `public/images/` consists of original AI-generated visual placeholders created for layout preview. Replace them with the studio’s own real client photography before publishing commercially.

---

## Adding Your Real Videos & Hero Montage

1. **Homepage Hero Montage (10–20s silent loop)**
   - Place a compressed MP4 at `public/videos/home/hero-montage.mp4`.
   - Set `heroVideo: '/videos/home/hero-montage.mp4'` in `src/config/siteConfig.js`.
   - Until a video is configured, the hero seamlessly displays `hero-poster.jpg` with subtle motion (no broken video element).

2. **Wedding, Pre-Wedding & Event Films**
   - Place compressed MP4 files (retaining original embedded audio/music — ensure publication rights) under `public/videos/<category>/<album>/`.
   - Update the matching entry’s `src` field in [`src/data/filmsData.js`](./src/data/filmsData.js) and [`src/data/portfolioData.js`](./src/data/portfolioData.js).
   - Provide matching preview thumbnails under `public/thumbnails/films/`.

For large media libraries, set `VITE_MEDIA_CDN_URL` in `.env` (e.g. a Cloudinary delivery base URL) — `src/utils/mediaUtils.js` automatically prefixes relative media paths.

---

## Adding Genuine Client Testimonials

[`src/data/testimonialsData.js`](./src/data/testimonialsData.js) is intentionally empty by default so no fabricated reviews are shown. Add verified client testimonials with permission, and the homepage Swiper testimonial slider will appear automatically.

---

## Booking Form & Spring Boot Backend Integration

Copy `.env.example` to `.env` and set:

```env
VITE_API_BASE_URL=https://api.yourstudio.com
VITE_CONTACT_ENDPOINT=/api/enquiries
VITE_MEDIA_CDN_URL=
```

When no backend endpoint is configured, the booking form explicitly informs the visitor and provides direct WhatsApp / email fallbacks instead of falsely confirming submission.

---

## Nested Route Hosting Support

Both `public/_redirects` (Netlify/Cloudflare Pages) and `vercel.json` (Vercel) are included so direct loads and browser refreshes on nested routes (e.g. `/portfolio/weddings/wedding-story-01`) work in production.
