import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ImageWithLoader from '../common/ImageWithLoader';
import { homeCategoryCards } from '../../data/portfolioData';

export default function PhotographyCategories() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-editorial-linen border-y border-[#292522]/8">
      <Container wide>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Photography Collections"
            title="Explore Our World."
            description="Every celebration has its own story. Let us capture yours."
          />
          <Link
            to="/portfolio"
            className="text-[11px] uppercase tracking-[0.22em] text-[#292522] hover:text-[#9A8170] editorial-link self-start md:self-auto mb-1"
          >
            All Categories <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 items-start">
          {homeCategoryCards.map((cat, idx) => (
            <motion.article
              key={cat.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.65, delay: Math.min((idx % 3) * 0.08, 0.24) }}
              className="group flex flex-col"
            >
              <Link
                to={`/portfolio/${cat.slug}`}
                className="block overflow-hidden bg-[#DDD3C6]"
              >
                <ImageWithLoader
                  src={cat.coverImage}
                  alt={cat.homeTitle || cat.label}
                  aspectRatio={cat.homeAspectRatio || '3 / 4'}
                  objectPosition={cat.homeObjectPosition || 'center 20%'}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </Link>

              <div className="pt-4 space-y-2 flex flex-col">
                <h3 className="font-serif text-[28px] font-light text-[#292522] leading-[1.15] group-hover:text-[#9A8170] transition-colors">
                  <Link to={`/portfolio/${cat.slug}`}>{cat.homeTitle || cat.label}</Link>
                </h3>
                <p className="text-sm leading-relaxed text-[#766B63] font-light">
                  {cat.description}
                </p>
                <Link
                  to={`/portfolio/${cat.slug}`}
                  className="pt-2 self-start text-[11px] uppercase tracking-[0.22em] text-[#292522] group-hover:text-[#9A8170] editorial-link transition-colors"
                >
                  View Collection
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
