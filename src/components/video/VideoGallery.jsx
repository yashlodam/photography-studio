import React from 'react';
import VideoCard from './VideoCard';
import EmptyState from '../common/EmptyState';

export default function VideoGallery({ films = [], onPlay, dark = false }) {
  if (!films.length) {
    return (
      <EmptyState
        title="No films in this category yet"
        description="Select another category to explore more wedding highlights, teasers, and event stories."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {films.map((film, idx) => (
        <VideoCard key={film.id} film={film} onPlay={onPlay} dark={dark} index={idx} />
      ))}
    </div>
  );
}
