import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { storiesData } from '../data/storiesData';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ImageWithLoader from '../components/common/ImageWithLoader';
import BookingCTA from '../components/home/BookingCTA';

export default function Stories() {
  useDocumentTitle(
    'Stories & Journal',
    'Wedding stories, photography guides, styling reflections, and behind-the-scenes essays from Saurabh Ingle Photography.'
  );

  return (
    <>
      <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
        <Container wide>
          <SectionHeading
            eyebrow="Editorial Journal"
            title="Stories & Reflections"
            description="Notes on natural light, timeless styling, wedding moments, and our philosophy behind the lens."
            align="center"
            as="h1"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {storiesData.map((story, idx) => (
              <motion.article
                key={story.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="group flex flex-col"
              >
                <Link
                  to={`/stories/${story.slug}`}
                  className="block overflow-hidden bg-[#EAE3DA] mb-5"
                >
                  <ImageWithLoader
                    src={story.coverImage}
                    alt={story.coverAlt || story.title}
                    aspectRatio="3 / 4"
                    objectPosition={story.coverImage.includes('saurabh-ingle') ? 'center 70%' : 'center 20%'}
                    className="transition-transform duration-700 group-hover:scale-[1.045]"
                  />
                </Link>

                <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A8170] font-medium mb-2">
                  {story.category}
                  {story.date ? ` · ${story.date}` : ''}
                </span>
                <h2 className="font-serif text-[28px] font-light leading-[1.2] text-[#292522] group-hover:text-[#9A8170] transition-colors mb-3">
                  <Link to={`/stories/${story.slug}`}>{story.title}</Link>
                </h2>
                <p className="text-sm leading-[1.8] text-[#766B63] font-light flex-1 mb-5">
                  {story.excerpt}
                </p>
                <Link
                  to={`/stories/${story.slug}`}
                  className="self-start text-[11px] uppercase tracking-[0.22em] text-[#292522] group-hover:text-[#9A8170] editorial-link"
                >
                  Read Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      <BookingCTA />
    </>
  );
}
