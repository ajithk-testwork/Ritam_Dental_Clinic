import React, { useRef } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { CLINIC, IMAGES, PageRoute } from '../data/clinic';
import {
  EASE_CINEMATIC,
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from '../utils/gsapMotion';
import { ImageWithFallback } from './ImageWithFallback';
import { MagneticCta } from './MagneticCta';

interface HeroSectionProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onBookClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onBookClick,
}) => {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = heroRef.current;
      if (!scope || prefersReducedMotion()) return;

      const isCompact = window.matchMedia('(max-width: 767px)').matches;
      const move = isCompact ? 18 : 34;

      // Keep subtle badge rotation continuous after rotational entrance
      gsap.to('[data-hero="badge-spin"]', {
        rotation: 360,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });

      // Gentle ambient breathing on floating indicator dot
      gsap.to('[data-hero="pulse-dot"]', {
        scale: 1.35,
        opacity: 0.48,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Slow, Luxury Overlapping Mixed-Direction Cinematic Landing Sequence
      const tl = gsap.timeline({ defaults: { ease: EASE_CINEMATIC } });

      // 1. Subtle warm-white backdrop reveal (1.8s)
      tl.fromTo(
        '[data-hero="backdrop"]',
        { opacity: 0 },
        { opacity: 1, duration: 1.8, ease: 'sine.inOut' },
        0
      )
        // 2. Background wordmark enters TOP → BOTTOM (2.0s)
        .fromTo(
          '[data-hero="wordmark"]',
          { y: isCompact ? -20 : -36, opacity: 0 },
          { y: 0, opacity: 1, duration: 2.0, ease: 'power3.out', clearProps: 'transform' },
          0.15
        )
        // 3. Eyebrow & vertical side rail enter LEFT → RIGHT (1.4s)
        .fromTo(
          '[data-hero="eyebrow"]',
          { x: -move * 0.7, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' },
          0.28
        )
        .fromTo(
          '[data-hero="side-rail"]',
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.4, ease: 'power3.out', clearProps: 'transform' },
          0.36
        )

        // 4. Headline line-by-line mask reveal TOP → BOTTOM (2.0s)
        .fromTo(
          '[data-hero="headline-line"]',
          { yPercent: -108, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: isCompact ? 1.55 : 2.0,
            stagger: 0.16,
            ease: 'power4.out',
            clearProps: 'transform',
          },
          0.32
        )

        // 5. Main hero image RIGHT → LEFT with smooth clip-path & gentle scale 1.08 → 1 (2.4s)
        .fromTo(
          '[data-hero="main-frame"]',
          { clipPath: 'inset(0% 0% 0% 100%)', x: move, opacity: 0.01 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            opacity: 1,
            duration: isCompact ? 1.85 : 2.4,
            ease: EASE_EDITORIAL,
            clearProps: 'clipPath,transform',
          },
          0.42
        )
        .fromTo(
          '[data-hero="main-img"]',
          { scale: 1.08 },
          {
            scale: 1.0,
            duration: isCompact ? 1.85 : 2.4,
            ease: EASE_EDITORIAL,
            clearProps: 'transform',
          },
          0.42
        )

        // 6. Supporting images enter DIAGONALLY (2.0s)
        // Secondary image (Digital Exam): DIAGONAL bottom-left → center
        .fromTo(
          '[data-hero="secondary-frame"]',
          {
            clipPath: 'inset(18% 18% 0% 0%)',
            x: -move * 0.78,
            y: move * 0.58,
            opacity: 0.01,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            y: 0,
            opacity: 1,
            duration: isCompact ? 1.55 : 2.0,
            ease: EASE_EDITORIAL,
            clearProps: 'clipPath,transform',
          },
          0.78
        )
        .fromTo(
          '[data-hero="secondary-img"]',
          { scale: 1.07 },
          {
            scale: 1.0,
            duration: isCompact ? 1.6 : 2.1,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.78
        )
        // Third image (Suite 01): DIAGONAL top-right → center
        .fromTo(
          '[data-hero="third-frame"]',
          {
            clipPath: 'inset(0% 0% 18% 18%)',
            x: move * 0.75,
            y: -move * 0.58,
            opacity: 0.01,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            y: 0,
            opacity: 1,
            duration: isCompact ? 1.55 : 2.0,
            ease: EASE_EDITORIAL,
            clearProps: 'clipPath,transform',
          },
          0.92
        )
        .fromTo(
          '[data-hero="third-img"]',
          { scale: 1.07 },
          {
            scale: 1.0,
            duration: isCompact ? 1.6 : 2.1,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.92
        )

        // 7. Description enters BOTTOM → TOP (1.6s)
        .fromTo(
          '[data-hero="desc"]',
          { y: isCompact ? 14 : 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isCompact ? 1.25 : 1.6,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.95
        )

        // 8. CTA buttons appear with BOTTOM → TOP stagger (1.5s)
        .fromTo(
          '[data-hero="cta"]',
          { y: isCompact ? 12 : 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: isCompact ? 1.2 : 1.5,
            stagger: 0.14,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          1.12
        )

        // 9. Floating elements settle with gentle directional & rotational choreography
        // Indicator: diagonal top-left
        .fromTo(
          '[data-hero="indicator"]',
          { x: -16, y: -12, opacity: 0, scale: 0.96 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          1.05
        )
        // Circular badge: subtle rotational entrance
        .fromTo(
          '[data-hero="badge"]',
          { scale: 0.88, opacity: 0, rotation: -18 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 1.8,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          1.18
        )
        // Floating phone card: RIGHT → LEFT with subtle rotation (1.8s)
        .fromTo(
          '[data-hero="contact-card"]',
          { x: isCompact ? 20 : 34, rotation: isCompact ? 1.5 : 3, scale: 0.96, opacity: 0 },
          {
            x: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: isCompact ? 1.4 : 1.8,
            ease: EASE_EDITORIAL,
            clearProps: 'transform',
          },
          1.28
        );

      // Gentle ambient float only on desktop after landing sequence settles
      if (!isCompact) {
        gsap.to('[data-hero="contact-card-float"]', {
          y: -5,
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 3.2,
        });
      }

      // Scroll-responsive multi-depth parallax
      const scrollTargets: Array<{
        sel: string;
        props: gsap.TweenVars;
      }> = [
        { sel: '[data-hero="wordmark-scroll"]', props: { xPercent: 8 } },
        { sel: '[data-hero="main-parallax"]', props: { y: 42 } },
        { sel: '[data-hero="secondary-parallax"]', props: { y: -32 } },
        { sel: '[data-hero="third-parallax"]', props: { y: 54 } },
        { sel: '[data-hero="badge-parallax"]', props: { y: -22 } },
      ];

      scrollTargets.forEach(({ sel, props }) => {
        gsap.to(sel, {
          ...props,
          ease: 'none',
          scrollTrigger: {
            trigger: scope,
            start: 'top 80px',
            end: 'bottom top',
            scrub: 1.2,
          },
        });
      });

      // Desktop-only subtle cursor-responsive multi-layer parallax
      const isFinePointer = window.matchMedia('(pointer: fine)').matches;
      let cleanupMouse: (() => void) | undefined;

      if (isFinePointer) {
        const layers: Array<{
          el: Element | null;
          strengthX: number;
          strengthY: number;
        }> = [
          {
            el: scope.querySelector('[data-hero="wordmark-mouse"]'),
            strengthX: -16,
            strengthY: -8,
          },
          {
            el: scope.querySelector('[data-hero="main-mouse"]'),
            strengthX: 10,
            strengthY: 8,
          },
          {
            el: scope.querySelector('[data-hero="secondary-mouse"]'),
            strengthX: -18,
            strengthY: -12,
          },
          {
            el: scope.querySelector('[data-hero="third-mouse"]'),
            strengthX: 16,
            strengthY: -12,
          },
          {
            el: scope.querySelector('[data-hero="badge-mouse"]'),
            strengthX: -12,
            strengthY: 10,
          },
        ];

        const setters = layers
          .filter((l): l is { el: Element; strengthX: number; strengthY: number } => Boolean(l.el))
          .map(({ el, strengthX, strengthY }) => ({
            setX: gsap.quickTo(el, 'x', { duration: 1.25, ease: 'power3.out' }),
            setY: gsap.quickTo(el, 'y', { duration: 1.25, ease: 'power3.out' }),
            strengthX,
            strengthY,
          }));

        const onMouseMove = (e: MouseEvent) => {
          const rect = scope.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          setters.forEach(({ setX, setY, strengthX, strengthY }) => {
            setX(nx * strengthX * 2);
            setY(ny * strengthY * 2);
          });
        };

        const onMouseLeave = () => {
          setters.forEach(({ setX, setY }) => {
            setX(0);
            setY(0);
          });
        };

        scope.addEventListener('mousemove', onMouseMove);
        scope.addEventListener('mouseleave', onMouseLeave);
        cleanupMouse = () => {
          scope.removeEventListener('mousemove', onMouseMove);
          scope.removeEventListener('mouseleave', onMouseLeave);
        };
      }

      return () => {
        if (cleanupMouse) cleanupMouse();
      };
    },
    { scope: heroRef }
  );

  const scrollToTreatments = () => {
    const el = document.getElementById('treatments');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('treatments');
    }
  };

  return (
    <section
      ref={heroRef}
      data-hero="section"
      aria-label="Ritam Dental Hero"
      className="relative w-full bg-[#FAF8F4] overflow-x-clip lg:min-h-[calc(100svh-80px)] flex items-center"
    >
      {/* Subtle architectural warm depth — ultra-restrained editorial light */}
      <div
        data-hero="backdrop"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 76% 30%, rgba(216, 207, 194, 0.28) 0%, rgba(250, 248, 244, 0) 52%), radial-gradient(circle at 18% 82%, rgba(216, 207, 194, 0.16) 0%, rgba(250, 248, 244, 0) 48%)',
        }}
      />

      {/* Subtle vertical architectural grid hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 max-w-[1440px] mx-auto px-12"
      >
        <div className="w-full h-full grid grid-cols-12">
          <div className="border-l border-black/[0.035]" />
          <div className="col-span-5" />
          <div className="border-l border-black/[0.035]" />
          <div className="col-span-5 border-r border-black/[0.035]" />
        </div>
      </div>

      {/* Oversized Subtle Background Brand Wordmark */}
      <div
        aria-hidden="true"
        data-hero="wordmark-scroll"
        className="pointer-events-none select-none absolute inset-x-0 top-[6%] sm:top-[8%] lg:top-[10%] flex justify-center overflow-hidden"
      >
        <div data-hero="wordmark-mouse" className="will-change-transform">
          <span
            data-hero="wordmark"
            className="block font-display font-extrabold uppercase tracking-[-0.065em] leading-[0.82] text-[clamp(6.8rem,23vw,22rem)] text-[#111111]/[0.034] whitespace-nowrap"
          >
            RITAM
          </span>
        </div>
      </div>

      {/* ELEMENT 4: Vertical Side Editorial Label (desktop xl+) */}
      <div
        data-hero="side-rail"
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center gap-4 absolute left-4 2xl:left-7 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
      >
        <span className="w-px h-14 bg-black/15" />
        <span className="font-label text-[10px] font-semibold tracking-[0.22em] text-muted uppercase [writing-mode:vertical-rl] rotate-180">
          MODERN DENTISTRY / CHENNAI
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#111111]/40" />
      </div>

      {/* Main Editorial Canvas */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-6 sm:py-8 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-4 items-center">
          {/* ==================================================
              TYPOGRAPHIC EDITORIAL COMPOSITION
             ================================================== */}
          <div className="lg:col-span-7 relative z-20 flex flex-col justify-between gap-5 sm:gap-6 lg:gap-8">
            {/* Upper Eyebrow */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              <div
                data-hero="eyebrow"
                className="inline-flex items-center gap-3 font-label text-[11px] font-semibold tracking-[0.2em] text-muted uppercase"
              >
                <span className="w-7 h-px bg-[#111111]/35 shrink-0" aria-hidden="true" />
                <span>RITAM DENTAL — T. NAGAR, CHENNAI</span>
              </div>

              {/* Mobile/Tablet inline appointment indicator */}
              <div
                data-hero="indicator"
                className="lg:hidden inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/92 backdrop-blur-md px-3.5 py-1.5 shadow-[0_6px_18px_rgba(17,17,17,0.05)]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                <span className="font-label text-[10px] font-semibold tracking-[0.16em] text-on-surface uppercase">
                  YOUR SMILE STARTS HERE
                </span>
              </div>
            </div>

            {/* Monumental Asymmetrical Headline */}
            <div className="relative">
              <h1 className="font-display uppercase text-on-surface select-none">
                <span className="sr-only">The Art of a Healthier Smile.</span>
                <span aria-hidden="true" className="block">
                  {/* Line 1: Sculptural Display */}
                  <span className="block overflow-hidden pb-[0.04em]">
                    <span
                      data-hero="headline-line"
                      className="block font-extrabold tracking-[-0.048em] leading-[0.88] text-[clamp(3.15rem,9vw,6.45rem)] lg:text-[clamp(3.9rem,6.7vw,6.45rem)] will-change-transform"
                    >
                      THE ART
                    </span>
                  </span>

                  {/* Line 2: Editorial Contrast + Indented */}
                  <span className="block overflow-hidden pb-[0.04em] mt-1 sm:mt-1.5">
                    <span
                      data-hero="headline-line"
                      className="flex items-baseline gap-4 pl-[10%] sm:pl-[14%] lg:pl-[16%] will-change-transform"
                    >
                      <span className="font-light tracking-[-0.03em] leading-[0.92] text-[clamp(2.25rem,6vw,4.35rem)] lg:text-[clamp(2.65rem,4.3vw,4.15rem)] text-[#5C5750]">
                        OF A
                      </span>
                      <span className="hidden sm:inline-block h-px w-16 lg:w-28 bg-black/15 self-center" />
                    </span>
                  </span>

                  {/* Line 3: Oversized Anchor Sweeping Toward Portrait */}
                  <span className="block overflow-hidden pb-[0.04em]">
                    <span
                      data-hero="headline-line"
                      className="block font-extrabold tracking-[-0.048em] leading-[0.88] text-[clamp(2.9rem,8.4vw,6.2rem)] lg:text-[clamp(3.6rem,6.25vw,6rem)] will-change-transform"
                    >
                      HEALTHIER
                    </span>
                  </span>

                  {/* Line 4: Indented Finale with Editorial Period */}
                  <span className="block overflow-hidden pb-[0.06em]">
                    <span
                      data-hero="headline-line"
                      className="block pl-[12%] sm:pl-[18%] lg:pl-[20%] font-bold tracking-[-0.05em] leading-[0.88] text-[clamp(3.25rem,9.2vw,6.8rem)] lg:text-[clamp(4rem,6.9vw,6.65rem)] will-change-transform"
                    >
                      SMILE<span className="text-[#9E9281]">.</span>
                    </span>
                  </span>
                </span>
              </h1>

              {/* ELEMENT 2: Circular Animated Rotating Badge — nested cleanly in empty space beside "OF A" */}
              <div
                data-hero="badge-parallax"
                className="hidden md:block absolute right-4 sm:right-6 lg:right-[2%] xl:right-[5%] top-[6%] lg:top-[6%] z-30 pointer-events-none"
              >
                <div data-hero="badge-mouse" className="will-change-transform">
                  <div
                    data-hero="badge"
                    className="relative w-[108px] h-[108px] lg:w-[116px] lg:h-[116px] rounded-full bg-[#FAF8F4]/86 backdrop-blur-sm border border-black/[0.09] shadow-[0_12px_32px_rgba(17,17,17,0.06)] flex items-center justify-center"
                  >
                    <svg
                      data-hero="badge-spin"
                      viewBox="0 0 120 120"
                      className="w-full h-full will-change-transform"
                      aria-hidden="true"
                    >
                      <defs>
                        <path
                          id="ritamHeroCircle"
                          d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                        />
                      </defs>
                      <text className="font-label text-[9.5px] font-semibold tracking-[0.22em] fill-[#111111] uppercase">
                        <textPath href="#ritamHeroCircle" startOffset="0%">
                          PERSONALISED DENTAL CARE • RITAM •
                        </textPath>
                      </text>
                    </svg>
                    <span className="absolute w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center">
                      <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Left Editorial Description + Dual CTAs */}
            <div className="flex flex-col gap-4 sm:gap-5 pt-1 sm:pl-[2%] lg:pl-[4%] max-w-[490px]">
              <p
                data-hero="desc"
                className="font-body text-[15px] sm:text-base lg:text-[17px] leading-[1.64] text-[#5B564F]"
              >
                Thoughtful dental care. Modern technology. Beautifully confident
                smiles.
              </p>

              <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                <div data-hero="cta">
                  <MagneticCta
                    onClick={onBookClick}
                    cursorLabel="Book"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#111111] text-white px-7 py-3.5 sm:px-8 sm:py-4 font-label text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 cursor-pointer shadow-[0_14px_34px_rgba(17,17,17,0.16)] transition-all duration-300 hover:bg-[#222222] hover:shadow-[0_18px_40px_rgba(17,17,17,0.22)]"
                  >
                    <span>BOOK YOUR APPOINTMENT</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </MagneticCta>
                </div>

                <button
                  type="button"
                  data-hero="cta"
                  data-cursor="Explore"
                  onClick={scrollToTreatments}
                  className="group inline-flex items-center gap-2 font-label text-xs font-semibold tracking-[0.12em] uppercase text-[#111111] border-b border-black/30 hover:border-[#111111] pb-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>EXPLORE OUR CARE</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* ==================================================
              LAYERED ASYMMETRIC PHOTOGRAPHY COLLAGE
             ================================================== */}
          <div className="lg:col-span-5 relative pt-1 lg:pt-0">
            <div className="relative mx-auto w-full max-w-[540px] lg:max-w-none h-[440px] sm:h-[515px] lg:h-[calc(100svh-140px)] lg:min-h-[560px] lg:max-h-[690px]">
              {/* ELEMENT 1: Floating Appointment Indicator (Desktop upper-left shoulder) */}
              <div
                data-hero="indicator"
                className="hidden lg:inline-flex items-center gap-2.5 absolute -top-2 left-0 xl:left-[-28px] z-30 rounded-full border border-black/[0.09] bg-white/92 backdrop-blur-md px-4 py-2 shadow-[0_12px_32px_rgba(17,17,17,0.07)]"
              >
                <span className="relative flex h-2 w-2 items-center justify-center">
                  <span
                    data-hero="pulse-dot"
                    className="absolute inline-flex h-full w-full rounded-full bg-[#111111]/45"
                  />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#111111]" />
                </span>
                <span className="font-label text-[10px] font-semibold tracking-[0.16em] text-[#111111] uppercase whitespace-nowrap">
                  YOUR SMILE STARTS HERE
                </span>
              </div>

              {/* MAIN IMAGE: Sculpted Asymmetric Arch Portrait */}
              <div
                data-hero="main-parallax"
                className="absolute top-2 sm:top-3 right-6 sm:right-14 lg:right-12 xl:right-14 w-[76%] sm:w-[68%] lg:w-[82%] xl:w-[81%] h-[84%] sm:h-[88%] z-10 will-change-transform"
              >
                <div data-hero="main-mouse" className="w-full h-full will-change-transform">
                  <div
                    data-hero="main-frame"
                    className="group relative w-full h-full rounded-tl-[175px] rounded-tr-[175px] rounded-br-[32px] rounded-bl-[88px] sm:rounded-tl-[210px] sm:rounded-tr-[210px] sm:rounded-br-[36px] sm:rounded-bl-[110px] overflow-hidden border-[2px] border-white/95 bg-[#EAE4DA] shadow-[0_32px_84px_rgba(17,17,17,0.13)]"
                  >
                    <div
                      data-hero="main-img"
                      className="w-full h-full will-change-transform"
                    >
                      <ImageWithFallback
                        eager
                        src={IMAGES.heroWoman}
                        alt="Naturally smiling Indian woman showing healthy teeth at Ritam Dental"
                        className="w-full h-full object-cover object-[52%_18%] scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/22 to-transparent" />
                  </div>
                </div>
              </div>

              {/* THIRD IMAGE: Offset Minimal Dental Suite Element (Top-Right Layer) */}
              <div
                data-hero="third-parallax"
                className="absolute top-6 sm:top-12 right-0 lg:-right-2 xl:-right-4 w-[31%] sm:w-[28%] lg:w-[34%] aspect-[4/5] z-20 will-change-transform"
              >
                <div data-hero="third-mouse" className="w-full h-full will-change-transform">
                  <button
                    type="button"
                    data-hero="third-frame"
                    data-cursor="Suites"
                    onClick={() => onNavigate('gallery')}
                    aria-label="View modern dental treatment suites"
                    className="group relative block w-full h-full rounded-[18px] rounded-bl-[42px] overflow-hidden border-[4px] border-[#FAF8F4] bg-[#E8E2D8] shadow-[0_20px_50px_rgba(17,17,17,0.12)] cursor-pointer text-left"
                  >
                    <div
                      data-hero="third-img"
                      className="w-full h-full will-change-transform"
                    >
                      <ImageWithFallback
                        eager
                        src={IMAGES.treatmentSuite}
                        alt="Modern bright dental treatment room at Ritam Dental"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/52 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 font-label text-[9px] font-semibold tracking-[0.14em] uppercase text-white/95">
                      Suite 01
                    </span>
                  </button>
                </div>
              </div>

              {/* SECONDARY IMAGE: Overlapping Dentist Examination Card (Lower-Left Layer) */}
              <div
                data-hero="secondary-parallax"
                className="absolute bottom-14 sm:bottom-9 left-0 sm:left-2 lg:-left-16 xl:-left-20 w-[47%] sm:w-[42%] lg:w-[53%] aspect-[4/3] z-20 will-change-transform"
              >
                <div
                  data-hero="secondary-mouse"
                  className="w-full h-full will-change-transform"
                >
                  <button
                    type="button"
                    data-hero="secondary-frame"
                    data-cursor="Care"
                    onClick={() => onNavigate('treatments', 'general-dentistry')}
                    aria-label="Explore digital dental examination care"
                    className="group relative block w-full h-full rounded-[22px] rounded-tr-[52px] overflow-hidden border-[5px] border-[#FAF8F4] bg-[#E8E2D8] shadow-[0_24px_60px_rgba(17,17,17,0.14)] cursor-pointer text-left"
                  >
                    <div
                      data-hero="secondary-img"
                      className="w-full h-full will-change-transform"
                    >
                      <ImageWithFallback
                        eager
                        src={IMAGES.heroDentistExam}
                        alt="Indian dentist performing a digital dental examination"
                        className="w-full h-full object-cover object-[50%_20%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/10 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="font-label text-[10px] font-semibold tracking-[0.1em] uppercase text-white">
                        Digital Exam
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-white shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              </div>

              {/* ELEMENT 3: Floating Glass Phone Contact Card */}
              <div
                data-hero="contact-card-float"
                className="absolute bottom-0 right-1 sm:right-4 lg:right-2 xl:right-0 z-30 will-change-transform"
              >
                <a
                  data-hero="contact-card"
                  data-cursor="Call"
                  href={CLINIC.phoneHref}
                  className="group flex items-center gap-4 rounded-2xl bg-white/88 backdrop-blur-xl border border-white/95 shadow-[0_20px_54px_rgba(17,17,17,0.13)] px-4 py-3 sm:px-5 sm:py-4 transition-all duration-300 hover:bg-white hover:shadow-[0_24px_62px_rgba(17,17,17,0.18)] hover:-translate-y-0.5"
                >
                  <div className="flex flex-col">
                    <span className="font-label text-[9.5px] font-semibold tracking-[0.16em] uppercase text-muted">
                      NEED AN APPOINTMENT?
                    </span>
                    <span className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#111111] tabular-nums mt-0.5">
                      {CLINIC.phone}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
