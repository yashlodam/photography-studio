import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, ArrowRight, MessageCircle } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/mediaUtils';

export default function MobileMenu({ isOpen, onClose, navItems }) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#1D1B19]/60 backdrop-blur-[2px] lg:hidden"
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[380px] bg-[#F7F4EF] text-[#292522] flex flex-col justify-between px-7 py-6 shadow-2xl lg:hidden overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#292522]/12">
                <Link
                  to="/"
                  onClick={onClose}
                  className="flex items-center gap-2.5"
                  aria-label={`${siteConfig.studioName} home`}
                >
                  <img
                    src={siteConfig.logoPath}
                    alt="SSI"
                    className="h-[30px] w-auto object-contain shrink-0"
                  />
                  <span aria-hidden="true" className="h-6 w-[1px] bg-[#9A8170]/45 shrink-0" />
                  <span className="flex flex-col leading-none">
                    <span className="font-serif text-[19px] tracking-[0.04em] text-[#292522] whitespace-nowrap">
                      {siteConfig.studioName}
                    </span>
                    <span className="text-[7.5px] uppercase tracking-[0.28em] text-[#766B63] mt-0.5">
                      Photography
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="p-2 -mr-2 text-[#292522] hover:text-[#9A8170] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="mt-6 flex flex-col">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.035, duration: 0.35 }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 border-b border-[#292522]/8 font-serif text-[28px] font-light transition-colors ${
                          isActive ? 'text-[#9A8170]' : 'text-[#292522] hover:text-[#9A8170]'
                        }`
                      }
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-sans text-[10px] tracking-[0.2em] text-[#9A8170]/80 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 opacity-40" strokeWidth={1.25} />
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="pt-7 mt-6 border-t border-[#292522]/12 space-y-3">
              <Link
                to="/contact"
                onClick={onClose}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#292522] text-[#FFFFFF] py-3.5 text-[11px] uppercase tracking-[0.22em] hover:bg-[#9A8170] transition-colors"
              >
                <span>Check Date Availability</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
              </Link>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#292522]/30 text-[#292522] py-3 text-[11px] uppercase tracking-[0.2em] hover:bg-[#292522] hover:text-[#FFFFFF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.6} />
                  <span>Chat on WhatsApp</span>
                </a>
              )}

              <p className="pt-1 text-[10px] uppercase tracking-[0.24em] text-[#766B63] text-center">
                {siteConfig.location
                  ? `${siteConfig.location} · Photo & Cinema`
                  : siteConfig.heroLabel}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
