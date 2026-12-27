import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Container from '../common/Container';
import ImageWithLoader from '../common/ImageWithLoader';
import Button from '../common/Button';
import { siteConfig } from '../../config/siteConfig';

export default function AboutPreview() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 bg-editorial-linen border-y border-[#292522]/8 overflow-x-clip"
    >
      <Container wide>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 order-2 lg:order-1 max-w-xl"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
              The Studio
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] text-[#292522]">
              Behind Every Photograph Is a Story.
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.9] text-[#766B63] font-light">
              We believe great imagery comes from trust, calm presence, and genuine curiosity.
              Our team works discreetly alongside couples, families, and event hosts—blending
              fine-art portraiture with natural documentary storytelling.
            </p>
            <p className="text-[15px] sm:text-base leading-[1.9] text-[#766B63] font-light">
              Every project is thoughtfully planned, photographed with consistent natural tones,
              and carefully curated so the final gallery feels deeply personal.
            </p>

            {/* Compact factual studio milestones */}
            <div className="pt-2 grid grid-cols-3 gap-4 sm:gap-6 max-w-md border-t border-[#292522]/12">
              <div className="pt-4">
                <p className="font-serif text-2xl sm:text-3xl font-light text-[#292522] leading-none">
                  2019
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                  Since
                </p>
              </div>
              <div className="pt-4">
                <p className="font-serif text-2xl sm:text-3xl font-light text-[#292522] leading-none">
                  7+
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                  Years
                </p>
              </div>
              <div className="pt-4">
                <p className="font-serif text-2xl sm:text-3xl font-light text-[#292522] leading-none">
                  250+
                </p>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                  Projects
                </p>
              </div>
            </div>

            <div className="pt-3">
              <Button to="/about" variant="secondary">
                About Us
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="lg:col-span-6 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[460px] sm:max-w-[500px]">
              {/* Subtle offset editorial frame */}
              <motion.div
                style={{ y: frameY }}
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 w-full h-full border border-[#9A8170]/35 pointer-events-none"
              />

              <div className="relative bg-[#EAE3DA] shadow-[0_24px_60px_-28px_rgba(29,27,25,0.28)]">
                <ImageWithLoader
                  src="/images/about/saurabh-ingle.jpg"
                  alt="Saurabh Ingle — Founder, Photographer and Videographer holding telephoto lens"
                  aspectRatio="3 / 4"
                  objectPosition="center 75%"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#292522]/12 pt-3">
                <p className="font-serif text-lg font-light text-[#292522]">
                  Saurabh Ingle
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#766B63]">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
