import React from 'react';
import { Play } from 'lucide-react';
import { motion } from 'motion/react';
import ImageWithLoader from '../common/ImageWithLoader';
import { formatDuration } from '../../utils/formatDuration';

export default function VideoCard({ film, onPlay, dark = true, index = 0 }) {
  const durationLabel = formatDuration(film.duration);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col"
    >
      <button
        type="button"
        onClick={() => onPlay?.(film)}
        aria-label={`Play film: ${film.title}`}
        className="relative block w-full overflow-hidden bg-[#1D1B19] text-left cursor-pointer"
      >
        <ImageWithLoader
          src={film.thumbnail}
          alt={film.title}
          aspectRatio="16 / 9"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.05] opacity-95 group-hover:opacity-100"
        />

        <span className="absolute inset-0 bg-gradient-to-t from-[#1D1B19]/75 via-[#1D1B19]/15 to-transparent transition-opacity duration-500" />

        {/* Centered editorial play button */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full border border-[#FFFFFF]/70 bg-[#1D1B19]/40 backdrop-blur-[2px] flex items-center justify-center text-[#FFFFFF] group-hover:bg-[#9A8170] group-hover:border-[#9A8170] group-hover:scale-105 transition-all duration-400">
            <Play className="w-5 h-5 ml-0.5 fill-current" strokeWidth={1.25} />
          </span>
        </span>

        {durationLabel && (
          <span className="absolute bottom-3.5 right-3.5 px-2.5 py-1 bg-[#1D1B19]/75 text-[#FFFFFF] text-[10px] tracking-[0.2em] uppercase tabular-nums">
            {durationLabel}
          </span>
        )}
      </button>

      <div className="pt-4 space-y-1.5">
        <p
          className={`text-[10px] uppercase tracking-[0.26em] font-medium ${
            dark ? 'text-[#E8DED2]/70' : 'text-[#9A8170]'
          }`}
        >
          {film.category}
        </p>
        <h3
          className={`font-serif text-2xl sm:text-[26px] font-light leading-[1.2] transition-colors ${
            dark
              ? 'text-[#FFFFFF] group-hover:text-[#E8DED2]'
              : 'text-[#292522] group-hover:text-[#9A8170]'
          }`}
        >
          <button
            type="button"
            onClick={() => onPlay?.(film)}
            className="text-left cursor-pointer"
          >
            {film.title}
          </button>
        </h3>
        {film.description && (
          <p
            className={`text-sm font-light leading-relaxed line-clamp-2 ${
              dark ? 'text-[#E8DED2]/65' : 'text-[#766B63]'
            }`}
          >
            {film.description}
          </p>
        )}
      </div>
    </motion.article>
  );
}
