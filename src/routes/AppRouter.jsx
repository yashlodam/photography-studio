import React, { Suspense, lazy } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Home from '../pages/Home';

// Route-level code splitting so visitors landing on / only download the homepage
const Portfolio = lazy(() => import('../pages/Portfolio'));
const CategoryPortfolio = lazy(() => import('../pages/CategoryPortfolio'));
const AlbumDetails = lazy(() => import('../pages/AlbumDetails'));
const WeddingFilms = lazy(() => import('../pages/WeddingFilms'));
const Services = lazy(() => import('../pages/Services'));
const ServiceDetails = lazy(() => import('../pages/ServiceDetails'));
const About = lazy(() => import('../pages/About'));
const Packages = lazy(() => import('../pages/Packages'));
const Stories = lazy(() => import('../pages/Stories'));
const StoryDetails = lazy(() => import('../pages/StoryDetails'));
const Contact = lazy(() => import('../pages/Contact'));
const ThankYou = lazy(() => import('../pages/ThankYou'));
const PrivacyPolicy = lazy(() => import('../pages/PrivacyPolicy'));
const Terms = lazy(() => import('../pages/Terms'));
const NotFound = lazy(() => import('../pages/NotFound'));

function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[65vh] flex items-center justify-center bg-[#F7F4EF] pt-24"
    >
      <div className="flex flex-col items-center gap-3 text-[#766B63]">
        <span className="w-7 h-7 rounded-full border border-[#9A8170]/35 border-t-[#9A8170] animate-spin" />
        <span className="text-[10px] uppercase tracking-[0.26em]">Loading</span>
      </div>
    </div>
  );
}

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
        <Suspense fallback={<RouteFallback />}>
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
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
