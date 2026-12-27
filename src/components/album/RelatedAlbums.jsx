import React from 'react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import AlbumCard from '../gallery/AlbumCard';

export default function RelatedAlbums({ albums = [] }) {
  if (!albums.length) return null;

  return (
    <section className="py-20 bg-[#E8DED2]/45 border-t border-[#292522]/10">
      <Container wide>
        <SectionHeading
          eyebrow="Continue Exploring"
          title="Related Stories"
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {albums.map((album, idx) => (
            <AlbumCard key={album.id} album={album} aspectRatio="4 / 5" index={idx} />
          ))}
        </div>
      </Container>
    </section>
  );
}
