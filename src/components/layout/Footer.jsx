import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { InstagramIcon, FacebookIcon, YoutubeIcon } from '../common/SocialIcons';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/mediaUtils';
import Container from '../common/Container';

const pageLinks = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Wedding Films', to: '/films' },
  { label: 'Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Packages', to: '/packages' },
  { label: 'Stories', to: '/stories' },
  { label: 'Contact', to: '/contact' },
];

const categoryLinks = [
  { label: 'Wedding Photography', to: '/portfolio/weddings' },
  { label: 'Pre-Wedding Stories', to: '/portfolio/pre-wedding' },
  { label: 'Engagement', to: '/portfolio/engagement' },
  { label: 'Reception & Events', to: '/portfolio/events' },
  { label: 'Family Portraits', to: '/portfolio/family' },
  { label: 'Birthdays', to: '/portfolio/birthdays' },
  { label: 'Maternity & Newborn', to: '/portfolio/maternity' },
  { label: 'Baby Shower', to: '/portfolio/baby-shower' },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl();
  const socialLinks = [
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
    <footer className="bg-[#1D1B19] text-[#E8DED2] border-t border-[#9A8170]/20">
      <Container wide className="pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#FFFFFF]/10">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3.5" aria-label={`${siteConfig.studioName} home`}>
              <img
                src={siteConfig.logoLightPath || siteConfig.logoPath}
                alt="SSI"
                className="h-10 sm:h-11 w-auto object-contain shrink-0"
              />
              <span aria-hidden="true" className="h-8 w-[1px] bg-[#9A8170]/50 shrink-0" />
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[23px] sm:text-[26px] text-[#FFFFFF] tracking-[0.05em] whitespace-nowrap">
                  {siteConfig.studioName}
                </span>
                <span className="text-[8.5px] uppercase tracking-[0.3em] text-[#9A8170] mt-1.5 whitespace-nowrap">
                  Photo &amp; Cinema
                </span>
              </span>
            </Link>

            <p className="text-sm leading-[1.85] text-[#E8DED2]/70 max-w-sm font-light">
              {siteConfig.description}
            </p>

            {socialLinks.length > 0 && (
              <div className="flex items-center gap-3 pt-1">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 border border-[#FFFFFF]/20 flex items-center justify-center text-[#E8DED2] hover:border-[#9A8170] hover:bg-[#9A8170] hover:text-[#FFFFFF] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#9A8170] font-sans font-medium">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#E8DED2]/75 hover:text-[#FFFFFF] transition-colors font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Photography Categories */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#9A8170] font-sans font-medium">
              Collections
            </h3>
            <ul className="space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#E8DED2]/75 hover:text-[#FFFFFF] transition-colors font-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[11px] uppercase tracking-[0.26em] text-[#9A8170] font-sans font-medium">
              Get in Touch
            </h3>
            <ul className="space-y-3.5 text-sm font-light text-[#E8DED2]/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A8170] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{siteConfig.location}</span>
              </li>

              {siteConfig.contactPhone && (
                <li className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#9A8170] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <a
                    href={`tel:${siteConfig.contactPhone.replace(/\s+/g, '')}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {siteConfig.contactPhone}
                  </a>
                </li>
              )}

              {siteConfig.email && (
                <li className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#9A8170] shrink-0 mt-0.5" strokeWidth={1.5} />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-[#FFFFFF] transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </li>
              )}

              {whatsappUrl && (
                <li className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF] border border-[#9A8170]/60 px-4 py-2.5 hover:bg-[#9A8170] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.6} />
                    Chat on WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E8DED2]/55 font-light">
          <div className="flex flex-col items-center sm:items-start gap-1.5 text-center sm:text-left">
            <p>
              &copy; {siteConfig.establishedYear} {siteConfig.copyrightName}. All rights reserved.
            </p>
            {siteConfig.developerName && (
              <p className="text-[11px] tracking-[0.04em] text-[#E8DED2]/50">
                Designed &amp; Developed by{' '}
                {siteConfig.developerUrl ? (
                  <a
                    href={siteConfig.developerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-medium text-[#D4B08C] hover:text-[#F5E1C8] underline underline-offset-4 decoration-[#D4B08C]/45 hover:decoration-[#F5E1C8] transition-colors duration-300"
                  >
                    <span>{siteConfig.developerName}</span>
                    <ArrowUpRight
                      className="w-3 h-3 text-[#D4B08C] group-hover:text-[#F5E1C8] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.7}
                    />
                  </a>
                ) : (
                  <span className="font-medium text-[#D4B08C]">{siteConfig.developerName}</span>
                )}
              </p>
            )}
          </div>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#FFFFFF] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#FFFFFF] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
