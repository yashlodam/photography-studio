import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import VideoCard from '../video/VideoCard';
import Button from '../common/Button';
import FloatingLightMotes from '../common/FloatingLightMotes';
import { getFeaturedFilms, getAllFilms } from '../../services/mediaService';

export default function FeaturedFilms({ onPlayFilm }) {
  const films = getFeaturedFilms();
  const totalFilmCount = getAllFilms().filter((f) => Boolean(f.src)).length;
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncSwiperState = (swiper) => {
    setActiveIndex(swiper.activeIndex);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="relative py-16 sm:py-24 lg:py-28 bg-[#1D1B19] text-[#FFFFFF] dark-swiper overflow-x-clip">
      <FloatingLightMotes variant="dark" className="z-0" />
      <Container wide className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 lg:mb-14">
          <SectionHeading
            eyebrow={`Cinematography · ${totalFilmCount} Films`}
            title="Beyond Photographs. Into Motion."
            description="Atmospheric wedding highlights, teasers, pre-wedding stories, and event films edited with emotion and original sound."
            dark
          />
          <Button to="/films" variant="lightOutline" className="self-start md:self-auto">
            Explore All {totalFilmCount} Films
          </Button>
        </div>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            syncSwiperState(swiper);
          }}
          onSlideChange={syncSwiperState}
          onResize={syncSwiperState}
          modules={[Navigation, Pagination]}
          spaceBetween={18}
          slidesPerView={1.08}
          grabCursor
          breakpoints={{
            640: { slidesPerView: 1.75, spaceBetween: 24 },
            1024: { slidesPerView: 2.35, spaceBetween: 32 },
          }}
        >
          {films.map((film, idx) => (
            <SwiperSlide key={film.id}>
              <VideoCard film={film} onPlay={onPlayFilm} dark index={idx} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Always-Visible Editorial Controls Bar (Mobile, Tablet & Desktop) */}
        <div className="mt-8 pt-6 border-t border-[#FFFFFF]/12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E8DED2] tabular-nums shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {String(films.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select featured film slide">
              {films.map((film, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={film.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to film ${idx + 1}: ${film.title}`}
                    onClick={() => swiperRef.current?.slideTo(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#E8DED2]'
                        : 'w-2 bg-[#FFFFFF]/30 hover:bg-[#FFFFFF]/60'
                    }`}
                  />
                );
              })}
            </div>

            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.24em] text-[#E8DED2]/55">
              Drag or use arrows
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={isBeginning}
              aria-label="Previous film"
              className="w-11 h-11 border border-[#FFFFFF]/35 bg-[#FFFFFF]/5 text-[#FFFFFF] flex items-center justify-center hover:border-[#9A8170] hover:bg-[#9A8170] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[#FFFFFF]/35 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              disabled={isEnd}
              aria-label="Next film"
              className="w-11 h-11 border border-[#FFFFFF]/35 bg-[#FFFFFF]/5 text-[#FFFFFF] flex items-center justify-center hover:border-[#9A8170] hover:bg-[#9A8170] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-[#FFFFFF]/35 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
