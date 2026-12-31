import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import AlbumCard from '../gallery/AlbumCard';
import Button from '../common/Button';
import { getFeaturedAlbums } from '../../services/mediaService';

// Distinct homepage showcase covers chosen directly from each album's own folder
// so no photo repeats with "Explore Our World." or "Follow Our Journey."
const uniqueHomeCovers = {
  'maharashtrian-wedding': '/images/portfolio/weddings/maharashtrian-wedding/img-2834.jpeg',
  'green-silk-wedding': '/images/portfolio/weddings/green-silk-wedding/img-2823.jpeg',
  'tulsi-harsh-wedding': '/images/portfolio/weddings/tulsi-harsh-wedding/img-2845.jpeg',
  'coastal-pre-wedding': '/images/portfolio/pre-wedding/coastal-pre-wedding/img-2890.jpeg',
  'hills-pre-wedding': '/images/portfolio/pre-wedding/hills-pre-wedding/img-2873.jpeg',
  'jinisha-swapnil-engagement': '/images/portfolio/engagement/jinisha-swapnil-engagement/img-2911.jpeg',
};

export default function FeaturedPortfolio() {
  const featured = getFeaturedAlbums()
    .slice(0, 6)
    .map((album) => ({
      ...album,
      coverImage: uniqueHomeCovers[album.slug] || album.coverImage,
    }));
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
    <section className="py-16 sm:py-24 lg:py-28 bg-editorial-dots">
      <Container wide>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12 lg:mb-14">
          <SectionHeading
            eyebrow="Selected Albums"
            title="Stories Through Our Lens."
            description="Curated wedding narratives, portrait chapters, and intimate celebrations photographed with quiet grace."
          />
          <Button to="/portfolio" variant="secondary" className="self-start md:self-auto">
            Explore Full Portfolio
          </Button>
        </div>

        {/* Desktop Balanced Staggered Editorial Grid (2 symmetrical rows of 3 — zero crop, exact 3:4 portrait rhythm) */}
        <div className="hidden lg:grid grid-cols-3 gap-x-9 gap-y-16 items-start">
          {featured.map((album, idx) => {
            const isMiddleColumn = idx % 3 === 1;

            return (
              <AlbumCard
                key={album.id}
                album={album}
                aspectRatio="3 / 4"
                className={isMiddleColumn ? 'mt-10' : ''}
                index={idx}
              />
            );
          })}
        </div>

        {/* Mobile / Tablet Responsive Swiper Carousel with Always-Visible Controls */}
        <div className="lg:hidden">
          <Swiper
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              syncSwiperState(swiper);
            }}
            onSlideChange={syncSwiperState}
            onResize={syncSwiperState}
            modules={[Navigation, Pagination]}
            spaceBetween={18}
            slidesPerView={1.1}
            grabCursor
            breakpoints={{
              640: { slidesPerView: 2.08, spaceBetween: 24 },
            }}
          >
            {featured.map((album, idx) => (
              <SwiperSlide key={album.id}>
                <AlbumCard album={album} aspectRatio="3 / 4" index={idx} />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="mt-7 pt-5 border-t border-[#292522]/12 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#292522] tabular-nums shrink-0">
                {String(activeIndex + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Select featured album slide">
                {featured.map((album, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={album.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Go to album ${idx + 1}: ${album.title}`}
                      onClick={() => swiperRef.current?.slideTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? 'w-6 bg-[#9A8170]'
                          : 'w-2 bg-[#292522]/22 hover:bg-[#292522]/45'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                disabled={isBeginning}
                aria-label="Previous album"
                className="w-11 h-11 border border-[#292522]/25 text-[#292522] flex items-center justify-center hover:border-[#9A8170] hover:bg-[#9A8170] hover:text-[#FFFFFF] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                disabled={isEnd}
                aria-label="Next album"
                className="w-11 h-11 border border-[#292522]/25 text-[#292522] flex items-center justify-center hover:border-[#9A8170] hover:bg-[#9A8170] hover:text-[#FFFFFF] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
