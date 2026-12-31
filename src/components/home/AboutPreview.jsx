import React from 'react';
import { motion } from 'motion/react';
import { Aperture, HeartHandshake, Sparkles, Clock } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';
import { siteConfig } from '../../config/siteConfig';

const studioPillars = [
  {
    number: '01',
    icon: Aperture,
    title: 'Editorial Composition',
    detail: 'Thoughtful framing and natural light shaped to age gracefully.',
  },
  {
    number: '02',
    icon: HeartHandshake,
    title: 'Calm Presence',
    detail: 'Discreet guidance that keeps every celebration effortless.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Honest Emotion',
    detail: 'Real glances and laughter preserved without stiff staging.',
  },
  {
    number: '04',
    icon: Clock,
    title: 'Timeless Grading',
    detail: 'Warm, true-to-life tones across galleries and cinema films.',
  },
];

export default function AboutPreview() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-editorial-linen border-y border-[#292522]/8 overflow-x-clip">
      <Container wide>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 max-w-xl"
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

          {/* Editorial Studio Craft Panel replacing portrait photo */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative bg-[#F7F4EF] border border-[#292522]/12 p-7 sm:p-10 shadow-[0_24px_60px_-30px_rgba(29,27,25,0.22)]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-[#9A8170]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-[#9A8170]"
              />

              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#292522]/10">
                <div className="flex items-center gap-3">
                  <img
                    src={siteConfig.logoPath}
                    alt="SSI"
                    className="h-8 w-auto object-contain shrink-0"
                  />
                  <span aria-hidden="true" className="h-6 w-[1px] bg-[#9A8170]/45" />
                  <div>
                    <p className="font-serif text-xl text-[#292522] leading-none">
                      Our Craft
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.26em] text-[#9A8170] mt-1">
                      Photography &amp; Cinema
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-[10px] uppercase tracking-[0.22em] text-[#766B63]">
                  Est. 2019
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7">
                {studioPillars.map(({ number, icon: Icon, title, detail }) => (
                  <div key={number} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-xl text-[#9A8170] font-light tabular-nums">
                        {number}
                      </span>
                      <Icon className="w-4 h-4 text-[#292522]/65" strokeWidth={1.4} />
                    </div>
                    <h3 className="font-serif text-xl font-light text-[#292522] leading-snug">
                      {title}
                    </h3>
                    <p className="text-xs sm:text-[13px] leading-[1.7] text-[#766B63] font-light">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-[#292522]/10 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.24em] text-[#766B63]">
                <span>Saurabh Ingle</span>
                <span>{siteConfig.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
