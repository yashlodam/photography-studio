import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getAlbumBySlug, getRelatedAlbums } from '../services/mediaService';
import AlbumHero from '../components/album/AlbumHero';
import AlbumIntroduction from '../components/album/AlbumIntroduction';
import AlbumPhotoSections from '../components/album/AlbumPhotoSections';
import AlbumFilms from '../components/album/AlbumFilms';
import RelatedAlbums from '../components/album/RelatedAlbums';
import PhotoLightbox from '../components/gallery/PhotoLightbox';
import VideoLightbox from '../components/video/VideoLightbox';
import BookingCTA from '../components/home/BookingCTA';
import EmptyState from '../components/common/EmptyState';
import Container from '../components/common/Container';

export default function AlbumDetails() {
  const { category, albumSlug } = useParams();
  const album = getAlbumBySlug(category, albumSlug);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [activeFilm, setActiveFilm] = useState(null);

  useDocumentTitle(
    album ? `${album.title} — ${album.category}` : 'Album Not Found',
    album ? album.description : 'Explore our photography stories and event collections.',
    {
      noindex: !album,
      ogImage: album?.coverImage,
    }
  );

  if (!album) {
    return (
      <section className="pt-36 pb-24 bg-[#F7F4EF] min-h-[70vh]">
        <Container>
          <EmptyState
            title="This album could not be found"
            description="The story you are looking for may have moved or is not published yet."
            actionLabel="Return to Portfolio"
            actionTo="/portfolio"
          />
        </Container>
      </section>
    );
  }

  const related = getRelatedAlbums(album, 3);
  const hasVideos = album.videos && album.videos.length > 0;

  return (
    <>
      <AlbumHero album={album} />

      {hasVideos && (
        <AlbumFilms videos={[album.videos[0]]} onPlay={setActiveFilm} featuredOnly />
      )}

      <AlbumIntroduction storyNote={album.storyNote} />

      <AlbumPhotoSections
        photos={album.photos}
        onPhotoClick={(idx) => setLightboxIndex(idx)}
      />

      {album.videos && album.videos.length > 1 && (
        <AlbumFilms videos={album.videos.slice(1)} onPlay={setActiveFilm} />
      )}

      <RelatedAlbums albums={related} />

      <BookingCTA
        title="Want Your Story Captured This Beautifully?"
        description="We would love to document your upcoming celebration with warmth and authenticity."
        primaryLabel="Enquire Now"
        secondaryLabel="Explore Portfolio"
        secondaryTo="/portfolio"
      />

      <PhotoLightbox
        photos={album.photos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <VideoLightbox film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
