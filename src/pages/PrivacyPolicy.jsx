import React from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { siteConfig } from '../config/siteConfig';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';

export default function PrivacyPolicy() {
  useDocumentTitle(
    'Privacy Policy',
    'Privacy policy explaining how Saurabh Ingle Photography handles booking enquiry and website information.'
  );

  return (
    <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
      <Container narrow>
        <SectionHeading eyebrow="Legal" title="Privacy Policy" as="h1" className="mb-12" />
        <div className="space-y-8 text-[15px] leading-[1.9] text-[#292522]/85 font-light">
          <p>
            This Privacy Policy explains how <strong>{siteConfig.studioName}</strong> handles
            personal information submitted through this website. Review and customize this text with
            your legal advisor prior to commercial launch.
          </p>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">Information We Collect</h2>
            <p className="text-[#766B63]">
              When you contact us through our booking form, WhatsApp, or email, we may receive your
              name, mobile number, email address, event date, event location, and enquiry notes.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">How We Use Information</h2>
            <p className="text-[#766B63]">
              We use submitted information solely to respond to booking enquiries, confirm date
              availability, prepare proposals, and coordinate commissioned photography or
              cinematography services.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-light text-[#292522]">Client Media &amp; Consent</h2>
            <p className="text-[#766B63]">
              Photographs and films are featured on this portfolio only in accordance with client
              agreements and publication permissions. Contact us directly to request removal or
              privacy adjustments for any published image.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
