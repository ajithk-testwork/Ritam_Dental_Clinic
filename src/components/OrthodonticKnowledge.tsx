import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Play,
} from 'lucide-react';
import { PageRoute } from '../data/clinic';
import {
  CLINIC_REELS,
  DR_SNEHA_MEDIA,
  ORTHODONTIC_SLIDES,
} from '../data/orthodonticKnowledge';
import {
  EASE_CINEMATIC,
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from '../utils/gsapMotion';
import { ImageWithFallback } from './ImageWithFallback';
import { SplitHeading } from './SplitHeading';

interface OrthodonticKnowledgeProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const OrthodonticKnowledge: React.FC<OrthodonticKnowledgeProps> = ({
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const prevIndexRef = useRef<number>(0);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const [activeIndex, setActiveIndex] = useState(0);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
  );
  const slide = ORTHODONTIC_SLIDES[activeIndex];

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // ScrollTrigger entrance animations + subtle background drift
  useGSAP(
    () => {
      const scope = sectionRef.current;
      if (!scope || prefersReducedMotion()) return;

      gsap.fromTo(
        '[data-ok="head"]',
        { y: -18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.35,
          stagger: 0.14,
          ease: EASE_EDITORIAL,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: scope,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-ok="copy-enter"]',
        { x: -26, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.45,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '[data-ok="stage"]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '[data-ok="visual-enter"]',
        { x: 28, clipPath: 'inset(0% 0% 0% 12%)', opacity: 0 },
        {
          x: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.65,
          ease: EASE_EDITORIAL,
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: '[data-ok="stage"]',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.to('[data-ok="bg-ring"]', {
        y: -44,
        rotation: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: scope,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      const awardCard = scope.querySelector<HTMLElement>('[data-ok="award"]');
      if (awardCard) {
        gsap.fromTo(
          awardCard,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.35,
            ease: EASE_EDITORIAL,
            clearProps: 'transform',
            scrollTrigger: {
              trigger: awardCard,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      const reels = scope.querySelectorAll<HTMLElement>('[data-ok="reel"]');
      if (reels.length) {
        gsap.fromTo(
          reels,
          {
            scale: 0.94,
            y: 22,
            clipPath: 'inset(10% 0% 0% 0%)',
            opacity: 0,
          },
          {
            scale: 1,
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.4,
            stagger: 0.14,
            ease: EASE_CINEMATIC,
            clearProps: 'clipPath,transform',
            scrollTrigger: {
              trigger: '[data-ok="reels-grid"]',
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  // Slide transition choreography via GSAP
  useGSAP(
    () => {
      const progressRatio = (activeIndex + 1) / ORTHODONTIC_SLIDES.length;
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: progressRatio,
          duration: prefersReducedMotion() ? 0 : 0.6,
          ease: EASE_EDITORIAL,
        });
      }

      if (prefersReducedMotion()) {
        prevIndexRef.current = activeIndex;
        return;
      }

      const direction = activeIndex >= prevIndexRef.current ? 1 : -1;
      prevIndexRef.current = activeIndex;

      if (visualRef.current) {
        gsap.fromTo(
          visualRef.current,
          {
            clipPath:
              direction > 0
                ? 'inset(0% 0% 0% 18%)'
                : 'inset(0% 18% 0% 0%)',
            x: direction * 20,
            opacity: 0.45,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            opacity: 1,
            duration: 0.72,
            ease: EASE_CINEMATIC,
          }
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { x: direction * -18, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: EASE_EDITORIAL,
          }
        );
      }

      if (counterRef.current) {
        gsap.fromTo(
          counterRef.current,
          { yPercent: direction * 70, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.42,
            ease: EASE_EDITORIAL,
          }
        );
      }
    },
    { dependencies: [activeIndex], scope: sectionRef }
  );

  const goTo = (nextIdx: number) => {
    const total = ORTHODONTIC_SLIDES.length;
    setActiveIndex(((nextIdx % total) + total) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(activeIndex - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      goTo(delta < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="orthodontic-knowledge"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Orthodontic Knowledge by Dr. Sneha Devarakonda"
      className="relative bg-[#FBF8F4] text-on-surface py-24 lg:py-32 border-t border-outline overflow-x-clip focus:outline-none"
    >
      {/* Subtle decorative drifting ring */}
      <svg
        data-ok="bg-ring"
        aria-hidden="true"
        viewBox="0 0 420 420"
        className="pointer-events-none hidden lg:block absolute -top-24 -right-24 w-[420px] h-[420px] text-[#6B1D2B]/[0.07]"
        fill="none"
      >
        <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="210"
          cy="210"
          r="142"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-16">
          <div className="max-w-3xl flex flex-col gap-3">
            <span
              data-ok="head"
              className="font-label text-xs font-semibold tracking-[0.16em] text-[#6B1D2B]"
            >
              ORTHODONTIC INSIGHTS BY DR. SNEHA
            </span>
            <SplitHeading
              lines={['Beyond Braces.', 'Towards Better Smiles.']}
              className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.035em] leading-[1.03] text-on-surface"
            />
          </div>

          <p
            data-ok="head"
            className="font-body text-base leading-[1.68] text-muted max-w-md"
          >
            Understanding your orthodontic journey is just as important as the
            treatment itself. Explore practical insights and guidance from Dr.
            Sneha Devarakonda.
          </p>
        </div>

        {/* ==================================================
            7-SLIDE INTERACTIVE EDITORIAL CAROUSEL
           ================================================== */}
        <div
          data-ok="stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Text Column (Left on Desktop, Below on Mobile) */}
          <div
            data-ok="copy-enter"
            className="order-2 lg:order-1 lg:col-span-6 flex flex-col gap-7"
          >
            {/* Animated Slide Counter + Category Label */}
            <div className="flex items-center justify-between border-b border-outline-warm/80 pb-4">
              <div className="flex items-center gap-3 font-display text-sm tabular-nums">
                <span className="inline-block overflow-hidden h-5 leading-5">
                  <span
                    ref={counterRef}
                    className="inline-block font-bold text-[#6B1D2B]"
                  >
                    {slide.index}
                  </span>
                </span>
                <span className="text-muted">/</span>
                <span className="text-muted font-medium">07</span>
                <span className="h-3 w-px bg-outline-warm mx-1" aria-hidden="true" />
                <span className="font-label text-[11px] font-semibold tracking-[0.16em] text-muted uppercase">
                  {slide.label}
                </span>
              </div>

              {/* Desktop Prev/Next */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  aria-label="Previous orthodontic insight"
                  className="w-10 h-10 rounded-full border border-outline-warm text-on-surface flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  aria-label="Next orthodontic insight"
                  className="w-10 h-10 rounded-full border border-outline-warm text-on-surface flex items-center justify-center hover:bg-[#111111] hover:border-[#111111] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Slide Educational Copy */}
            <div ref={copyRef} className="flex flex-col gap-5 min-h-[250px]">
              <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-on-surface">
                {slide.title}
              </h3>

              <p className="font-body text-base sm:text-[17px] leading-[1.7] text-on-surface/80 max-w-[52ch]">
                {slide.summary}
              </p>

              <ul className="flex flex-col gap-2.5 pt-1">
                {slide.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 font-body text-[15px] text-on-surface/85"
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#6B1D2B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Animated Progress Indicator */}
            <div className="flex flex-col gap-4">
              <div className="h-[2px] w-full bg-outline-warm/60 relative overflow-hidden">
                <div
                  ref={progressRef}
                  style={{
                    transform: `scaleX(${(activeIndex + 1) / ORTHODONTIC_SLIDES.length})`,
                  }}
                  className="absolute inset-y-0 left-0 w-full bg-[#6B1D2B] origin-left will-change-transform"
                />
              </div>

              {/* Numbered Slide Jump Rail */}
              <div
                role="tablist"
                aria-label="Orthodontic insight slides"
                className="flex flex-wrap items-center gap-2"
              >
                {ORTHODONTIC_SLIDES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${item.index}: ${item.title}`}
                      onClick={() => goTo(idx)}
                      className={`relative px-3.5 py-1.5 rounded-full font-display text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white'
                          : 'text-muted hover:text-on-surface bg-surface/60 border border-outline-warm/60'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="ok-active-tab"
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 rounded-full bg-[#6B1D2B]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{item.index}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Attribution & Profile Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-outline-warm/80">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-warm bg-surface shrink-0">
                  <ImageWithFallback
                    src={DR_SNEHA_MEDIA.portrait}
                    alt={DR_SNEHA_MEDIA.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-xs text-muted">
                    Educational insights by
                  </span>
                  <span className="font-display text-sm font-semibold text-on-surface">
                    {DR_SNEHA_MEDIA.name}
                  </span>
                </div>
              </div>

              <button
                type="button"
                data-cursor="Profile"
                onClick={() => onNavigate('doctors', 'sneha-devarakonda')}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 font-label text-xs font-semibold tracking-[0.06em] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#6B1D2B] transition-colors"
              >
                <span>Explore Doctor Profile</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Featured Slide Artwork Column (Right on Desktop, Top on Mobile) */}
          <div
            data-ok="visual-enter"
            className="order-1 lg:order-2 lg:col-span-6 lg:pl-6"
          >
            <div
              ref={visualRef}
              className="group relative mx-auto max-w-[490px] aspect-[4/5] w-full rounded-[28px] overflow-hidden border border-[#E5DCD2] bg-white shadow-[0_26px_70px_rgba(17,17,17,0.08)] will-change-transform"
            >
              {slide.imageSrc ? (
                <img
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              ) : (
                /* Intentional editorial publication plate preserving burgundy highlight aesthetic
                   until the 7 authentic Instagram screenshots are uploaded. */
                <div className="relative w-full h-full flex flex-col justify-between p-8 sm:p-10 bg-white">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#6B1D2B]/[0.05]"
                  />
                  <div className="relative flex items-center justify-between border-b border-black/10 pb-4">
                    <span className="inline-flex items-center gap-2 font-label text-[10px] font-semibold tracking-[0.2em] uppercase text-[#6B1D2B]">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>ORTHODONTIC NOTES</span>
                    </span>
                    <span className="font-display text-xs font-semibold text-muted tabular-nums">
                      {slide.index} / 07
                    </span>
                  </div>

                  <div className="relative flex flex-col gap-5 my-auto py-6">
                    <span className="font-display text-6xl sm:text-7xl font-bold tracking-[-0.05em] leading-none text-[#6B1D2B]">
                      {slide.index}
                    </span>
                    <h4 className="font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#111111] uppercase">
                      {slide.title}
                    </h4>
                    <div className="w-12 h-[2px] bg-[#6B1D2B]" aria-hidden="true" />
                    <p className="font-body text-sm sm:text-[15px] leading-relaxed text-[#5D5750]">
                      {slide.accentNote}
                    </p>
                  </div>

                  <div className="relative flex items-center justify-between border-t border-black/10 pt-4 text-[11px] font-label font-medium text-muted">
                    <span>{DR_SNEHA_MEDIA.name}</span>
                    <span>Ritam Dental</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ==================================================
            UPLOADED VIDEOS & RECOGNITION STRIP
           ================================================== */}
        <div className="mt-16 pt-12 md:mt-24 md:pt-16 border-t border-outline-warm/80">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-7 md:mb-10">
            <div className="flex flex-col gap-1.5 md:gap-2">
              <span className="font-label text-[11px] md:text-xs font-semibold tracking-[0.16em] text-[#6B1D2B]">
                WATCH &amp; LEARN
              </span>
              <h3 className="font-display text-[22px] sm:text-2xl md:text-3xl font-semibold tracking-[-0.025em] leading-[1.18] text-on-surface">
                Short Guides from Dr. Sneha &amp; the Clinic
              </h3>
            </div>

            <div
              data-ok="award"
              className="inline-flex items-center gap-2.5 md:gap-3 self-start md:self-auto rounded-2xl bg-white border border-outline-warm/80 px-3.5 py-2 md:px-4 md:py-2.5"
            >
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden shrink-0">
                <ImageWithFallback
                  src={DR_SNEHA_MEDIA.awardCandid}
                  alt="Dr. Sneha Devarakonda holding STAR Summit 2025 awards"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col">
                <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-semibold text-[#6B1D2B]">
                  <Award className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>1st Place · STAR Summit 2025</span>
                </span>
                <span className="font-body text-[11px] text-muted">
                  Saveetha Dental College
                </span>
              </div>
            </div>
          </div>

          <div
            data-ok="reels-grid"
            className="grid grid-cols-2 gap-x-3 gap-y-5 md:flex md:gap-5 md:overflow-x-auto md:pb-2 md:snap-x md:snap-mandatory lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0"
          >
            {CLINIC_REELS.map((reel) => {
              const isPlaying = playingReelId === reel.id;
              return (
                <article
                  key={reel.id}
                  data-ok="reel"
                  className="min-w-0 h-full md:h-auto md:w-[280px] lg:w-auto shrink-0 md:snap-start flex flex-col gap-2 md:gap-3"
                >
                  <div className="relative aspect-[9/14] md:aspect-[9/16] w-full rounded-[14px] md:rounded-[20px] overflow-hidden bg-[#111111] border border-outline-warm/60 shadow-[0_10px_24px_rgba(17,17,17,0.08)] md:shadow-[0_14px_34px_rgba(17,17,17,0.08)]">
                    <video
                      ref={(el) => {
                        videoRefs.current[reel.id] = el;
                      }}
                      src={reel.src}
                      controls={!isMobile || isPlaying}
                      playsInline
                      preload="metadata"
                      aria-label={reel.title}
                      onPlay={() => setPlayingReelId(reel.id)}
                      onEnded={() =>
                        setPlayingReelId((curr) => (curr === reel.id ? null : curr))
                      }
                      className="w-full h-full object-cover"
                    />
                    <span className="pointer-events-none absolute top-2 left-2 md:top-3 md:left-3 inline-flex items-center gap-1 rounded-full bg-black/65 backdrop-blur-sm text-white px-2 py-0.5 md:px-2.5 md:py-1 font-label text-[9px] md:text-[10px] font-semibold tracking-[0.06em] md:tracking-[0.08em] uppercase">
                      <Play className="w-2 h-2 md:w-2.5 md:h-2.5 fill-current" aria-hidden="true" />
                      {reel.tag}
                    </span>
                    {!isPlaying && (
                      <button
                        type="button"
                        aria-label={`Play ${reel.title}`}
                        onClick={() => {
                          setPlayingReelId(reel.id);
                          const el = videoRefs.current[reel.id];
                          if (el) {
                            el.play().catch(() => {});
                          }
                        }}
                        className="md:hidden absolute inset-0 flex items-center justify-center bg-black/15 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <span className="w-11 h-11 rounded-full bg-black/60 backdrop-blur-sm border border-white/35 text-white flex items-center justify-center shadow-lg">
                          <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="flex flex-col gap-0.5 md:gap-1 px-0.5">
                    <h4 className="font-display text-[13px] sm:text-sm md:text-base font-semibold text-on-surface leading-[1.28] md:leading-snug line-clamp-2 md:line-clamp-none">
                      {reel.title}
                    </h4>
                    <p className="font-body text-[11px] md:text-xs leading-[1.42] md:leading-relaxed text-muted line-clamp-2 md:line-clamp-none">
                      {reel.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
