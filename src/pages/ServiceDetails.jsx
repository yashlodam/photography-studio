import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { servicesData } from '../data/servicesData';
import { filmsData } from '../data/filmsData';
import { getAlbumsByCategory } from '../services/mediaService';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ImageWithLoader from '../components/common/ImageWithLoader';
import Button from '../components/common/Button';
import VideoCard from '../components/video/VideoCard';
import VideoLightbox from '../components/video/VideoLightbox';
import AlbumCard from '../components/gallery/AlbumCard';
import BookingCTA from '../components/home/BookingCTA';
import EmptyState from '../components/common/EmptyState';

export default function ServiceDetails() {
  const { serviceSlug } = useParams();
  const service = servicesData.find((s) => s.slug === serviceSlug);
  const [activeFilm, setActiveFilm] = useState(null);

  useDocumentTitle(
    service ? `${service.title} in Akola, Pune & Nashik` : 'Service Not Found',
    service?.intro,
    {
      noindex: !service,
      ogImage: service?.heroImage,
    }
  );

  if (!service) {
    return (
      <section className="pt-36 pb-24 bg-[#F7F4EF] min-h-[70vh]">
        <Container>
          <EmptyState
            title="Service not found"
            description="Browse all available photography and cinematography services."
            actionLabel="All Services"
            actionTo="/services"
          />
        </Container>
      </section>
    );
  }

  const relatedFilm = service.relatedFilmId
    ? filmsData.find((f) => f.id === service.relatedFilmId)
    : null;
  const relatedAlbums = getAlbumsByCategory(service.categorySlug).slice(0, 3);

  return (
    <>
      <section className="pt-28 sm:pt-36 pb-20 bg-[#F7F4EF]">
        <Container wide>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#766B63] hover:text-[#292522] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end mb-12">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
                {service.shortLabel}
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-light text-[#292522] leading-[1.04]">
                {service.title}
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-[15px] leading-[1.85] text-[#766B63] font-light">
                {service.intro}
              </p>
              <Button to="/contact" state={{ service: service.title }}>
                Request a Quote
              </Button>
            </div>
          </div>

          <ImageWithLoader
            src={service.heroImage}
            alt={service.title}
            aspectRatio="16 / 9"
            loading="eager"
            fetchPriority="high"
            wrapperClassName="max-h-[72vh]"
          />
        </Container>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-[#E8DED2]/45 border-y border-[#292522]/8">
        <Container wide>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Coverage Overview"
                title="What This Service Includes"
                description="Every assignment can be tailored to suit your venue, timeline, and creative preferences."
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {service.includes.map((item) => (
                <div
                  key={item}
                  className="bg-[#F7F4EF] border border-[#292522]/10 p-6 flex items-start gap-3.5"
                >
                  <Check className="w-4 h-4 text-[#9A8170] shrink-0 mt-1" strokeWidth={1.75} />
                  <p className="text-sm leading-relaxed text-[#292522]/90 font-light">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Featured Photographs */}
      {service.gallery?.length > 0 && (
        <section className="py-20 bg-[#F7F4EF]">
          <Container wide>
            <SectionHeading eyebrow="Selected Frames" title="Featured Imagery" className="mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.gallery.map((img, i) => (
                <ImageWithLoader
                  key={`${img}-${i}`}
                  src={img}
                  alt={`${service.title} highlight ${i + 1}`}
                  aspectRatio={i === 1 ? '4 / 3' : '4 / 5'}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Related Film */}
      {relatedFilm && (
        <section className="py-20 bg-[#1D1B19] text-[#FFFFFF]">
          <Container>
            <SectionHeading
              eyebrow="In Motion"
              title="Featured Film"
              dark
              align="center"
              className="mb-12"
            />
            <div className="max-w-3xl mx-auto">
              <VideoCard film={relatedFilm} onPlay={setActiveFilm} dark />
            </div>
          </Container>
        </section>
      )}

      {/* FAQs */}
      {service.faqs?.length > 0 && (
        <section className="py-20 bg-[#F7F4EF] border-t border-[#292522]/10">
          <Container narrow>
            <SectionHeading
              eyebrow="Common Questions"
              title="Frequently Asked"
              align="center"
              className="mb-12"
            />
            <div className="divide-y divide-[#292522]/12 border-y border-[#292522]/12">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="py-7 space-y-2.5">
                  <h3 className="font-serif text-2xl font-light text-[#292522]">{faq.q}</h3>
                  <p className="text-[15px] leading-[1.8] text-[#766B63] font-light">{faq.a}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Related Albums */}
      {relatedAlbums.length > 0 && (
        <section className="py-20 bg-[#E8DED2]/45 border-t border-[#292522]/8">
          <Container wide>
            <SectionHeading
              eyebrow="Portfolio"
              title={`Related ${service.shortLabel} Stories`}
              className="mb-12"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedAlbums.map((album, idx) => (
                <AlbumCard key={album.id} album={album} index={idx} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <BookingCTA
        title={`Enquire About ${service.title}`}
        description="Share your date and location to receive availability and tailored package details."
        primaryLabel="Book Your Shoot"
        secondaryLabel="View Packages"
        secondaryTo="/packages"
      />

      <VideoLightbox film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
