import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '../common/SocialIcons';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ImageWithLoader from '../common/ImageWithLoader';
import { siteConfig } from '../../config/siteConfig';

// Curated static previews (not a live Instagram API feed).
// Once individual Instagram post URLs are provided, add `postUrl` to each entry.
const previewItems = [
  {
    id: 'ig-1',
    src: '/images/portfolio/weddings/maharashtrian-wedding/img-2836.jpeg',
    alt: 'Maharashtrian bride and groom smiling softly in sunlit garden',
    postUrl: '',
  },
  {
    id: 'ig-2',
    src: '/images/portfolio/pre-wedding/hills-pre-wedding/img-2874.jpeg',
    alt: 'Couple holding sunflowers amid misty Sahyadri mountain hills',
    postUrl: '',
  },
  {
    id: 'ig-3',
    src: '/images/portfolio/engagement/ring-exchange-engagement/img-2916.jpeg',
    alt: 'Bride smiling warmly during intimate outdoor ring exchange ceremony',
    postUrl: '',
  },
  {
    id: 'ig-4',
    src: '/images/portfolio/events/sanant-sakshi-reception/img-2851.jpeg',
    alt: 'Editorial evening reception couple portrait in ivory gown and black sherwani',
    postUrl: '',
  },
  {
    id: 'ig-5',
    src: '/images/portfolio/family/golden-hour-family/img-2927.webp',
    alt: 'Smiling parents outdoors with toddler riding on father shoulders at sunset',
    postUrl: '',
  },
  {
    id: 'ig-6',
    src: '/images/portfolio/birthdays/turning-one-birthday/img-2946.jpeg',
    alt: 'Joyful one-year-old holding plush teddy beside ivory birthday playhouse',
    postUrl: '',
  },
];

export default function InstagramGallery() {
  if (!siteConfig.features.showInstagramSection) return null;

  const instagramUrl = siteConfig.social.instagram;

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-editorial-linen border-t border-[#292522]/8">
      <Container wide>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <SectionHeading
            eyebrow={siteConfig.social.instagramHandle || 'Selected Journal Frames'}
            title="Follow Our Journey."
            description="A curated glimpse of recent stories, behind-the-scenes details, and quiet frames."
          />

          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 border border-[#292522]/30 text-[11px] uppercase tracking-[0.22em] text-[#292522] hover:bg-[#292522] hover:text-[#FFFFFF] transition-colors self-start md:self-auto"
            >
              <InstagramIcon className="w-4 h-4" strokeWidth={1.5} />
              Follow on Instagram
            </a>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {previewItems.map((item, idx) => {
            const href = item.postUrl || instagramUrl;
            const inner = (
              <>
                <ImageWithLoader
                  src={item.src}
                  alt={item.alt}
                  aspectRatio="3 / 4"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {href && (
                  <span className="absolute inset-0 bg-[#1D1B19]/0 group-hover:bg-[#1D1B19]/30 transition-colors flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                )}
              </>
            );

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block overflow-hidden bg-[#EAE3DA]"
                    aria-label={item.alt}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="group relative block overflow-hidden bg-[#EAE3DA]">
                    {inner}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
