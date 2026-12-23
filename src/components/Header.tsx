import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PageRoute } from '../data/clinic';
import { gsap, EASE_CINEMATIC, prefersReducedMotion, useGSAP } from '../utils/gsapMotion';
import { BrandLogo } from './BrandLogo';
import { MagneticCta } from './MagneticCta';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onBookClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onBookClick,
}) => {
  const headerRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const scope = headerRef.current;
      if (!scope) return;

      const tl = gsap.timeline({ defaults: { ease: EASE_CINEMATIC } });

      // Logo enters LEFT → RIGHT (1.4s)
      tl.fromTo(
        '[data-nav-logo]',
        { x: -24, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.4, ease: 'expo.out', clearProps: 'transform' },
        0.1
      );

      // Navbar links enter with smooth mixed-direction stagger (1.2s)
      const links = scope.querySelectorAll<HTMLElement>('[data-nav-link]');
      const linkOffsets: Array<{ x: number; y: number }> = [
        { x: -14, y: 0 },
        { x: 0, y: -12 },
        { x: 0, y: 12 },
        { x: 0, y: -12 },
        { x: 0, y: 12 },
        { x: 14, y: 0 },
      ];
      links.forEach((link, idx) => {
        const offset = linkOffsets[idx % linkOffsets.length];
        tl.fromTo(
          link,
          { x: offset.x, y: offset.y, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.22 + idx * 0.08
        );
      });

      // Right CTA enters RIGHT → LEFT (1.35s)
      tl.fromTo(
        '[data-nav-cta]',
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.35, ease: 'power3.out', clearProps: 'transform' },
        0.42
      );
    },
    { scope: headerRef }
  );

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/92 backdrop-blur-md border-b border-outline shadow-[0_2px_20px_rgba(17,17,17,0.04)]'
          : 'bg-surface border-b border-outline/70'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-8">
        <button
          type="button"
          data-nav-logo
          onClick={() => handleLinkClick('home')}
          className="flex items-center shrink-0 cursor-pointer"
          aria-label="Ritam Dental Home"
        >
          <BrandLogo variant="light" />
        </button>

        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                data-nav-link
                onClick={() => handleLinkClick(item.route)}
                className={`relative font-label text-sm pb-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? 'text-on-surface font-semibold'
                    : 'text-muted font-medium hover:text-on-surface'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-primary"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div data-nav-cta className="flex items-center gap-3 shrink-0">
          <MagneticCta
            cursorLabel="Book"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-90"
          >
            Book Appointment
          </MagneticCta>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline bg-surface text-on-surface hover:bg-surface-warm transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-surface border-t border-outline px-6 py-6 shadow-sm"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => {
                const isActive = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`text-left font-label text-base py-2 cursor-pointer transition-colors ${
                      isActive
                        ? 'font-semibold text-on-surface'
                        : 'font-medium text-muted hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookClick();
                }}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-sm font-semibold cursor-pointer"
              >
                Book Appointment
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
