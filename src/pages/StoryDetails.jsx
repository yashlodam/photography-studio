import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { storiesData } from '../data/storiesData';
import Container from '../components/common/Container';
import ImageWithLoader from '../components/common/ImageWithLoader';
import EmptyState from '../components/common/EmptyState';
import BookingCTA from '../components/home/BookingCTA';

export default function StoryDetails() {
  const { storySlug } = useParams();
  const story = storiesData.find((s) => s.slug === storySlug);

  useDocumentTitle(story ? story.title : 'Story Not Found', story?.excerpt, {
    noindex: !story,
    ogImage: story?.coverImage,
    ogType: 'article',
  });

  if (!story) {
    return (
      <section className="pt-36 pb-24 bg-[#F7F4EF] min-h-[70vh]">
        <Container>
          <EmptyState
            title="Story not found"
            description="Explore our journal for more reflections and photography guides."
            actionLabel="All Stories"
            actionTo="/stories"
          />
        </Container>
      </section>
    );
  }

  return (
    <>
      <article className="pt-32 sm:pt-36 pb-24 bg-[#F7F4EF]">
        <Container narrow>
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#766B63] hover:text-[#292522] mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Stories
          </Link>

          <header className="space-y-5 mb-12 text-center">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
              {story.category}
              {story.date ? ` · ${story.date}` : ''}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-light text-[#292522] leading-[1.1]">
              {story.title}
            </h1>
            <p className="text-base sm:text-lg text-[#766B63] font-light leading-[1.75] max-w-2xl mx-auto">
              {story.excerpt}
            </p>
          </header>

          <ImageWithLoader
            src={story.coverImage}
            alt={story.coverAlt || story.title}
            aspectRatio="4 / 5"
            objectPosition={story.coverImage.includes('saurabh-ingle') ? 'center 68%' : 'center 22%'}
            loading="eager"
            sizes="(max-width: 640px) 95vw, 760px"
            wrapperClassName="mb-12 max-w-2xl mx-auto"
          />

          <div className="space-y-6 text-[16px] sm:text-[17px] leading-[1.95] text-[#292522]/90 font-light max-w-2xl mx-auto">
            {story.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            {story.relatedAlbumTo && (
              <div className="pt-6 border-t border-[#292522]/12">
                <Link
                  to={story.relatedAlbumTo}
                  className="text-[11px] uppercase tracking-[0.22em] text-[#292522] hover:text-[#9A8170] editorial-link"
                >
                  {story.relatedAlbumLabel || 'Explore Related Story'}
                </Link>
              </div>
            )}
          </div>
        </Container>
      </article>

      <BookingCTA />
    </>
  );
}
