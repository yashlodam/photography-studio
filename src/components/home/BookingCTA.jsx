import React from 'react';
import { motion } from 'motion/react';
import Button from '../common/Button';
import FloatingLightMotes from '../common/FloatingLightMotes';
import { getOptimizedImage } from '../../utils/imageVariants';

export default function BookingCTA({
  title = "Let's Create Memories That Last Forever.",
  description = 'Have a celebration coming up? We would love to hear your story.',
  primaryLabel = 'Book Your Shoot',
  primaryTo = '/contact',
  secondaryLabel = 'View Packages',
  secondaryTo = '/packages',
}) {
  const ctaImage = getOptimizedImage('/images/portfolio/pre-wedding/hills-pre-wedding/img-2867.jpeg');

  return (
    <section className="relative py-24 sm:py-32 lg:py-36 overflow-hidden bg-[#1D1B19] text-[#FFFFFF]">
      <picture className="absolute inset-0 w-full h-full">
        {ctaImage.srcSet && (
          <source type="image/webp" srcSet={ctaImage.srcSet} sizes="100vw" />
        )}
        <img
          src={ctaImage.src}
          alt="Couple holding hands joyfully across misty Sahyadri green hills captured by Saurabh Ingle"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1D1B19]/88 via-[#1D1B19]/58 to-[#1D1B19]/75"
      />
      <FloatingLightMotes variant="dark" className="z-[5]" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8DED2] font-medium block">
            Begin Your Enquiry
          </span>
          <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[4rem] leading-[1.06] text-[#FFFFFF]">
            {title}
          </h2>
          <p className="text-[15px] sm:text-base leading-[1.85] text-[#F7F4EF]/85 font-light max-w-xl mx-auto">
            {description}
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button to={primaryTo} variant="light" size="lg">
              {primaryLabel}
            </Button>
            <Button to={secondaryTo} variant="lightOutline" size="lg">
              {secondaryLabel}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
