import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { IMAGES, PageRoute, TREATMENTS } from '../data/clinic';
import {
  EASE_CINEMATIC,
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from '../utils/gsapMotion';
import { ImageWithFallback } from './ImageWithFallback';
import { SplitHeading } from './SplitHeading';

interface HorizontalTreatmentsProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const HorizontalTreatments: React.FC<HorizontalTreatmentsProps> = ({
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopPinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = sectionRef.current;
      if (!scope || prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      // Header entrance reveals (shared visual tone, never conflicts with pin)
      gsap.fromTo(
        '[data-tr="eyebrow"]',
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.25,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: scope,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-tr="cta"]',
        { x: 20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.25,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: scope,
            start: 'top 82%',
            once: true,
          },
        }
      );

      // DESKTOP & LAPTOP (1024px+): Restore original pinned horizontal scroll showcase
      mm.add('(min-width: 1024px)', () => {
        const pinEl = desktopPinRef.current;
        const trackEl = trackRef.current;
        if (!pinEl || !trackEl) return;

        const headingWords = pinEl.querySelectorAll<HTMLElement>(
          '[data-gsap="text-reveal"] [data-word]'
        );
        if (headingWords.length) {
          gsap.fromTo(
            headingWords,
            { yPercent: -108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.45,
              stagger: 0.08,
              ease: EASE_CINEMATIC,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: pinEl,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        const getScrollDistance = () => {
          const parentWidth = trackEl.parentElement?.clientWidth ?? window.innerWidth;
          return Math.max(0, trackEl.scrollWidth - parentWidth + 48);
        };

        const tween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${Math.max(400, getScrollDistance())}`,
            pin: true,
            scrub: 1.0,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                gsap.set(progressRef.current, { scaleX: Math.max(0.08, self.progress) });
              }
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      });

      // TABLET & MOBILE (<1024px): Two-column grid with alternating horizontal entrances
      mm.add('(max-width: 1023px)', () => {
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        const slideX = isMobile ? 18 : 30;

        const headingWords = scope.querySelectorAll<HTMLElement>(
          '[data-tr-mobile-header] [data-gsap="text-reveal"] [data-word]'
        );
        if (headingWords.length) {
          gsap.fromTo(
            headingWords,
            { yPercent: -108, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.25,
              stagger: 0.07,
              ease: EASE_CINEMATIC,
              clearProps: 'transform',
              scrollTrigger: {
                trigger: scope,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        const cards = scope.querySelectorAll<HTMLElement>('[data-treatment-grid-card]');
        cards.forEach((card, idx) => {
          const fromLeft = idx % 2 === 0;
          const imgFrame = card.querySelector<HTMLElement>('[data-treatment-img]');
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true,
            },
          });

          tl.fromTo(
            card,
            { x: fromLeft ? -slideX : slideX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1.15,
              delay: (idx % 2) * 0.14,
              ease: 'power3.out',
              clearProps: 'transform',
            }
          );

          if (imgFrame) {
            tl.fromTo(
              imgFrame,
              {
                clipPath: fromLeft
                  ? 'inset(0% 16% 0% 0%)'
                  : 'inset(0% 0% 0% 16%)',
              },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                duration: 1.3,
                ease: EASE_EDITORIAL,
                clearProps: 'clipPath',
              },
              '<'
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="treatments"
      className="scroll-mt-20 lg:scroll-mt-0 bg-surface-dark text-on-surface-dark overflow-x-clip"
    >
      {/* ==================================================
          DESKTOP & LAPTOP (1024px+): ORIGINAL PINNED HORIZONTAL TRACK
         ================================================== */}
      <div
        ref={desktopPinRef}
        className="hidden lg:flex flex-col justify-between h-screen min-h-[600px] pt-[96px] pb-5 xl:pt-[108px] xl:pb-8 overflow-hidden"
      >
        <div className="max-w-[1440px] w-full mx-auto px-12 flex items-end justify-between gap-8 shrink-0">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span
              data-tr="eyebrow"
              className="font-label text-xs font-semibold tracking-[0.16em] text-secondary"
            >
              SIGNATURE TREATMENTS
            </span>
            <SplitHeading
              direction="top"
              lines={['Comprehensive Care,', 'Tailored to You']}
              className="font-display text-[40px] xl:text-[52px] font-semibold tracking-[-0.03em] leading-[1.03] text-white"
            />
          </div>

          <div className="flex flex-col items-end gap-4 shrink-0">
            <button
              type="button"
              data-tr="cta"
              onClick={() => onNavigate('treatments')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-white border-b border-secondary/60 hover:border-white pb-1 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>All Treatments</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track */}
        <div className="w-full max-w-[1440px] mx-auto px-12 my-auto py-3 xl:py-6">
          <div
            ref={trackRef}
            data-treatment-track
            className="flex flex-nowrap gap-7 xl:gap-9 will-change-transform items-start"
          >
            {TREATMENTS.map((item) => (
              <article
                key={`desktop-${item.id}`}
                data-treatment-desktop-card
                data-cursor="Explore"
                onClick={() => onNavigate('treatments', item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate('treatments', item.id);
                  }
                }}
                aria-label={`${item.title} — ${item.shortDesc}`}
                className="group w-[350px] xl:w-[410px] shrink-0 flex flex-col gap-3 xl:gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-[24px]"
              >
                <div className="relative w-full aspect-[4/3] max-h-[34vh] xl:max-h-[42vh] overflow-hidden rounded-[22px] xl:rounded-[26px] bg-white/5">
                  <ImageWithFallback
                    src={item.featuredImage || IMAGES.treatmentSuite}
                    alt={item.title}
                    className={`w-full h-full object-cover ${
                      item.id === 'teeth-whitening' ? 'object-top' : 'object-center'
                    } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/10 to-black/22" />
                  <span className="absolute top-4 left-4 inline-flex items-center justify-center rounded-full bg-black/45 backdrop-blur-sm px-3 py-1.5 font-display text-sm xl:text-base font-medium text-white tabular-nums leading-none">
                    {item.index}
                  </span>
                  <div className="flex absolute bottom-4 right-4 xl:bottom-5 xl:right-5 w-10 h-10 xl:w-11 xl:h-11 rounded-full bg-white text-primary items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4 xl:w-5 xl:h-5" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 px-1">
                  <div className="flex items-center gap-2 text-xs text-secondary font-body">
                    <span className="truncate">{item.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums whitespace-nowrap shrink-0">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-[23px] xl:text-[29px] font-semibold tracking-[-0.025em] text-white leading-[1.12]">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-secondary/85 line-clamp-2 max-w-[40ch]">
                    {item.shortDesc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Progress Rail */}
        <div className="max-w-[1440px] w-full mx-auto px-12 flex items-center gap-6 shrink-0">
          <span className="font-display text-xs font-semibold tracking-[0.14em] text-secondary tabular-nums whitespace-nowrap">
            01 — 0{TREATMENTS.length}
          </span>
          <div className="h-[1px] flex-1 bg-white/15 relative overflow-hidden">
            <div
              ref={progressRef}
              style={{ transform: 'scaleX(0.08)' }}
              className="absolute inset-y-0 left-0 w-full bg-white origin-left"
            />
          </div>
          <span className="font-label text-[11px] font-medium tracking-[0.12em] uppercase text-secondary/80 whitespace-nowrap">
            Scroll to explore
          </span>
        </div>
      </div>

      {/* ==================================================
          MOBILE (<768px) & TABLET (768px–1023px): TWO-COLUMN GRID
         ================================================== */}
      <div className="lg:hidden max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-16 sm:py-24">
        <div
          data-tr-mobile-header
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12"
        >
          <div className="flex flex-col gap-2.5 max-w-xl">
            <span
              data-tr="eyebrow"
              className="font-label text-xs font-semibold tracking-[0.16em] text-secondary"
            >
              SIGNATURE TREATMENTS
            </span>
            <SplitHeading
              direction="top"
              lines={['Comprehensive Care,', 'Tailored to You']}
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.04] text-white"
            />
          </div>

          <button
            type="button"
            data-tr="cta"
            onClick={() => onNavigate('treatments')}
            className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-white border-b border-secondary/60 hover:border-white pb-1 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            <span>All Treatments</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-9 items-start">
          {TREATMENTS.map((item) => (
            <article
              key={`grid-${item.id}`}
              data-treatment-grid-card
              onClick={() => onNavigate('treatments', item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate('treatments', item.id);
                }
              }}
              aria-label={`${item.title} — ${item.shortDesc}`}
              className="group min-w-0 flex flex-col gap-2.5 sm:gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-[16px]"
            >
              <div
                data-treatment-img
                className="relative w-full aspect-[4/3] overflow-hidden rounded-[14px] sm:rounded-[20px] bg-white/5"
              >
                <ImageWithFallback
                  src={item.featuredImage || IMAGES.treatmentSuite}
                  alt={item.title}
                  className={`w-full h-full object-cover ${
                    item.id === 'teeth-whitening' ? 'object-top' : 'object-center'
                  } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-106`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/68 via-black/10 to-black/22" />
                <span className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 inline-flex items-center justify-center rounded-full bg-black/45 backdrop-blur-sm px-2.5 py-1 sm:px-3 sm:py-1 font-display text-xs sm:text-sm font-medium text-white tabular-nums leading-none">
                  {item.index}
                </span>
                <div className="hidden sm:flex absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full bg-white text-primary items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>

              <div className="flex flex-col gap-1 sm:gap-1.5 px-0.5">
                <div className="hidden sm:flex items-center gap-2 text-xs text-secondary font-body">
                  <span className="truncate">{item.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums whitespace-nowrap shrink-0">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.duration}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-1.5">
                  <h3 className="font-display font-semibold tracking-[-0.02em] text-white leading-[1.18] min-w-0 text-[13.5px] sm:text-xl">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    className="sm:hidden w-3.5 h-3.5 text-secondary shrink-0 mt-0.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>

                <p className="font-body text-[11px] sm:text-sm leading-[1.45] sm:leading-relaxed text-secondary/85 line-clamp-2">
                  {item.shortDesc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
