import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import ImageWithLoader from '../common/ImageWithLoader';

export default function AlbumCard({ album, aspectRatio = '4 / 5', className = '', index = 0 }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col ${className}`}
    >
      <Link
        to={`/portfolio/${album.categorySlug}/${album.slug}`}
        className="block overflow-hidden bg-[#EAE3DA]"
      >
        <ImageWithLoader
          src={album.coverImage}
          alt={album.title}
          aspectRatio={aspectRatio}
          objectPosition="center 20%"
          className="transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
      </Link>

      <div className="pt-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#9A8170] font-medium">
            {album.category}
            {album.location ? ` · ${album.location}` : ''}
            {album.photos?.length > 1 ? ` · ${album.photos.length} Frames` : ''}
          </p>
          <h3 className="font-serif text-[26px] sm:text-[28px] font-light leading-[1.15] text-[#292522] group-hover:text-[#9A8170] transition-colors">
            <Link to={`/portfolio/${album.categorySlug}/${album.slug}`}>{album.title}</Link>
          </h3>
        </div>

        <Link
          to={`/portfolio/${album.categorySlug}/${album.slug}`}
          aria-label={`View ${album.title}`}
          className="mt-1 p-2 border border-[#292522]/15 text-[#292522] group-hover:border-[#9A8170] group-hover:bg-[#9A8170] group-hover:text-[#FFFFFF] transition-all duration-300 shrink-0"
        >
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>

      <Link
        to={`/portfolio/${album.categorySlug}/${album.slug}`}
        className="mt-2.5 self-start text-[11px] uppercase tracking-[0.22em] text-[#766B63] group-hover:text-[#292522] editorial-link transition-colors"
      >
        View Story
      </Link>
    </motion.article>
  );
}
