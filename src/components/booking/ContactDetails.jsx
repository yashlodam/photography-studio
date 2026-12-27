import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../common/SocialIcons';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/mediaUtils';

export default function ContactDetails() {
  const whatsappUrl = buildWhatsAppUrl();
  const socials = [
    siteConfig.social.instagram && {
      label: 'Instagram',
      href: siteConfig.social.instagram,
      icon: InstagramIcon,
    },
    siteConfig.social.facebook && {
      label: 'Facebook',
      href: siteConfig.social.facebook,
      icon: FacebookIcon,
    },
    siteConfig.social.youtube && {
      label: 'YouTube',
      href: siteConfig.social.youtube,
      icon: YoutubeIcon,
    },
  ].filter(Boolean);

  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <span className="text-[11px] uppercase tracking-[0.26em] text-[#9A8170] font-medium block">
          Studio Details
        </span>
        <h2 className="font-serif text-4xl font-light text-[#292522] leading-[1.12]">
          Let’s start a conversation.
        </h2>
        <p className="text-[15px] leading-[1.8] text-[#766B63] font-light">
          Share your celebration date, vision, and location. We respond promptly with availability
          and tailored collection details.
        </p>
      </div>

      <div className="space-y-6 border-t border-b border-[#292522]/12 py-8">
        {siteConfig.contactPhone && (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-[#9A8170]/35 flex items-center justify-center text-[#9A8170] shrink-0">
              <Phone className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#766B63] mb-1">Phone</p>
              <a
                href={`tel:${siteConfig.contactPhone.replace(/\s+/g, '')}`}
                className="text-base text-[#292522] hover:text-[#9A8170] transition-colors"
              >
                {siteConfig.contactPhone}
              </a>
            </div>
          </div>
        )}

        {(siteConfig.enquiryEmail || siteConfig.email) && (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-[#9A8170]/35 flex items-center justify-center text-[#9A8170] shrink-0">
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#766B63] mb-1">Email</p>
              <a
                href={`mailto:${siteConfig.enquiryEmail || siteConfig.email}`}
                className="text-base text-[#292522] hover:text-[#9A8170] transition-colors break-all"
              >
                {siteConfig.enquiryEmail || siteConfig.email}
              </a>
            </div>
          </div>
        )}

        {siteConfig.location && (
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 border border-[#9A8170]/35 flex items-center justify-center text-[#9A8170] shrink-0">
              <MapPin className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#766B63] mb-1">Location</p>
              <p className="text-base text-[#292522]">{siteConfig.location}</p>
              {siteConfig.serviceAreas?.length > 0 && (
                <p className="text-xs text-[#766B63] mt-1">
                  Serving: {siteConfig.serviceAreas.join(' · ')}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#1D1B19] text-[#FFFFFF] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#9A8170] transition-colors"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
          Message on WhatsApp
        </a>
      )}

      {socials.length > 0 && (
        <div className="space-y-3">
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#766B63]">Follow Along</p>
          <div className="flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 border border-[#292522]/20 flex items-center justify-center text-[#292522] hover:border-[#9A8170] hover:bg-[#9A8170] hover:text-[#FFFFFF] transition-colors"
              >
                <Icon className="w-4 h-4" strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
