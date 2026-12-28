import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { filmCategories, filmsData } from '../data/filmsData';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import VideoGallery from '../components/video/VideoGallery';
import VideoLightbox from '../components/video/VideoLightbox';
import BookingCTA from '../components/home/BookingCTA';

export default function WeddingFilms() {
  useDocumentTitle(
    'Wedding Films & Cinematography in Akola, Pune & Nashik',
    'Watch wedding highlights, teasers, pre-wedding films, sangeet reels, and event cinematography edited with original audio by Saurabh Ingle Photography.'
  );

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeFilm, setActiveFilm] = useState(null);

  const filteredFilms = useMemo(() => {
    if (activeCategory === 'all') return filmsData;
    return filmsData.filter((film) => film.categorySlug === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <section className="pt-32 sm:pt-40 pb-20 bg-[#1D1B19] text-[#FFFFFF]">
        <Container wide>
          <SectionHeading
            eyebrow="Cinematography"
            title="Stories in Motion."
            description="Relive the emotions, celebrations and unforgettable moments through cinematic storytelling."
            align="center"
            dark
            as="h1"
            className="mb-14"
          />

          {/* Film Category Filters */}
          <div
            role="tablist"
            aria-label="Filter films by category"
            className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-x-6 gap-y-3 overflow-x-auto no-scrollbar border-b border-[#FFFFFF]/12 pb-4 sm:pb-6 mb-12 sm:mb-14 -mx-5 px-5 sm:mx-0 sm:px-0"
          >
            {filmCategories.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`relative shrink-0 whitespace-nowrap pb-2 text-[11px] uppercase tracking-[0.2em] min-h-[40px] inline-flex items-center transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#FFFFFF] font-medium'
                      : 'text-[#E8DED2]/60 hover:text-[#FFFFFF]'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.span
                      layoutId="filmsFilterUnderline"
                      className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#9A8170]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <VideoGallery films={filteredFilms} onPlay={setActiveFilm} dark />

          <p className="mt-16 text-center text-xs text-[#E8DED2]/55 font-light max-w-2xl mx-auto leading-relaxed">
            Original music embedded within studio films is preserved strictly inside each video
            file upon upload. Only publish films with appropriate music publication rights.
          </p>
        </Container>
      </section>

      <BookingCTA
        title="Ready to Commission Your Wedding Film?"
        description="Enquire about pairing photography and cinematography for your celebration."
      />

      <VideoLightbox film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
