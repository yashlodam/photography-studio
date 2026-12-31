/**
 * Centralized Photography & Cinematography Services Data
 * ---------------------------------------------------------------------------
 * Powers both /services and individual /services/:serviceSlug detail pages.
 */

export const servicesData = [
  {
    slug: 'wedding-photography',
    title: 'Wedding Photography',
    shortLabel: 'Weddings & Films',
    categorySlug: 'weddings',
    heroImage: '/images/portfolio/weddings/maharashtrian-wedding/img-2835.jpeg',
    intro:
      'Timeless, emotionally honest wedding photography and cinematography crafted to honour every ritual, quiet glance, and joyful celebration.',
    includes: [
      'Full-day or multi-day wedding coverage tailored to your schedule',
      'Bride, groom, couple, family, and candid documentary portraiture',
      'Ritual, architecture, floral, and celebration detail coverage',
      'Optional cinematic wedding teaser, highlight film, and heirloom albums',
    ],
    gallery: [
      '/images/portfolio/weddings/green-silk-wedding/img-2819.jpeg',
      '/images/portfolio/weddings/tulsi-harsh-wedding/img-2845.jpeg',
      '/images/portfolio/weddings/haldi-celebration/img-2837.jpeg',
    ],
    relatedFilmId: 'film-wedding-highlight-01',
    faqs: [
      {
        q: 'Do you cover both photography and cinematic wedding films?',
        a: 'Yes. Photography and cinematography teams can be booked together or independently, working seamlessly with a unified creative direction.',
      },
      {
        q: 'How far in advance should we enquire for wedding dates?',
        a: 'Please reach out as soon as your celebration dates are confirmed so we can verify availability and plan your coverage thoughtfully.',
      },
    ],
  },
  {
    slug: 'pre-wedding-photography',
    title: 'Pre-Wedding Photography',
    shortLabel: 'Pre-Wedding',
    categorySlug: 'pre-wedding',
    heroImage: '/images/portfolio/pre-wedding/coastal-pre-wedding/img-2894.jpeg',
    intro:
      'Relaxed, editorial couple sessions photographed outdoors or in architectural spaces, shaped by natural golden-hour light.',
    includes: [
      'Concept and mood-board guidance aligned with your story',
      'Location and wardrobe palette consultation',
      'Unhurried editorial and candid couple photography',
      'Optional short cinematic pre-wedding film',
    ],
    gallery: [
      '/images/portfolio/pre-wedding/hills-pre-wedding/img-2874.jpeg',
      '/images/portfolio/pre-wedding/temple-pre-wedding/img-2877.jpeg',
      '/images/portfolio/pre-wedding/sachin-sonali-pre-wedding/img-2900.jpeg',
    ],
    relatedFilmId: 'film-prewedding-01',
    faqs: [
      {
        q: 'Can you help us choose locations and outfits?',
        a: 'Absolutely. Before the shoot, we share location ideas, ideal light timings, and harmonious neutral wardrobe suggestions.',
      },
    ],
  },
  {
    slug: 'maternity-photography',
    title: 'Maternity Photography',
    shortLabel: 'Maternity',
    categorySlug: 'maternity',
    heroImage: '/images/portfolio/maternity/lakeside-maternity/img-3129.jpeg',
    intro:
      'Calm, refined maternity sessions celebrating motherhood across serene outdoor lakeside, misty meadow, and studio settings.',
    includes: [
      'Solo expectant mother, couple, and immediate family frames',
      'Outdoor natural-light or curated studio location options',
      'Thoughtful pacing designed around comfort and ease',
      'Professionally edited high-resolution gallery delivery',
    ],
    gallery: [
      '/images/portfolio/maternity/lakeside-maternity/img-3129.jpeg',
      '/images/portfolio/maternity/lakeside-maternity/img-3127.jpeg',
      '/images/portfolio/maternity/meadow-maternity/img-3135.jpeg',
      '/images/portfolio/maternity/maternity-story-01/maternity-studio-blue-gown.jpg',
    ],
    faqs: [
      {
        q: 'When is the ideal time to schedule a maternity session?',
        a: 'Most expectant mothers prefer scheduling during the third trimester when feeling comfortable and relaxed — we are happy to advise based on your preferences.',
      },
    ],
  },
  {
    slug: 'baby-shower-photography',
    title: 'Baby Shower Photography',
    shortLabel: 'Baby Shower',
    categorySlug: 'baby-shower',
    heroImage: '/images/portfolio/baby-shower/dohale-jevan-story/img-3140.jpeg',
    intro:
      'Warm, observant storytelling preserving every Dohale Jevan blessing, floral jewelry detail, and heartfelt embrace.',
    includes: [
      'Mother-to-be, couple, and family group portraiture',
      'Styling, floral, table, and celebration detail coverage',
      'Candid rituals, games, and laughter throughout the gathering',
      'Optional highlight video clip upon request',
    ],
    gallery: [
      '/images/portfolio/baby-shower/dohale-jevan-story/img-3140.jpeg',
      '/images/portfolio/baby-shower/dohale-jevan-story/img-3141.jpeg',
      '/images/portfolio/baby-shower/dohale-jevan-story/img-3146.jpeg',
      '/images/portfolio/baby-shower/dohale-jevan-story/img-3148.jpeg',
    ],
    faqs: [
      {
        q: 'Can we combine baby shower coverage with short portrait moments?',
        a: 'Yes. We always reserve calm time for couple and immediate family portraits before guests arrive or as natural light peaks.',
      },
    ],
  },
  {
    slug: 'newborn-photography',
    title: 'Newborn Photography',
    shortLabel: 'Newborn',
    categorySlug: 'newborn',
    heroImage: '/images/portfolio/newborn/newborn-story-01/newborn-sunflower-knit.jpg',
    intro:
      'Gentle, cozy newborn and baby portraits photographed softly with curated wraps, florals, and baby-led pacing.',
    includes: [
      'Calm, baby-led pacing with generous breaks for comfort',
      'Individual newborn portraits and tender parent frames',
      'Themed studio setups and soft neutral styling',
      'High-resolution curated digital gallery',
    ],
    gallery: [
      '/images/portfolio/newborn/newborn-story-01/newborn-sunflower-knit.jpg',
      '/images/portfolio/newborn/newborn-story-01/newborn-cherry-hammock.jpg',
      '/images/portfolio/newborn/newborn-story-01/newborn-blue-painter.jpg',
      '/images/portfolio/newborn/newborn-story-01/newborn-red-floral.jpg',
    ],
    faqs: [
      {
        q: 'Is the session paced around the baby’s comfort?',
        a: 'Completely. Every newborn session follows your baby’s natural rhythm with unhurried time for feeding and settling.',
      },
    ],
  },
  {
    slug: 'birthday-photography',
    title: 'Birthday Photography',
    shortLabel: 'Birthdays',
    categorySlug: 'birthdays',
    heroImage: '/images/portfolio/birthdays/turning-one-birthday/img-2942.jpeg',
    intro:
      'Atmospheric documentary photography for intimate dinners, children’s first-birthday milestones, and joyful family celebrations.',
    includes: [
      'Venue atmosphere, cake, and floral decor documentation',
      'Candid moments with family, friends, and guests',
      'Group portraits and toast or cake-cutting sequences',
      'Optional celebration highlight video',
    ],
    gallery: [
      '/images/portfolio/birthdays/turning-one-birthday/img-2946.jpeg',
      '/images/portfolio/birthdays/ahilya-first-birthday/img-2930.jpeg',
      '/images/portfolio/birthdays/ahilya-first-birthday/img-2932.jpeg',
    ],
    faqs: [
      {
        q: 'Do you cover both intimate home dinners and large venues?',
        a: 'Yes. Our approach adapts seamlessly to cozy gatherings as well as outdoor setups and larger banquet celebrations.',
      },
    ],
  },
  {
    slug: 'event-photography',
    title: 'Event Photography',
    shortLabel: 'Events',
    categorySlug: 'events',
    heroImage: '/images/portfolio/events/sanant-sakshi-reception/img-2856.jpeg',
    intro:
      'Discreet, polished coverage for receptions, sangeet nights, anniversaries, private gatherings, and special occasions.',
    includes: [
      'Pre-event walkthrough and timeline alignment',
      'Documentary guest interaction, dance, and keynote moments',
      'Architectural venue, ambiance, and lighting details',
      'Optional event recap film for sharing and archives',
    ],
    gallery: [
      '/images/portfolio/events/sanant-sakshi-reception/img-2851.jpeg',
      '/images/portfolio/events/sanant-sakshi-reception/img-2860.jpeg',
      '/images/portfolio/engagement/ring-exchange-engagement/img-2916.jpeg',
    ],
    relatedFilmId: 'film-reception-entry-2896',
    faqs: [
      {
        q: 'Can coverage be customized for evening or multi-day events?',
        a: 'Yes. Share your event itinerary and we will prepare a custom photography and video coverage plan.',
      },
    ],
  },
  {
    slug: 'corporate-photography',
    title: 'Corporate Photography',
    shortLabel: 'Corporate',
    categorySlug: 'professional',
    heroImage: '/images/portfolio/professional/portraits-story-01/portrait-outdoor-blazer.jpg',
    intro:
      'Clean, cohesive executive portraits, brand photography, team sessions, and corporate gathering documentation.',
    includes: [
      'Individual leadership and founder editorial portraits',
      'Cohesive team and workplace documentary imagery',
      'Summit, panel, networking, and brand launch coverage',
      'Consistent color grading aligned with brand identity',
    ],
    gallery: [
      '/images/portfolio/professional/portraits-story-01/portrait-outdoor-blazer.jpg',
      '/images/portfolio/professional/portraits-story-01/portrait-white-shirt.jpg',
      '/images/portfolio/professional/portraits-story-01/portrait-hall-blazer.jpg',
    ],
    faqs: [
      {
        q: 'Do you offer on-location portrait setups for teams?',
        a: 'Yes. We bring refined lighting and backdrop options tailored to your office or architectural space.',
      },
    ],
  },
];
