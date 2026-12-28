import React, { useState } from 'react';
import { Loader2, AlertCircle, MessageCircle, Mail } from 'lucide-react';
import { formatEnquirySummaryMessage } from '../../services/contactService';
import { buildWhatsAppUrl } from '../../utils/mediaUtils';
import { siteConfig } from '../../config/siteConfig';
import Button from '../common/Button';

const serviceOptions = [
  'Wedding Photography & Cinematography',
  'Wedding Photography',
  'Pre-Wedding Photography & Film',
  'Engagement Photography',
  'Maternity Photography',
  'Baby Shower Photography',
  'Newborn & Baby Photography',
  'Birthday Photography',
  'Anniversary Photography',
  'Family Photography',
  'Professional Portraits',
  'Corporate & Event Photography',
  'Other Special Occasion',
];

const initialForm = {
  fullName: '',
  phone: '',
  email: '',
  service: '',
  eventDate: '',
  eventLocation: '',
  budget: '',
  message: '',
};

export default function BookingForm({ defaultService = '' }) {
  const [form, setForm] = useState({ ...initialForm, service: defaultService });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: 'whatsapp'|'unconfigured'|'error', message }

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.service) {
      next.service = 'Please select a photography service.';
    }
    if (!form.eventDate) {
      next.eventDate = 'Please choose your preferred event date.';
    }
    if (!form.eventLocation.trim()) {
      next.eventLocation = 'Please share the event city or venue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitState) {
      setSubmitState(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!validate()) return;

    setSubmitting(true);
    setSubmitState(null);

    const whatsappMessage = formatEnquirySummaryMessage(form);
    const whatsappURL = buildWhatsAppUrl(whatsappMessage);

    if (!whatsappURL) {
      setSubmitting(false);
      setSubmitState({
        type: 'unconfigured',
        message:
          'WhatsApp contact number is not configured yet. Please reach out directly via email to discuss your date.',
      });
      return;
    }

    // Open WhatsApp synchronously from the user submit gesture to avoid popup blocking
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');

    // Keep form filled and provide truthful feedback (cannot verify whether Send was pressed in WhatsApp)
    setSubmitState({
      type: 'whatsapp',
      message:
        'WhatsApp has been opened with your prefilled booking details. Please review the message and press Send in WhatsApp to share your enquiry. If WhatsApp did not open, use the button below.',
    });

    setTimeout(() => {
      setSubmitting(false);
    }, 600);
  };

  const summaryMessage = formatEnquirySummaryMessage(form);
  const whatsappFallback = buildWhatsAppUrl(summaryMessage);
  const emailTarget = siteConfig.enquiryEmail || siteConfig.email;
  const mailtoFallback = emailTarget
    ? `mailto:${emailTarget}?subject=${encodeURIComponent(
        `Photography Enquiry — ${form.service || 'Upcoming Event'}`
      )}&body=${encodeURIComponent(summaryMessage)}`
    : null;

  const inputBase =
    'w-full bg-transparent border-b border-[#292522]/25 py-3 text-[15px] text-[#292522] placeholder:text-[#766B63]/60 focus:border-[#9A8170] focus:outline-none transition-colors';
  const labelBase = 'block text-[10px] uppercase tracking-[0.24em] text-[#766B63] mb-1.5';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#292522]/10 p-7 sm:p-10 lg:p-12 space-y-7"
    >
      <div className="space-y-2 pb-2 border-b border-[#292522]/10">
        <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A8170] font-medium block">
          Booking Enquiry
        </span>
        <h3 className="font-serif text-3xl font-light text-[#292522]">
          Tell Us About Your Story
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
        <div>
          <label htmlFor="fullName" className={labelBase}>
            Full Name <span className="text-[#9A8170]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            required
            aria-invalid={Boolean(errors.fullName)}
            className={inputBase}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelBase}>
            Mobile Number <span className="text-[#9A8170]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 ..."
            required
            aria-invalid={Boolean(errors.phone)}
            className={inputBase}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelBase}>
            Email Address <span className="text-[#9A8170]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(errors.email)}
            className={inputBase}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="service" className={labelBase}>
            Photography Service <span className="text-[#9A8170]">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.service)}
            className={`${inputBase} bg-[#FFFFFF]`}
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.service}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventDate" className={labelBase}>
            Event Date <span className="text-[#9A8170]">*</span>
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            value={form.eventDate}
            onChange={handleChange}
            required
            aria-invalid={Boolean(errors.eventDate)}
            className={inputBase}
          />
          {errors.eventDate && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.eventDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventLocation" className={labelBase}>
            Event Location <span className="text-[#9A8170]">*</span>
          </label>
          <input
            id="eventLocation"
            name="eventLocation"
            type="text"
            value={form.eventLocation}
            onChange={handleChange}
            placeholder="City / Venue"
            required
            aria-invalid={Boolean(errors.eventLocation)}
            className={inputBase}
          />
          {errors.eventLocation && (
            <p className="mt-1.5 text-xs text-[#8C3B2B]">{errors.eventLocation}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="budget" className={labelBase}>
          Approximate Budget <span className="text-[#766B63]/60">(Optional)</span>
        </label>
        <input
          id="budget"
          name="budget"
          type="text"
          value={form.budget}
          onChange={handleChange}
          placeholder="Optional investment range"
          className={inputBase}
        />
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Additional Requirements
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Share any details about your events, rituals, film ideas, or questions..."
          className={`${inputBase} resize-none`}
        />
      </div>

      {submitState && (
        <div
          role="alert"
          className="p-5 bg-[#F7F4EF] border border-[#9A8170]/45 space-y-3 text-sm text-[#292522]"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-[#9A8170] shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[#292522]/90">{submitState.message}</p>
          </div>
          {(whatsappFallback || mailtoFallback) && (
            <div className="flex flex-wrap gap-3 pt-1 pl-7">
              {whatsappFallback && (
                <a
                  href={whatsappFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1D1B19] text-[#FFFFFF] px-4 py-2 text-[11px] uppercase tracking-[0.2em] hover:bg-[#9A8170] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  Send via WhatsApp
                </a>
              )}
              {mailtoFallback && (
                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-2 border border-[#292522]/30 text-[#292522] px-4 py-2 text-[11px] uppercase tracking-[0.2em] hover:bg-[#292522] hover:text-[#FFFFFF] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send via Email
                </a>
              )}
            </div>
          )}
        </div>
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#766B63]">
          Fields marked with <span className="text-[#9A8170]">*</span> are required.
        </p>
        <Button type="submit" disabled={submitting} size="lg">
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          ) : (
            'Send Enquiry'
          )}
        </Button>
      </div>
    </form>
  );
}
