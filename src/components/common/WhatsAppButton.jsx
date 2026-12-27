import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/mediaUtils';
import { siteConfig } from '../../config/siteConfig';

export default function WhatsAppButton() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsappDefaultMessage);

  // Only render once a valid WhatsApp number is configured
  if (!whatsappUrl) return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 bg-[#1D1B19] text-[#FFFFFF] border border-[#9A8170]/50 px-3.5 py-3 sm:px-4 sm:py-3 shadow-lg hover:bg-[#9A8170] hover:border-[#9A8170] transition-all duration-300"
    >
      <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.6} />
      <span className="text-[11px] uppercase tracking-[0.2em] hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
