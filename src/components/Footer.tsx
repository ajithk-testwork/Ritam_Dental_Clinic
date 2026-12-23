import React, { useRef } from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { CLINIC, PageRoute } from '../data/clinic';
import {
  EASE_SMOOTH,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from '../utils/gsapMotion';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const FOOTER_TREATMENTS = [
  { label: 'Dental Braces', id: 'dental-braces' },
  { label: 'Clear Aligners', id: 'clear-aligners' },
  { label: 'General Dentistry', id: 'general-dentistry' },
  { label: 'Dental Implants', id: 'dental-implants' },
  { label: 'Smile Makeover', id: 'smile-makeover' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!footerRef.current || prefersReducedMotion()) return;
      const cols = footerRef.current.querySelectorAll<HTMLElement>('[data-footer-col]');
      if (!cols.length) return;
      gsap.fromTo(
        cols,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.12,
          ease: EASE_SMOOTH,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );

      const wordmark = footerRef.current.querySelector<HTMLElement>('[data-footer-wordmark]');
      if (wordmark) {
        gsap.fromTo(
          wordmark,
          { yPercent: 55, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.65,
            ease: 'power4.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: wordmark,
              start: 'top 92%',
              once: true,
            },
          }
        );
      }
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="bg-surface-dark text-on-surface-dark pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div data-footer-col className="lg:col-span-4 flex flex-col gap-5 items-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer"
              aria-label="Ritam Dental Home"
            >
              <BrandLogo variant="dark" />
            </button>
            <p className="font-body text-sm leading-relaxed text-secondary max-w-xs">
              Thoughtful, modern dental care in T. Nagar, Chennai—crafted around comfort,
              clarity, and lasting oral health.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'appointment')}
              className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-on-surface-dark border-b border-secondary/50 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              <span>Schedule Appointment</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div data-footer-col className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="font-label text-xs font-semibold tracking-wide text-secondary">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: 'Home', route: 'home' as PageRoute },
                { label: 'About Us', route: 'about' as PageRoute },
                { label: 'Our Doctors', route: 'doctors' as PageRoute },
                { label: 'Gallery', route: 'gallery' as PageRoute },
                { label: 'Contact', route: 'contact' as PageRoute },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="font-body text-sm text-on-surface-dark/85 hover:text-secondary transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-col className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-label text-xs font-semibold tracking-wide text-secondary">
              Treatments
            </h3>
            <ul className="flex flex-col gap-2.5">
              {FOOTER_TREATMENTS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('treatments', item.id)}
                    className="font-body text-sm text-on-surface-dark/85 hover:text-secondary transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-col className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-label text-xs font-semibold tracking-wide text-secondary">
              Contact
            </h3>
            <div className="flex flex-col gap-2.5">
              <p className="font-body text-sm font-medium text-on-surface-dark">
                {CLINIC.upperName}
              </p>
              <p className="font-body text-sm text-secondary">{CLINIC.fullLocation}</p>
              <a
                href={CLINIC.phoneHref}
                className="font-body text-sm text-on-surface-dark hover:text-secondary transition-colors tabular-nums"
              >
                Phone: {CLINIC.phone}
              </a>
              <p className="font-body text-xs text-secondary/80">{CLINIC.hours}</p>
              <a
                href={CLINIC.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-body text-sm text-secondary hover:text-on-surface-dark transition-colors pt-1"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-sm text-secondary">{CLINIC.copyright}</p>
          <p className="font-body text-sm text-secondary">{CLINIC.area}</p>
        </div>

        <div className="mt-8 overflow-hidden select-none pointer-events-none" aria-hidden="true">
          <p
            data-footer-wordmark
            className="font-display font-extrabold uppercase tracking-[-0.055em] leading-[0.82] text-center text-[clamp(3rem,12vw,10.5rem)] text-white/[0.06] whitespace-nowrap will-change-transform"
          >
            {CLINIC.upperName}
          </p>
        </div>
      </div>
    </footer>
  );
};
