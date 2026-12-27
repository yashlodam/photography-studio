/**
 * Centralized Photography Packages Data
 * ---------------------------------------------------------------------------
 * Do NOT publish unconfirmed prices or deliverable counts. Keep pricing set to
 * "Contact for Pricing" / "Request a Custom Quote" until confirmed by the studio.
 */

export const packageCategories = [
  { id: 'weddings', label: 'Weddings & Cinematography' },
  { id: 'pre-wedding', label: 'Pre-Wedding & Engagement' },
  { id: 'family-milestones', label: 'Maternity, Baby & Family' },
  { id: 'corporate-events', label: 'Corporate & Events' },
];

export const packagesData = {
  weddings: [
    {
      tier: 'Essential',
      subtitle: 'Focused coverage for intimate ceremonies',
      pricingLabel: 'Contact for Pricing',
      featured: false,
      highlights: [
        'Tailored event-day photography duration',
        'Dedicated lead photographer coverage',
        'Curated high-resolution edited photograph gallery',
        'Travel arrangements discussed during consultation',
      ],
    },
    {
      tier: 'Signature',
      subtitle: 'Balanced photography & cinematic storytelling',
      pricingLabel: 'Request a Custom Quote',
      featured: true,
      highlights: [
        'Expanded photography and cinematography team',
        'Multi-ceremony candid & portrait documentation',
        'Edited photo gallery plus cinematic highlight film option',
        'Heirloom printed album consultation available',
      ],
    },
    {
      tier: 'Premium',
      subtitle: 'Comprehensive multi-day wedding documentation',
      pricingLabel: 'Request a Custom Quote',
      featured: false,
      highlights: [
        'Full multi-day photography & film crew',
        'Wedding teaser, highlight film & ritual clips options',
        'Curated luxury album design options',
        'Destination travel planning upon request',
      ],
    },
  ],
  'pre-wedding': [
    {
      tier: 'Essential',
      subtitle: 'Simple outdoor or studio couple session',
      pricingLabel: 'Contact for Pricing',
      featured: false,
      highlights: [
        'Single-session photography coverage',
        'Location & neutral styling consultation',
        'Edited high-resolution couple gallery',
      ],
    },
    {
      tier: 'Signature',
      subtitle: 'Editorial photography & short couple film',
      pricingLabel: 'Request a Custom Quote',
      featured: true,
      highlights: [
        'Photography and cinematography duo',
        'Multiple looks or golden-hour location transitions',
        'Curated gallery plus short cinematic teaser film option',
      ],
    },
    {
      tier: 'Premium',
      subtitle: 'Destination-inspired creative storytelling',
      pricingLabel: 'Request a Custom Quote',
      featured: false,
      highlights: [
        'Custom creative direction & full-day production',
        'Dedicated photo and film crew',
        'Custom-graded couple film & print-ready archive',
      ],
    },
  ],
  'family-milestones': [
    {
      tier: 'Essential',
      subtitle: 'Calm portrait session for key milestones',
      pricingLabel: 'Contact for Pricing',
      featured: false,
      highlights: [
        'Ideal for maternity, newborn, or portrait sessions',
        'Natural-light pacing for relaxed expressions',
        'Curated edited digital gallery',
      ],
    },
    {
      tier: 'Signature',
      subtitle: 'Complete celebration & portrait coverage',
      pricingLabel: 'Request a Custom Quote',
      featured: true,
      highlights: [
        'Ideal for baby showers, birthdays & anniversaries',
        'Candid gathering moments plus family portraits',
        'Optional short highlight video clip',
      ],
    },
    {
      tier: 'Premium',
      subtitle: 'Combined maternity-to-newborn storytelling',
      pricingLabel: 'Request a Custom Quote',
      featured: false,
      highlights: [
        'Custom multi-session family milestone plan',
        'Priority scheduling and creative guidance',
        'Heirloom album & fine-art print options',
      ],
    },
  ],
  'corporate-events': [
    {
      tier: 'Essential',
      subtitle: 'Portraits & compact event documentation',
      pricingLabel: 'Contact for Pricing',
      featured: false,
      highlights: [
        'Individual executive portraits or brief event coverage',
        'Consistent, natural editorial grading',
        'Digital delivery ready for web & press use',
      ],
    },
    {
      tier: 'Signature',
      subtitle: 'Full event photography & atmosphere',
      pricingLabel: 'Request a Custom Quote',
      featured: true,
      highlights: [
        'Speaker, guest, decor, and venue coverage',
        'Multi-photographer scaling for larger gatherings',
        'Optional event recap video film',
      ],
    },
    {
      tier: 'Premium',
      subtitle: 'Ongoing brand & conference storytelling',
      pricingLabel: 'Request a Custom Quote',
      featured: false,
      highlights: [
        'Multi-day conference or brand campaign team',
        'Coordinated stills and cinematic video production',
        'Custom licensing and delivery timeline options',
      ],
    },
  ],
};
