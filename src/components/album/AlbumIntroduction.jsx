import React from 'react';
import Container from '../common/Container';

export default function AlbumIntroduction({ storyNote, title = 'The Story' }) {
  if (!storyNote) return null;

  return (
    <section className="py-16 sm:py-20">
      <Container narrow>
        <div className="text-center space-y-5">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
            {title}
          </span>
          <p className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-light leading-[1.45] text-[#292522]">
            {storyNote}
          </p>
          <div className="w-12 h-[1px] bg-[#9A8170]/60 mx-auto mt-6" />
        </div>
      </Container>
    </section>
  );
}
