import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/common/Container';
import Button from '../components/common/Button';

export default function NotFound() {
  useDocumentTitle('Page Not Found', 'The page you requested could not be found.', {
    noindex: true,
  });

  return (
    <section className="min-h-[80vh] flex items-center pt-28 pb-20 bg-[#F7F4EF]">
      <Container narrow>
        <div className="text-center space-y-6">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#9A8170] font-medium block">
            404 — Not Found
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-light text-[#292522] leading-tight">
            This frame seems to be missing.
          </h1>
          <p className="text-[15px] text-[#766B63] font-light max-w-md mx-auto leading-relaxed">
            The page you requested could not be found. Return home or explore our curated portfolio
            and films.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="primary">
              Return Home
            </Button>
            <Button to="/portfolio" variant="secondary">
              View Portfolio
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
