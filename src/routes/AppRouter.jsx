import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Home from '../pages/Home';
import Portfolio from '../pages/Portfolio';
import CategoryPortfolio from '../pages/CategoryPortfolio';
import AlbumDetails from '../pages/AlbumDetails';
import WeddingFilms from '../pages/WeddingFilms';
import Services from '../pages/Services';
import ServiceDetails from '../pages/ServiceDetails';
import About from '../pages/About';
import Packages from '../pages/Packages';
import Stories from '../pages/Stories';
import StoryDetails from '../pages/StoryDetails';
import Contact from '../pages/Contact';
import ThankYou from '../pages/ThankYou';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import Terms from '../pages/Terms';
import NotFound from '../pages/NotFound';

export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />

          {/* Portfolio & Individual Album Routes */}
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:category" element={<CategoryPortfolio />} />
          <Route path="/portfolio/:category/:albumSlug" element={<AlbumDetails />} />

          {/* Cinematography */}
          <Route path="/films" element={<WeddingFilms />} />

          {/* Services */}
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceSlug" element={<ServiceDetails />} />

          {/* Brand, Packages & Journal */}
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/stories/:storySlug" element={<StoryDetails />} />

          {/* Contact & Legal */}
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<Terms />} />

          {/* Fallback 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
