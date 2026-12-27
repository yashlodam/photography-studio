import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Container from '../common/Container';
import ImageWithLoader from '../common/ImageWithLoader';
import Button from '../common/Button';

export default function Introduction() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const frameY = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <section
      ref={sectionRef}
      id="studio-intro"
      className="py-16 sm:py-24 lg:py-28 bg-editorial-dots overflow-x-clip"
    >
      <Container wide>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial Photograph with Subtle Scroll Parallax Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative z-0"
          >
            <div className="relative">
              <ImageWithLoader
                src="/images/home/intro-editorial.jpeg"
                alt="Smiling couple portrait in emerald silk saree and mustard kurta captured by Saurabh Ingle"
                aspectRatio="3 / 4"
                objectPosition="center 20%"
                wrapperClassName="relative z-10"
              />
              <motion.div
                aria-hidden="true"
                style={{ y: frameY }}
                className="hidden sm:block absolute -bottom-6 -right-6 w-2/3 h-2/3 border border-[#9A8170]/45 z-0"
              />
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-12 xl:pl-16 space-y-6 max-w-2xl"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
              Our Philosophy
            </span>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.08] text-[#292522]">
              Where Every Story Becomes a Beautiful Memory.
            </h2>
            <p className="text-[15px] sm:text-base leading-[1.9] text-[#766B63] font-light">
              We approach photography and cinematography with quiet patience and an editorial eye.
              Rather than staging stiff moments, we observe natural light, genuine emotion, and
              the delicate details unfolding between family and loved ones.
            </p>
            <p className="text-[15px] sm:text-base leading-[1.9] text-[#766B63] font-light">
              From intimate wedding vows and windswept pre-wedding portraits to serene maternity
              sessions and milestone celebrations, our work is crafted to feel as honest decades
              from now as the day it was captured.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-5">
              <Button to="/about" variant="secondary" className="w-full sm:w-auto min-h-[46px]">
                Our Story
              </Button>
              <Button to="/services" variant="primary" className="w-full sm:w-auto min-h-[46px]">
                View Services
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
