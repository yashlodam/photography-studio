import React, { useState } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { homeSeo } from '../config/seoConfig';
import HeroVideo from '../components/home/HeroVideo';
import Introduction from '../components/home/Introduction';
import PhotographyCategories from '../components/home/PhotographyCategories';
import FeaturedFilms from '../components/home/FeaturedFilms';
import FeaturedPortfolio from '../components/home/FeaturedPortfolio';
import AboutPreview from '../components/home/AboutPreview';
import PhotographyProcess from '../components/home/PhotographyProcess';
import Testimonials from '../components/home/Testimonials';
import InstagramGallery from '../components/home/InstagramGallery';
import BookingCTA from '../components/home/BookingCTA';
import VideoLightbox from '../components/video/VideoLightbox';

export default function Home() {
  useDocumentTitle(homeSeo.title, homeSeo.description, { exactTitle: true });
  const [activeFilm, setActiveFilm] = useState(null);

  return (
    <>
      <HeroVideo />
      <Introduction />
      <PhotographyCategories />
      <FeaturedFilms onPlayFilm={setActiveFilm} />
      <FeaturedPortfolio />
      <AboutPreview />
      <PhotographyProcess />
      <Testimonials />
      <InstagramGallery />
      <BookingCTA />

      <VideoLightbox film={activeFilm} onClose={() => setActiveFilm(null)} />
    </>
  );
}
