import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import { formatDuration } from '../../utils/formatDuration';

export default function VideoLightbox({ film, onClose }) {
  const isOpen = Boolean(film);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && film && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Film viewer: ${film.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1D1B19]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl bg-[#1D1B19] border border-[#FFFFFF]/12 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#FFFFFF]/10">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#9A8170] font-medium">
                  {film.category}
                  {film.duration ? ` · ${formatDuration(film.duration)}` : ''}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#FFFFFF]">
                  {film.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="p-2 border border-[#FFFFFF]/20 text-[#FFFFFF] hover:border-[#9A8170] hover:bg-[#9A8170] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <VideoPlayer
              src={film.src}
              poster={film.thumbnail}
              title={film.title}
              expectedPath={film.expectedPath}
            />

            {film.description && (
              <div className="px-5 sm:px-7 py-4 border-t border-[#FFFFFF]/10 text-sm text-[#E8DED2]/75 font-light leading-relaxed">
                {film.description}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
