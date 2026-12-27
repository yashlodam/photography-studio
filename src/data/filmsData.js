/**
 * Centralized Cinematography & Films Data
 * ---------------------------------------------------------------------------
 * All 14 live films below are upright, web-optimized H.264 MP4 files
 * (+faststart, bt709) preserving their original embedded stereo audio.
 */

export const filmCategories = [
  { slug: 'all', label: 'All Films' },
  { slug: 'wedding-highlights', label: 'Wedding Highlights' },
  { slug: 'wedding-teasers', label: 'Wedding Teasers' },
  { slug: 'pre-wedding-films', label: 'Pre-Wedding Films' },
  { slug: 'couple-films', label: 'Couple Films' },
  { slug: 'event-films', label: 'Event Films' },
  { slug: 'reels', label: 'Short Cinematic Reels' },
];

export const filmsData = [
  {
    id: 'film-wedding-highlight-01',
    title: 'Wedding Highlight — Story 01',
    category: 'Wedding Highlights',
    categorySlug: 'wedding-highlights',
    src: '/videos/weddings/wedding-story-01/wedding-highlight.mp4',
    expectedPath: '/videos/weddings/wedding-story-01/wedding-highlight.mp4',
    thumbnail: '/thumbnails/films/wedding-highlight-thumb.jpg',
    duration: '00:49',
    featured: true,
    description:
      'An intimate wedding highlight capturing heartfelt glances, royal bridal attire, and evening warmth with original music.',
  },
  {
    id: 'film-wedding-highlight-2816',
    title: 'Bridal Couple Highlight Film',
    category: 'Wedding Highlights',
    categorySlug: 'wedding-highlights',
    src: '/videos/weddings/tulsi-harsh-wedding/bridal-couple-highlight.mp4',
    expectedPath: '/videos/weddings/tulsi-harsh-wedding/bridal-couple-highlight.mp4',
    thumbnail: '/thumbnails/films/wedding-highlight-2816-thumb.jpg',
    duration: '01:08',
    featured: true,
    description:
      'Red bridal lehenga portraits, joyful rituals, and warm candid embraces amid lush tropical foliage.',
  },
  {
    id: 'film-wedding-rituals-2809',
    title: 'Sacred Wedding Rituals',
    category: 'Wedding Highlights',
    categorySlug: 'wedding-highlights',
    src: '/videos/weddings/maharashtrian-wedding/wedding-rituals-film.mp4',
    expectedPath: '/videos/weddings/maharashtrian-wedding/wedding-rituals-film.mp4',
    thumbnail: '/thumbnails/films/wedding-rituals-2809-thumb.jpg',
    duration: '00:52',
    featured: true,
    description:
      'Hand-in-hand mandap vows, sacred Maharashtrian rituals, and heartfelt family blessings with original audio.',
  },
  {
    id: 'film-reception-entry-2896',
    title: 'Reception Grand Entry',
    category: 'Event Films',
    categorySlug: 'event-films',
    src: '/videos/events/sanant-sakshi-reception/reception-grand-entry.mp4',
    expectedPath: '/videos/events/sanant-sakshi-reception/reception-grand-entry.mp4',
    thumbnail: '/thumbnails/films/reception-entry-2896-thumb.jpg',
    duration: '00:37',
    featured: true,
    description:
      'A cinematic reception entrance framed by glowing clouds of mist and towering cold-pyro sparkler fountains.',
  },
  {
    id: 'film-prewedding-01',
    title: 'Pre-Wedding Film — Story 01',
    category: 'Pre-Wedding Films',
    categorySlug: 'pre-wedding-films',
    src: '/videos/pre-wedding/pre-wedding-film.mp4',
    expectedPath: '/videos/pre-wedding/pre-wedding-film.mp4',
    thumbnail: '/thumbnails/films/prewedding-film-thumb.jpg',
    duration: '00:42',
    featured: true,
    description:
      'Candid laughter, traditional silk charm, and genuine connection filmed in soft natural light.',
  },
  {
    id: 'film-wedding-teaser-01',
    title: 'Wedding Teaser — Story 01',
    category: 'Wedding Teasers',
    categorySlug: 'wedding-teasers',
    src: '/videos/weddings/wedding-story-01/wedding-teaser.mp4',
    expectedPath: '/videos/weddings/wedding-story-01/wedding-teaser.mp4',
    thumbnail: '/thumbnails/films/wedding-teaser-thumb.jpg',
    duration: '00:49',
    featured: true,
    description:
      'A cinematic wedding teaser weaving joyful outdoor portraits and heritage celebration details.',
  },
  {
    id: 'film-wedding-varmala-2817',
    title: 'Entry & Varmala Film',
    category: 'Wedding Teasers',
    categorySlug: 'wedding-teasers',
    src: '/videos/weddings/tulsi-harsh-wedding/couple-portrait-film.mp4',
    expectedPath: '/videos/weddings/tulsi-harsh-wedding/couple-portrait-film.mp4',
    thumbnail: '/thumbnails/films/wedding-varmala-2817-thumb.jpg',
    duration: '00:38',
    featured: true,
    description:
      'Graceful bridal entry and rose-petal varmala framed beneath sculpted heritage arches.',
  },
  {
    id: 'film-wedding-portrait-2808',
    title: 'Wedding Couple & Varmala',
    category: 'Wedding Highlights',
    categorySlug: 'wedding-highlights',
    src: '/videos/weddings/wedding-story-02/wedding-couple-portrait.mp4',
    expectedPath: '/videos/weddings/wedding-story-02/wedding-couple-portrait.mp4',
    thumbnail: '/thumbnails/films/wedding-portrait-2808-thumb.jpg',
    duration: '00:56',
    featured: false,
    description:
      'Dreamy backlit bridal smiles, varmala celebration, and tender outdoor couple moments.',
  },
  {
    id: 'film-wedding-couple-2806',
    title: 'Maharashtrian Couple Film',
    category: 'Couple Films',
    categorySlug: 'couple-films',
    src: '/videos/weddings/maharashtrian-wedding/wedding-couple-film.mp4',
    expectedPath: '/videos/weddings/maharashtrian-wedding/wedding-couple-film.mp4',
    thumbnail: '/thumbnails/films/wedding-couple-2806-thumb.jpg',
    duration: '00:30',
    featured: false,
    description:
      'Warm sunlit portraits of a Maharashtrian bride and groom framed in vibrant silk and golden drapes.',
  },
  {
    id: 'film-couple-reception-01',
    title: 'Sangeet & Reception — Story 01',
    category: 'Couple Films',
    categorySlug: 'couple-films',
    src: '/videos/weddings/wedding-story-01/reception.mp4',
    expectedPath: '/videos/weddings/wedding-story-01/reception.mp4',
    thumbnail: '/thumbnails/films/reception-film-thumb.jpg',
    duration: '00:43',
    featured: false,
    description:
      'Timeless monochrome celebration footage capturing evening dance energy and family joy.',
  },
  {
    id: 'film-sangeet-dance-2810',
    title: 'Sangeet Night Highlights',
    category: 'Event Films',
    categorySlug: 'event-films',
    src: '/videos/events/sanant-sakshi-reception/sangeet-couple-dance.mp4',
    expectedPath: '/videos/events/sanant-sakshi-reception/sangeet-couple-dance.mp4',
    thumbnail: '/thumbnails/films/sangeet-dance-2810-thumb.jpg',
    duration: '00:43',
    featured: false,
    description:
      'Energetic stage choreography, glowing lights, and joyful celebration from an unforgettable sangeet evening.',
  },
  {
    id: 'film-sangeet-pyro-2811',
    title: 'Sangeet Pyro & Dance Film',
    category: 'Event Films',
    categorySlug: 'event-films',
    src: '/videos/events/sanant-sakshi-reception/sangeet-celebration.mp4',
    expectedPath: '/videos/events/sanant-sakshi-reception/sangeet-celebration.mp4',
    thumbnail: '/thumbnails/films/sangeet-pyro-2811-thumb.jpg',
    duration: '00:42',
    featured: false,
    description:
      'Night fireworks, stage pyrotechnics, and high-energy dance floor memories preserved with crisp original audio.',
  },
  {
    id: 'film-event-01',
    title: 'Event Highlight — Live Stage',
    category: 'Event Films',
    categorySlug: 'event-films',
    src: '/videos/events/corporate-event-01/event-highlight.mp4',
    expectedPath: '/videos/events/corporate-event-01/event-highlight.mp4',
    thumbnail: '/thumbnails/films/event-film-thumb.jpg',
    duration: '00:51',
    featured: false,
    description:
      'High-energy live music, stage lighting, and joyful celebration highlights filmed with crisp original sound.',
  },
  {
    id: 'film-baraat-reel-2897',
    title: 'Baraat & Celebration Reel',
    category: 'Short Cinematic Reels',
    categorySlug: 'reels',
    src: '/videos/weddings/wedding-story-02/bridal-garden-reel.mp4',
    expectedPath: '/videos/weddings/wedding-story-02/bridal-garden-reel.mp4',
    thumbnail: '/thumbnails/films/baraat-reel-2897-thumb.jpg',
    duration: '00:49',
    featured: false,
    description:
      'Vibrant baraat dancing, groom portraits, and celebratory family warmth edited into an upbeat reel.',
  },
];
