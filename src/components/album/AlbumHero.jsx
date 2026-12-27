import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import ImageWithLoader from '../common/ImageWithLoader';
import Container from '../common/Container';

export default function AlbumHero({ album }) {
  return (
    <section className="pt-28 sm:pt-32 pb-12 bg-[#F7F4EF]">
      <Container wide>
        <Link
          to={`/portfolio/${album.categorySlug}`}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#766B63] hover:text-[#292522] transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
          Back to {album.category}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-4"
          >
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
              {album.category}
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-light leading-[1.03] text-[#292522]">
              {album.title}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-3 lg:text-right"
          >
            {(album.location || album.eventDate) && (
              <div className="flex flex-wrap lg:justify-end gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-[#766B63]">
                {album.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9A8170]" strokeWidth={1.5} />
                    {album.location}
                  </span>
                )}
                {album.eventDate && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#9A8170]" strokeWidth={1.5} />
                    {album.eventDate}
                  </span>
                )}
              </div>
            )}
            <p className="text-[15px] leading-[1.75] text-[#766B63] font-light">
              {album.description}
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden bg-[#EAE3DA]"
        >
          <ImageWithLoader
            src={album.coverImage}
            alt={album.title}
            aspectRatio="16 / 9"
            loading="eager"
            fetchPriority="high"
            wrapperClassName="max-h-[78vh]"
          />
        </motion.div>
      </Container>
    </section>
  );
}
