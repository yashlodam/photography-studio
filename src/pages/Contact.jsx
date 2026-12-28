import React from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ContactDetails from '../components/booking/ContactDetails';
import BookingForm from '../components/booking/BookingForm';

export default function Contact() {
  useDocumentTitle(
    'Contact & Book a Shoot in Akola, Pune & Nashik',
    'Enquire directly via WhatsApp or email to check availability for weddings, pre-wedding films, maternity, baby shower, newborn, portrait, and event photography with Saurabh Ingle Photography.'
  );

  const location = useLocation();
  const defaultService = location.state?.service || '';

  return (
    <section className="pt-32 sm:pt-40 pb-24 bg-[#F7F4EF]">
      <Container wide>
        <SectionHeading
          eyebrow="Enquiries & Bookings"
          title="Book Your Shoot"
          description="We take on a curated number of celebrations each season to give every story dedicated care and creative attention."
          align="center"
          as="h1"
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <ContactDetails />
          </div>
          <div className="lg:col-span-7">
            <BookingForm defaultService={defaultService} />
          </div>
        </div>
      </Container>
    </section>
  );
}
