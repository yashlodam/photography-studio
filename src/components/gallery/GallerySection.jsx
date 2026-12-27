import React from 'react';
import PhotoGallery from './PhotoGallery';

export default function GallerySection({ title, subtitle, photos, onPhotoClick }) {
  if (!photos || photos.length === 0) return null;

  return (
    <section className="py-12 border-t border-[#292522]/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block mb-1.5">
            Collection
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#292522]">
            {title}
          </h3>
        </div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#766B63]">
          {subtitle || `${photos.length} ${photos.length === 1 ? 'Frame' : 'Frames'}`}
        </span>
      </div>
      <PhotoGallery photos={photos} onPhotoClick={onPhotoClick} columns="masonry" />
    </section>
  );
}
