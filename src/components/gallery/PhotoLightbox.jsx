import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getOptimizedImage } from '../../utils/imageVariants';

export default function PhotoLightbox({ photos = [], currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < photos.length;
  const currentPhoto = isOpen ? photos[currentIndex] : null;
  const touchStartX = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onNavigate((currentIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onNavigate]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || photos.length <= 1) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) {
        onNavigate((currentIndex + 1) % photos.length);
      } else {
        onNavigate((currentIndex - 1 + photos.length) % photos.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph lightbox viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 bg-[#1D1B19]/96 flex flex-col justify-between p-4 sm:p-8 select-none"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between text-[#E8DED2]">
            <span className="text-[11px] uppercase tracking-[0.26em] tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              {currentPhoto.section ? ` — ${currentPhoto.section}` : ''}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo lightbox"
              className="p-2.5 border border-[#FFFFFF]/20 text-[#FFFFFF] hover:border-[#9A8170] hover:bg-[#9A8170] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Image */}
          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-0 lg:left-4 z-10 w-12 h-12 items-center justify-center border border-[#FFFFFF]/20 bg-[#1D1B19]/50 text-[#FFFFFF] hover:border-[#9A8170] hover:bg-[#9A8170] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={currentPhoto.id || currentPhoto.src}
                src={getOptimizedImage(currentPhoto.src).src}
                alt={currentPhoto.alt || ''}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="max-h-full max-w-full object-contain shadow-2xl"
              />
            </AnimatePresence>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % photos.length)}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-0 lg:right-4 z-10 w-12 h-12 items-center justify-center border border-[#FFFFFF]/20 bg-[#1D1B19]/50 text-[#FFFFFF] hover:border-[#9A8170] hover:bg-[#9A8170] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          {/* Bottom Caption & Mobile Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[#E8DED2]/80">
            <p className="text-xs font-light tracking-wide text-center sm:text-left max-w-2xl">
              {currentPhoto.alt}
            </p>
            {photos.length > 1 && (
              <div className="flex sm:hidden items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
                  aria-label="Previous photograph"
                  className="p-2.5 border border-[#FFFFFF]/25 text-[#FFFFFF]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((currentIndex + 1) % photos.length)}
                  aria-label="Next photograph"
                  className="p-2.5 border border-[#FFFFFF]/25 text-[#FFFFFF]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
