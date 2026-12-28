import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { servicesData } from '../data/servicesData';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ImageWithLoader from '../components/common/ImageWithLoader';
import BookingCTA from '../components/home/BookingCTA';

export default function Services() {
  useDocumentTitle(
    'Photography & Cinematography Services in Akola, Pune & Nashik',
    'Wedding photography, cinematic wedding films, pre-wedding shoots, maternity, baby shower, newborn, birthday, portrait, and event photography services by Saurabh Ingle Photography.'
  );

  return (
    <>
      <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
        <Container wide>
          <SectionHeading
            eyebrow="What We Offer"
            title="Photography & Cinematography Services"
            description="Thoughtful visual storytelling tailored to weddings, family milestones, editorial portraits, and corporate gatherings."
            align="center"
            as="h1"
            className="mb-20"
          />

          <div className="space-y-20 sm:space-y-28">
            {servicesData.map((service, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <motion.article
                  key={service.slug}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.75 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className="block overflow-hidden bg-[#EAE3DA] group"
                    >
                      <ImageWithLoader
                        src={service.heroImage}
                        alt={service.title}
                        aspectRatio={idx === 6 ? '16 / 10' : '3 / 4'}
                        objectPosition={idx === 0 || idx === 1 ? 'center 20%' : 'center'}
                        className="transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 max-w-xl ${
                      reversed ? 'lg:order-1 lg:ml-auto' : 'lg:order-2'
                    }`}
                  >
                    <span className="text-[11px] uppercase tracking-[0.26em] text-[#9A8170] font-medium tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {service.shortLabel}
                    </span>
                    <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#292522] leading-[1.1]">
                      <Link
                        to={`/services/${service.slug}`}
                        className="hover:text-[#9A8170] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>
                    <p className="text-[15px] leading-[1.85] text-[#766B63] font-light">
                      {service.intro}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-[#292522]/10 text-sm text-[#292522]/85 font-light">
                      {service.includes.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#9A8170] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 flex flex-wrap items-center gap-6">
                      <Link
                        to={`/services/${service.slug}`}
                        className="text-[11px] uppercase tracking-[0.22em] text-[#292522] hover:text-[#9A8170] editorial-link"
                      >
                        Explore Service <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to={`/portfolio/${service.categorySlug}`}
                        className="text-[11px] uppercase tracking-[0.22em] text-[#766B63] hover:text-[#292522] transition-colors"
                      >
                        View Portfolio
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      <BookingCTA
        title="Need a Tailored Coverage Plan?"
        description="Share your schedule and creative goals — we will recommend the right photography and film setup."
      />
    </>
  );
}
