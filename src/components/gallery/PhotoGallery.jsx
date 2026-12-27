import React from 'react';
import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';
import ImageWithLoader from '../common/ImageWithLoader';

export default function PhotoGallery({ photos = [], onPhotoClick, columns = 'editorial' }) {
  if (!photos.length) return null;

  const isMasonry = columns === 'masonry';

  return (
    <div
      className={
        isMasonry
          ? 'columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6'
          : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-start'
      }
    >
      {photos.map((photo, idx) => {
        const aspect =
          photo.aspectRatio || (isMasonry ? (idx % 3 === 1 ? '4 / 3' : '3 / 4') : '4 / 5');
        const isPortrait = aspect.includes('3 / 4') || aspect.includes('4 / 5');

        return (
          <motion.button
            key={photo.id || `${photo.src}-${idx}`}
            type="button"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, delay: Math.min((idx % 6) * 0.04, 0.2) }}
            onClick={() => onPhotoClick?.(photo, idx)}
            aria-label={`Open photograph: ${photo.alt || 'Gallery image'}`}
            className={`group relative block w-full overflow-hidden bg-[#EAE3DA] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#9A8170] ${
              isMasonry ? 'break-inside-avoid mb-5 sm:mb-6' : ''
            }`}
          >
            <ImageWithLoader
              src={photo.src}
              alt={photo.alt}
              aspectRatio={aspect}
              objectPosition={isPortrait ? 'center 20%' : 'center'}
              className="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <span className="pointer-events-none absolute inset-0 bg-[#1D1B19]/0 group-hover:bg-[#1D1B19]/22 transition-colors duration-500 flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-11 h-11 bg-[#FFFFFF]/92 text-[#292522] flex items-center justify-center shadow-sm">
                <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
              </span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
