import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, ArrowUpRight, ChevronDown } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { siteConfig } from '../../config/siteConfig';
import MobileMenu from './MobileMenu';

// Full route list used inside mobile drawer
export const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Films', to: '/films' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Packages', to: '/packages' },
  { label: 'Stories', to: '/stories' },
  { label: 'Contact', to: '/contact' },
];

// Slimmed desktop nav: logo links Home, Enquire Now links Contact
const desktopNavItems = [
  { label: 'Portfolio', to: '/portfolio', hasDropdown: true },
  { label: 'Films', to: '/films' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Packages', to: '/packages' },
  { label: 'Stories', to: '/stories' },
];

const portfolioDropdownLinks = [
  { label: 'All Stories', to: '/portfolio' },
  { label: 'Weddings', to: '/portfolio/weddings' },
  { label: 'Pre-Wedding', to: '/portfolio/pre-wedding' },
  { label: 'Engagement', to: '/portfolio/engagement' },
  { label: 'Reception & Events', to: '/portfolio/events' },
  { label: 'Family', to: '/portfolio/family' },
  { label: 'Birthdays', to: '/portfolio/birthdays' },
  { label: 'Maternity', to: '/portfolio/maternity' },
  { label: 'Baby Shower', to: '/portfolio/baby-shower' },
  { label: 'Newborn', to: '/portfolio/newborn' },
  { label: 'Portraits', to: '/portfolio/professional' },
];

export default function Navbar() {
  const { isScrolled } = useScrollPosition(40);
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimer = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
    setPortfolioOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!portfolioOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPortfolioOpen(false);
    };
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPortfolioOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [portfolioOpen]);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setPortfolioOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPortfolioOpen(false), 140);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-out border-t-[2px] border-t-[#9A8170] border-b ${
          isScrolled
            ? 'h-[60px] sm:h-[66px] bg-gradient-to-b from-[#FFFFFF]/96 via-[#F7F4EF]/98 to-[#F2ECE3]/96 backdrop-blur-lg border-b-[#292522]/14 shadow-[0_12px_38px_-26px_rgba(29,27,25,0.48)]'
            : 'h-[64px] sm:h-[76px] bg-gradient-to-b from-[#FFFFFF]/92 via-[#F7F4EF]/95 to-[#F1EBE2]/92 backdrop-blur-lg border-b-[#292522]/10'
        }`}
      >
        <div className="mx-auto h-full max-w-[1580px] px-3.5 sm:px-8 lg:px-10 xl:px-12 flex items-center justify-between gap-2 sm:gap-4 xl:gap-8">
          {/* Left: Sharp Calligraphic SSI Crest + Crisp Vector Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-[#9A8170]"
            aria-label={`${siteConfig.studioName} home`}
          >
            <img
              src={siteConfig.logoPath}
              alt="SSI"
              className={`w-auto object-contain shrink-0 transition-all duration-300 group-hover:opacity-80 ${
                isScrolled
                  ? 'h-[26px] sm:h-[30px]'
                  : 'h-[28px] sm:h-[34px]'
              }`}
            />

            <span
              aria-hidden="true"
              className="h-6 sm:h-7 w-[1px] bg-[#9A8170]/45 shrink-0"
            />

            <span className="flex flex-col leading-none">
              <span
                className={`font-serif font-normal tracking-[0.04em] text-[#292522] whitespace-nowrap transition-all duration-300 ${
                  isScrolled
                    ? 'text-[16px] sm:text-[20px] xl:text-[22px]'
                    : 'text-[17px] sm:text-[22px] xl:text-[24px]'
                }`}
              >
                {siteConfig.studioName}
              </span>
              <span className="text-[7px] sm:text-[8.5px] uppercase tracking-[0.26em] sm:tracking-[0.3em] text-[#766B63] mt-0.5 sm:mt-1 whitespace-nowrap">
                Photography
              </span>
            </span>
          </Link>

          {/* Center: Slimmed Luxury Desktop Navigation with Portfolio Dropdown */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {desktopNavItems.map((item) => {
              if (item.hasDropdown) {
                const isPortfolioActive = pathname.startsWith('/portfolio');
                return (
                  <div
                    key={item.to}
                    ref={dropdownRef}
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleCloseDropdown}
                    className="relative"
                  >
                    <div className="flex items-center gap-1">
                      <NavLink
                        to={item.to}
                        className={`relative py-2 text-[10.5px] uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors duration-300 ${
                          isPortfolioActive
                            ? 'text-[#292522]'
                            : 'text-[#766B63] hover:text-[#292522]'
                        }`}
                      >
                        {item.label}
                        {isPortfolioActive && (
                          <motion.span
                            layoutId="navActiveUnderline"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                            className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9A8170]"
                          />
                        )}
                      </NavLink>
                      <button
                        type="button"
                        onClick={() => setPortfolioOpen((prev) => !prev)}
                        aria-label="Toggle portfolio categories menu"
                        aria-expanded={portfolioOpen}
                        className={`p-1 transition-colors cursor-pointer ${
                          portfolioOpen || isPortfolioActive
                            ? 'text-[#292522]'
                            : 'text-[#766B63] hover:text-[#292522]'
                        }`}
                      >
                        <ChevronDown
                          className={`w-3 h-3 transition-transform duration-300 ${
                            portfolioOpen ? 'rotate-180 text-[#9A8170]' : ''
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {portfolioOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50"
                        >
                          <div className="w-[340px] bg-[#F7F4EF]/98 backdrop-blur-lg border border-[#292522]/12 shadow-[0_24px_60px_-24px_rgba(29,27,25,0.42)] p-4">
                            <p className="text-[9px] uppercase tracking-[0.28em] text-[#9A8170] font-medium px-3 pb-2.5 mb-2 border-b border-[#292522]/10">
                              Browse Collections
                            </p>
                            <div className="grid grid-cols-2 gap-x-2 gap-y-0.5">
                              {portfolioDropdownLinks.map((sub) => (
                                <Link
                                  key={sub.to}
                                  to={sub.to}
                                  onClick={() => setPortfolioOpen(false)}
                                  className={`group/item px-3 py-2 text-[11px] tracking-[0.08em] transition-colors flex items-center justify-between ${
                                    pathname === sub.to
                                      ? 'text-[#9A8170] font-medium bg-[#E8DED2]/45'
                                      : 'text-[#292522]/85 hover:text-[#292522] hover:bg-[#E8DED2]/45'
                                  }`}
                                >
                                  <span>{sub.label}</span>
                                  <ArrowUpRight
                                    className="w-3 h-3 text-[#9A8170] opacity-0 group-hover/item:opacity-100 -translate-x-0.5 group-hover/item:translate-x-0 transition-all duration-200"
                                    strokeWidth={1.6}
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-2 text-[10.5px] uppercase tracking-[0.18em] font-medium whitespace-nowrap transition-colors duration-300 ${
                      isActive
                        ? 'text-[#292522]'
                        : 'text-[#766B63] hover:text-[#292522]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="navActiveUnderline"
                          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                          className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#9A8170]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Architectural Divider + Enquire CTA + Mobile Book & Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3.5 shrink-0">
            <span
              aria-hidden="true"
              className="hidden lg:block h-4 w-[1px] bg-[#292522]/15 mr-1"
            />
            <Link
              to="/contact"
              className="sm:hidden inline-flex items-center justify-center px-3 py-2 bg-[#292522] text-[#FFFFFF] text-[9.5px] uppercase tracking-[0.18em] font-medium whitespace-nowrap active:bg-[#9A8170] transition-colors"
            >
              Book
            </Link>

            <Link
              to="/contact"
              className="group hidden sm:inline-flex items-center justify-center gap-2 px-4 xl:px-5 py-2.5 bg-[#292522] text-[#FFFFFF] border border-[#292522] text-[10px] uppercase tracking-[0.22em] font-medium whitespace-nowrap hover:bg-[#9A8170] hover:border-[#9A8170] transition-all duration-300"
            >
              <span>Enquire Now</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center -mr-2 text-[#292522] hover:text-[#9A8170] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Ultra-fine bronze reading progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="absolute left-0 right-0 bottom-[-1px] h-[1.5px] bg-[#9A8170] pointer-events-none"
        />
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
      />
    </>
  );
}
