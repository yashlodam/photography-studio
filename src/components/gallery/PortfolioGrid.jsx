import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import AlbumCard from './AlbumCard';
import EmptyState from '../common/EmptyState';

export default function PortfolioGrid({ albums, onResetFilter }) {
  if (!albums || albums.length === 0) {
    return (
      <EmptyState
        title="No albums in this collection yet"
        description="Explore another photography category or return to view all available stories."
        actionLabel={onResetFilter ? 'View All Stories' : undefined}
        onAction={onResetFilter}
      />
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 items-start"
    >
      <AnimatePresence mode="popLayout">
        {albums.map((album, idx) => {
          const isLandscape =
            album.categorySlug === 'family' || album.categorySlug === 'events';
          const ratio = album.homeAspectRatio || (isLandscape ? '16 / 10' : '3 / 4');

          return (
            <AlbumCard
              key={album.id}
              album={album}
              aspectRatio={ratio}
              index={idx}
              className={idx % 3 === 1 ? 'lg:mt-8' : ''}
            />
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}
