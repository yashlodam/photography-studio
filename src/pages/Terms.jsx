import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { siteConfig } from '../config/siteConfig';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';

export default function Terms() {
  useDocumentTitle(
    'Terms & Conditions',
    'Website terms and conditions for Saurabh Ingle Photography.'
  );

  return (
    <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
      <Container narrow>
        <SectionHeading eyebrow="Legal" title="Terms & Conditions" as="h1" className="mb-12" />
        <div className="space-y-8 text-[15px] leading-[1.9] text-[#292522]/85 font-light">
          <p>
            Welcome to <strong>{siteConfig.studioName}</strong>. By browsing this website or
            submitting a booking enquiry, you agree to the studio terms outlined below.
          </p>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">Bookings &amp; Availability</h2>
            <p className="text-[#766B63]">
              Submitting an enquiry does not automatically reserve an event date. Bookings are
              confirmed only upon signed agreement and confirmation from the studio.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">Copyright &amp; Usage</h2>
            <p className="text-[#766B63]">
              All photographs, cinematic films, designs, and written content displayed on this
              website remain protected by copyright and may not be copied, redistributed, or used
              commercially without prior written permission.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">Music in Films</h2>
            <p className="text-[#766B63]">
              Embedded music inside published wedding and event films is governed by applicable
              licensing permissions held for each individual production.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
