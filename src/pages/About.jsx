import React from 'react';
import { motion } from 'motion/react';
import {
  Camera,
  Film,
  SlidersHorizontal,
  Compass,
  Aperture,
  HeartHandshake,
  Sparkles,
  Clock,
  Check,
  MapPin,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ImageWithLoader from '../components/common/ImageWithLoader';
import Button from '../components/common/Button';
import FloatingLightMotes from '../components/common/FloatingLightMotes';
import PhotographyProcess from '../components/home/PhotographyProcess';
import BookingCTA from '../components/home/BookingCTA';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/mediaUtils';

const ownerStats = [
  { value: '2019', label: 'Working Since' },
  { value: '7 Years', label: 'Experience' },
  { value: '250+', label: 'Projects Completed' },
];

const leftSkills = [
  {
    number: '01',
    title: 'Photography',
    description:
      'Expertise in portrait photography, pre-wedding shoots, weddings, and event photography with timeless framing.',
    icon: Camera,
  },
  {
    number: '02',
    title: 'Videography',
    description:
      'Capturing your special moments through cinematic videos for weddings, engagements, and special occasions.',
    icon: Film,
  },
];

const rightSkills = [
  {
    number: '03',
    title: 'Editing & Post-Production',
    description:
      'Skilled in video editing, cinematic visuals, color finishing, and audio mixing to elevate every story.',
    icon: SlidersHorizontal,
  },
  {
    number: '04',
    title: 'Motion & Stability',
    description:
      'Capturing smooth, dynamic shots using advanced camera movement and stabilization techniques.',
    icon: Compass,
  },
];

const experienceRoles = [
  {
    title: 'Photographer',
    description:
      'Experienced in weddings, engagements, baby showers, maternity shoots, portraits, and event photography—combining creativity, emotion, and professional quality.',
    highlights: [
      'Weddings & Pre-Weddings',
      'Maternity & Baby Showers',
      'Portraits & Events',
    ],
  },
  {
    title: 'Wedding & Lifestyle Videographer',
    description:
      'Created visually compelling films for weddings, pre-weddings, engagement ceremonies, baby showers, and private events—preserving unforgettable memories.',
    highlights: [
      'Wedding Highlights & Teasers',
      'Pre-Wedding & Couple Films',
      'Private & Event Films',
    ],
  },
];

const values = [
  {
    icon: Aperture,
    title: 'Editorial Restraint',
    description:
      'Timeless composition, harmonious natural tones, and thoughtful framing that ages gracefully.',
  },
  {
    icon: HeartHandshake,
    title: 'Calm Presence',
    description:
      'An unobtrusive, warm approach that keeps couples, families, and guests comfortable and unhurried.',
  },
  {
    icon: Sparkles,
    title: 'Honest Emotion',
    description:
      'Prioritizing real glances, quiet anticipation, and authentic celebration over forced poses.',
  },
  {
    icon: Clock,
    title: 'Lasting Storytelling',
    description:
      'Curated galleries and cinematic films crafted to preserve the atmosphere of every chapter.',
  },
];

export default function About() {
  useDocumentTitle(
    'About Saurabh Ingle',
    'Meet Saurabh Ingle — photographer and videographer working since 2019 with 7 years of experience and 250+ completed projects across Akola, Pune, and Nashik.'
  );

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* 1. Founder Hero — Text Left, Real Owner Portrait Right */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 lg:pb-28 bg-editorial-dots overflow-x-clip">
        <Container wide>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Greeting, Bio, Verified Stats & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span aria-hidden="true" className="w-8 h-[1px] bg-[#9A8170]" />
                <span className="text-[10.5px] uppercase tracking-[0.28em] text-[#9A8170] font-medium">
                  About Me
                </span>
                <span className="text-[#9A8170]/60">&middot;</span>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                  <MapPin className="w-3 h-3 text-[#9A8170]" strokeWidth={1.6} />
                  {siteConfig.location}
                </span>
              </div>

              <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.03] tracking-[-0.02em] text-[#292522]">
                Hello! I’m{' '}
                <em className="italic font-normal text-[#9A8170]">Saurabh Ingle.</em>
              </h1>

              <p className="text-[15px] sm:text-[17px] leading-[1.88] text-[#292522]/85 font-light max-w-2xl">
                Welcome! I’m <strong>SAURABH INGLE</strong>, a photographer and videographer
                passionate about capturing genuine emotions and unforgettable moments. I strive to
                capture authentic emotions, beautiful pictures, and the stories that last forever.
              </p>

              {/* Verified Experience Highlights */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 pb-2 border-t border-b border-[#292522]/12 max-w-xl">
                {ownerStats.map((stat) => (
                  <div key={stat.label} className="space-y-1 py-2">
                    <p className="font-serif text-3xl sm:text-4xl font-light text-[#292522] leading-none tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#766B63]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Button to="/portfolio" variant="primary" className="group min-h-[46px]">
                  <span>Explore Portfolio</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Button>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[46px] border border-[#292522]/35 text-[11px] uppercase tracking-[0.22em] font-medium text-[#292522] hover:bg-[#292522] hover:text-[#FFFFFF] transition-all duration-300"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                    <span>Connect on WhatsApp</span>
                  </a>
                ) : (
                  <Button to="/contact" variant="secondary" className="min-h-[46px]">
                    Book Your Shoot
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Right: Editorial Studio Snapshot Card (replaces portrait photo, preserves all bio & stats) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-center lg:items-end"
            >
              <div className="relative w-full max-w-[440px] bg-[#FFFFFF]/80 border border-[#292522]/12 p-7 sm:p-9 shadow-[0_24px_60px_-28px_rgba(41,37,34,0.28)] space-y-6">
                {/* Viewfinder corner marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-[#9A8170]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[1px] -right-[1px] w-4 h-4 border-t-2 border-r-2 border-[#9A8170]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b-2 border-l-2 border-[#9A8170]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-[#9A8170]"
                />

                <div className="flex items-center gap-3.5 pb-5 border-b border-[#292522]/10">
                  <img
                    src={siteConfig.logoPath}
                    alt="SSI"
                    className="h-9 w-auto object-contain shrink-0"
                  />
                  <span aria-hidden="true" className="h-7 w-[1px] bg-[#9A8170]/45" />
                  <div>
                    <p className="font-serif text-2xl font-light text-[#292522] leading-none">
                      Studio Profile
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.26em] text-[#9A8170] mt-1">
                      Founder &amp; Lead Visual Storyteller
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#9A8170] font-medium">
                    Specializations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Weddings',
                      'Pre-Wedding',
                      'Engagement',
                      'Cinematic Films',
                      'Maternity',
                      'Baby Shower',
                      'Newborn',
                      'Birthdays & Events',
                    ].map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 bg-[#F7F4EF] border border-[#292522]/12 text-[10px] uppercase tracking-[0.16em] text-[#292522]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-[#292522]/10 space-y-2.5 text-sm font-light text-[#766B63]">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.22em]">Service Areas</span>
                    <span className="text-[#292522] text-right">{siteConfig.location}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[10px] uppercase tracking-[0.22em]">Experience</span>
                    <span className="text-[#292522]">Since 2019 · 250+ Projects</span>
                  </div>
                  {siteConfig.contactPhone && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[10px] uppercase tracking-[0.22em]">Direct Call</span>
                      <a
                        href={`tel:${siteConfig.contactPhone.replace(/\s+/g, '')}`}
                        className="text-[#292522] hover:text-[#9A8170] transition-colors"
                      >
                        {siteConfig.contactPhone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* 2. Personal Skills Showcase */}
      <section className="py-16 sm:py-24 lg:py-28 bg-editorial-linen border-y border-[#292522]/10">
        <Container wide>
          <SectionHeading
            eyebrow="Take the Best Quality Services"
            title="Personal Skills"
            description="Combining calm on-site direction, smooth camera movement, and refined post-production into every film and gallery."
            align="center"
            className="mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Skills */}
            <div className="lg:col-span-4 space-y-6">
              {leftSkills.map(({ number, title, description, icon: Icon }) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65 }}
                  className="bg-[#F7F4EF]/90 border border-[#292522]/10 p-6 sm:p-7 space-y-3 hover:border-[#9A8170]/45 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-[#9A8170] font-light tabular-nums">
                      {number}
                    </span>
                    <Icon className="w-5 h-5 text-[#292522]/75" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-serif text-2xl font-light text-[#292522]">{title}</h3>
                  <p className="text-sm leading-[1.75] text-[#766B63] font-light">{description}</p>
                </motion.div>
              ))}
            </div>

            {/* Center Real Couple Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-4 max-w-[340px] mx-auto w-full"
            >
              <div className="bg-[#FFFFFF]/80 border border-[#292522]/12 p-3 shadow-[0_20px_50px_-28px_rgba(41,37,34,0.32)]">
                <ImageWithLoader
                  src="/images/about/skills-couple.jpg"
                  alt="Couple embracing during traditional wedding portrait by Saurabh Ingle"
                  aspectRatio="1 / 1"
                  objectPosition="center 20%"
                />
              </div>
            </motion.div>

            {/* Right Skills */}
            <div className="lg:col-span-4 space-y-6">
              {rightSkills.map(({ number, title, description, icon: Icon }) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.65 }}
                  className="bg-[#F7F4EF]/90 border border-[#292522]/10 p-6 sm:p-7 space-y-3 hover:border-[#9A8170]/45 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-[#9A8170] font-light tabular-nums">
                      {number}
                    </span>
                    <Icon className="w-5 h-5 text-[#292522]/75" strokeWidth={1.4} />
                  </div>
                  <h3 className="font-serif text-2xl font-light text-[#292522]">{title}</h3>
                  <p className="text-sm leading-[1.75] text-[#766B63] font-light">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Work Experience — Dark Cinema Feature */}
      <section className="relative py-16 sm:py-24 lg:py-28 bg-[#1D1B19] text-[#FFFFFF] overflow-hidden">
        <FloatingLightMotes variant="dark" className="z-0" />
        <Container wide className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-14">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
                Journey Since 2019
              </span>
              <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#FFFFFF]">
                Work Experience
              </h2>
              <p className="text-[15px] sm:text-base leading-[1.85] text-[#E8DED2]/80 font-light max-w-xl">
                Working as a freelance photographer since <strong>2019</strong>, with{' '}
                <strong>7 years of experience</strong> in photography and cinematography, and
                delivering <strong>250+ projects</strong> across weddings, celebrations, and
                editorial portrait sessions.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="max-w-[440px] lg:ml-auto border border-[#FFFFFF]/15 p-2.5 bg-[#FFFFFF]/5">
                <ImageWithLoader
                  src="/images/about/experience-couple.jpg"
                  alt="Joyful couple portrait captured by Saurabh Ingle"
                  aspectRatio="3 / 2"
                  objectPosition="center 20%"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {experienceRoles.map((role) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65 }}
                className="border border-[#9A8170]/35 bg-[#FFFFFF]/[0.04] p-7 sm:p-9 space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full border border-[#9A8170]/60 bg-[#9A8170]/15 flex items-center justify-center text-[#E8DED2] shrink-0">
                    <Check className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-serif text-3xl font-light text-[#FFFFFF]">{role.title}</h3>
                </div>
                <p className="text-sm sm:text-[15px] leading-[1.85] text-[#E8DED2]/75 font-light">
                  {role.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {role.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 border border-[#FFFFFF]/15 text-[10px] uppercase tracking-[0.18em] text-[#E8DED2]/85"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. Philosophy & Core Values */}
      <section className="py-16 sm:py-24 lg:py-28 bg-editorial-dots">
        <Container wide>
          <SectionHeading
            eyebrow="Our Values"
            title="Why Families & Couples Choose Us"
            align="center"
            className="mb-12 sm:mb-14"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-7 xl:p-8 bg-[#FFFFFF]/80 border border-[#292522]/10 space-y-4 hover:border-[#9A8170]/45 transition-colors"
              >
                <Icon className="w-5 h-5 text-[#9A8170]" strokeWidth={1.4} />
                <h3 className="font-serif text-2xl font-light text-[#292522]">{title}</h3>
                <p className="text-sm leading-[1.75] text-[#766B63] font-light">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Featured Real Work & Studio Locations */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-t border-[#292522]/8">
        <Container wide>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <ImageWithLoader
                src="/images/home/intro-editorial.jpeg"
                alt="Smiling couple portrait in emerald green saree and mustard kurta captured by Saurabh Ingle"
                aspectRatio="3 / 4"
                objectPosition="center 20%"
                wrapperClassName="max-w-md mx-auto lg:mx-0"
              />
            </div>
            <div className="lg:col-span-6 space-y-6 max-w-xl">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
                Studio Coverage
              </span>
              <h2 className="font-serif font-light text-4xl sm:text-5xl text-[#292522] leading-[1.08]">
                Crafting Honest Stories Across Maharashtra.
              </h2>
              <p className="text-[15px] leading-[1.85] text-[#766B63] font-light">
                Available for weddings, pre-wedding films, maternity shoots, baby showers,
                portraits, and private events across{' '}
                <strong className="font-medium text-[#292522]">
                  {siteConfig.serviceAreas.join(', ')}
                </strong>
                , as well as travel assignments upon request.
              </p>
              <div className="pt-2 flex flex-wrap gap-3.5">
                <Button to="/services" variant="primary">
                  Explore Services
                </Button>
                <Button to="/contact" variant="secondary">
                  Check Date Availability
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PhotographyProcess />

      <BookingCTA />
    </>
  );
}
