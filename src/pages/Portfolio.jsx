import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Film, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { portfolioCategories, portfolioAlbums } from '../data/portfolioData';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import PortfolioFilters from '../components/gallery/PortfolioFilters';
import PortfolioGrid from '../components/gallery/PortfolioGrid';
import PhotoGallery from '../components/gallery/PhotoGallery';
import PhotoLightbox from '../components/gallery/PhotoLightbox';
import EmptyState from '../components/common/EmptyState';
import BookingCTA from '../components/home/BookingCTA';

export default function Portfolio({ initialCategory = 'all' }) {
  useDocumentTitle(
    'Portfolio',
    'A collection of wedding stories, pre-wedding sessions, maternity, baby shower, newborn, portrait, and event photography.'
  );

  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeSection, setActiveSection] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Accurate badge counts: total albums for "All", total frames/photos for individual categories
  const counts = useMemo(() => {
    const map = { all: portfolioAlbums.length };
    for (const album of portfolioAlbums) {
      map[album.categorySlug] =
        (map[album.categorySlug] || 0) + (album.photos?.length || 0);
    }
    return map;
  }, []);

  const filteredAlbums = useMemo(() => {
    if (activeCategory === 'all') return portfolioAlbums;
    return portfolioAlbums.filter((album) => album.categorySlug === activeCategory);
  }, [activeCategory]);

  const categoryPhotos = useMemo(() => {
    if (activeCategory === 'all') return [];
    return filteredAlbums.flatMap((album) =>
      (album.photos || []).map((photo) => ({
        ...photo,
        albumTitle: album.title,
      }))
    );
  }, [filteredAlbums, activeCategory]);

  const categoryVideosCount = useMemo(
    () => filteredAlbums.reduce((sum, album) => sum + (album.videos?.length || 0), 0),
    [filteredAlbums]
  );

  const photoSections = useMemo(() => {
    const names = [];
    for (const photo of categoryPhotos) {
      const label = photo.section || 'Gallery';
      if (!names.includes(label)) names.push(label);
    }
    return names.length > 1 ? ['All', ...names] : [];
  }, [categoryPhotos]);

  const visiblePhotos = useMemo(() => {
    if (activeSection === 'All' || !photoSections.includes(activeSection)) {
      return categoryPhotos;
    }
    return categoryPhotos.filter((p) => (p.section || 'Gallery') === activeSection);
  }, [categoryPhotos, activeSection, photoSections]);

  const currentCategory =
    portfolioCategories.find((c) => c.slug === activeCategory) || portfolioCategories[0];

  const primaryAlbum = filteredAlbums.length === 1 ? filteredAlbums[0] : null;

  const handleSelectCategory = (slug) => {
    setActiveCategory(slug);
    setActiveSection('All');
    setLightboxIndex(null);
  };

  return (
    <>
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-editorial-dots">
        <Container wide>
          <SectionHeading
            eyebrow={
              activeCategory === 'all'
                ? 'Curated Archive'
                : `${categoryPhotos.length} ${categoryPhotos.length === 1 ? 'Photograph' : 'Photographs'}${
                    categoryVideosCount > 0 ? ` · ${categoryVideosCount} Films` : ''
                  }`
            }
            title={
              activeCategory === 'all'
                ? 'Our Portfolio'
                : currentCategory.homeTitle || currentCategory.label
            }
            description={
              activeCategory === 'all'
                ? 'A collection of beautiful stories, authentic emotions and unforgettable moments.'
                : currentCategory.description
            }
            align="center"
            as="h1"
            className="mb-12 sm:mb-14"
          />

          <PortfolioFilters
            categories={portfolioCategories}
            activeSlug={activeCategory}
            onSelect={handleSelectCategory}
            counts={counts}
          />

          {/* "All" shows album stories grid; individual categories jump straight to the clean photo gallery (no duplicate first single card!) */}
          {activeCategory === 'all' ? (
            <div className="mt-12 sm:mt-14">
              <PortfolioGrid
                albums={filteredAlbums}
                onResetFilter={() => handleSelectCategory('all')}
              />
            </div>
          ) : categoryPhotos.length === 0 ? (
            <div className="mt-12 sm:mt-14">
              <EmptyState
                title={`No ${currentCategory.label} photographs yet`}
                description="Explore another collection or return to view all available stories."
                actionLabel="View All Stories"
                onAction={() => handleSelectCategory('all')}
              />
            </div>
          ) : (
            <div className="mt-10 sm:mt-12">
              {/* Sub-chapter filter bar + direct links to individual event stories & films */}
              {(photoSections.length > 0 || (primaryAlbum && categoryVideosCount > 0)) && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#292522]/12 pb-4 mb-10">
                  {photoSections.length > 0 ? (
                    <div
                      role="tablist"
                      aria-label="Filter collection moments"
                      className="flex flex-nowrap sm:flex-wrap items-center gap-x-6 gap-y-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0"
                    >
                      {photoSections.map((section) => {
                        const isActive = activeSection === section;
                        return (
                          <button
                            key={section}
                            role="tab"
                            type="button"
                            aria-selected={isActive}
                            onClick={() => {
                              setActiveSection(section);
                              setLightboxIndex(null);
                            }}
                            className={`relative shrink-0 whitespace-nowrap pb-2 text-[10.5px] uppercase tracking-[0.2em] min-h-[38px] inline-flex items-center cursor-pointer transition-colors ${
                              isActive
                                ? 'text-[#292522] font-medium'
                                : 'text-[#766B63] hover:text-[#292522]'
                            }`}
                          >
                            <span>{section}</span>
                            {isActive && (
                              <motion.span
                                layoutId="portfolioSectionUnderline"
                                className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#9A8170]"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#766B63]">
                      {primaryAlbum?.title}
                    </span>
                  )}

                  {primaryAlbum ? (
                    <Link
                      to={`/portfolio/${primaryAlbum.categorySlug}/${primaryAlbum.slug}`}
                      className="shrink-0 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#292522] hover:text-[#9A8170] editorial-link self-start sm:self-auto"
                    >
                      {categoryVideosCount > 0 && (
                        <Film className="w-3.5 h-3.5 text-[#9A8170]" strokeWidth={1.6} />
                      )}
                      <span>
                        {categoryVideosCount > 0 ? 'Watch Films & Full Story' : 'View Full Story'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </Link>
                  ) : categoryVideosCount > 0 ? (
                    <Link
                      to="/films"
                      className="shrink-0 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#292522] hover:text-[#9A8170] editorial-link self-start sm:self-auto"
                    >
                      <Film className="w-3.5 h-3.5 text-[#9A8170]" strokeWidth={1.6} />
                      <span>Watch {categoryVideosCount} Films</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </Link>
                  ) : null}
                </div>
              )}

              <PhotoGallery
                photos={visiblePhotos}
                columns={visiblePhotos.length > 2 ? 'masonry' : 'editorial'}
                onPhotoClick={(_photo, idx) => setLightboxIndex(idx)}
              />
            </div>
          )}
        </Container>
      </section>

      <BookingCTA
        title="Want Your Story Captured This Beautifully?"
        description="Tell us about your upcoming celebration and we will craft a timeless visual collection."
        primaryLabel="Enquire Now"
        secondaryLabel="View Packages"
        secondaryTo="/packages"
      />

      <PhotoLightbox
        photos={visiblePhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
