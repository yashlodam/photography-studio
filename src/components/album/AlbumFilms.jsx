import React from 'react';
import Container from '../common/Container';
import VideoCard from '../video/VideoCard';
import SectionHeading from '../common/SectionHeading';

export default function AlbumFilms({ videos = [], onPlay, featuredOnly = false }) {
  if (!videos || videos.length === 0) return null;

  return (
    <section className={featuredOnly ? 'py-12' : 'py-16 bg-[#1D1B19] text-[#FFFFFF]'}>
      <Container wide>
        {featuredOnly ? (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 space-y-2">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
                Featured Film
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#292522]">
                {videos[0].title}
              </h2>
            </div>
            <VideoCard film={videos[0]} onPlay={onPlay} dark={false} />
          </div>
        ) : (
          <>
            <SectionHeading
              eyebrow="Cinematic Clips"
              title="Moments in Motion"
              description="Explore the accompanying teasers, rituals, and highlights captured for this story."
              dark
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {videos.map((film, idx) => (
                <VideoCard key={film.id} film={film} onPlay={onPlay} dark index={idx} />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
