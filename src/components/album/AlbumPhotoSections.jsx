import React from 'react';
import Container from '../common/Container';
import GallerySection from '../gallery/GallerySection';
import { groupPhotosBySection } from '../../utils/mediaUtils';

export default function AlbumPhotoSections({ photos = [], onPhotoClick }) {
  const sections = groupPhotosBySection(photos);
  if (!sections.length) return null;

  return (
    <section className="pb-16">
      <Container wide>
        {sections.map((section) => (
          <GallerySection
            key={section.title}
            title={section.title}
            photos={section.items}
            onPhotoClick={(photo) => {
              const globalIndex = photos.findIndex((p) => p.id === photo.id && p.src === photo.src);
              onPhotoClick?.(globalIndex >= 0 ? globalIndex : 0);
            }}
          />
        ))}
      </Container>
    </section>
  );
}
