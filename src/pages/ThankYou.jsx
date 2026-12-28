import React from 'react';
import { useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import Container from '../components/common/Container';
import Button from '../components/common/Button';

export default function ThankYou() {
  useDocumentTitle('Thank You', 'Thank you for reaching out to Saurabh Ingle Photography.', {
    noindex: true,
  });
  const { state } = useLocation();

  return (
    <section className="min-h-[78vh] flex items-center pt-28 pb-20 bg-[#F7F4EF]">
      <Container narrow>
        <div className="text-center bg-[#FFFFFF] border border-[#292522]/10 p-10 sm:p-16 space-y-6">
          <div className="w-14 h-14 mx-auto border border-[#9A8170] flex items-center justify-center text-[#9A8170]">
            <Check className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <span className="text-[11px] uppercase tracking-[0.28em] text-[#9A8170] font-medium block">
            Enquiry Received
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#292522]">
            Thank You{state?.name ? `, ${state.name}` : ''}.
          </h1>
          <p className="text-[15px] leading-[1.85] text-[#766B63] font-light max-w-lg mx-auto">
            We appreciate you reaching out regarding{' '}
            {state?.service ? state.service : 'your upcoming occasion'}
            {state?.eventDate ? ` on ${state.eventDate}` : ''}. Our studio will review your details
            and respond promptly.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button to="/portfolio" variant="primary">
              Explore Portfolio
            </Button>
            <Button to="/" variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
