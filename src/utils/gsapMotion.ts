import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const EASE_CINEMATIC = 'power4.out';
export const EASE_EDITORIAL = 'expo.out';
export const EASE_SMOOTH = 'power3.out';
export const EASE_LUXURY = 'sine.inOut';

export type RevealDirection =
  | 'left'
  | 'right'
  | 'top'
  | 'bottom'
  | 'diag-tl'
  | 'diag-tr'
  | 'diag-bl'
  | 'diag-br'
  | 'rotate-in'
  | 'scale-in';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getClipForDirection(dir: string | undefined): string | null {
  switch (dir) {
    case 'right':
      return 'inset(0% 0% 0% 100%)';
    case 'left':
      return 'inset(0% 100% 0% 0%)';
    case 'top':
      return 'inset(0% 0% 100% 0%)';
    case 'bottom':
      return 'inset(100% 0% 0% 0%)';
    case 'diag-tr':
      return 'inset(0% 0% 18% 18%)';
    case 'diag-tl':
      return 'inset(0% 18% 18% 0%)';
    case 'diag-br':
      return 'inset(18% 0% 0% 18%)';
    case 'diag-bl':
      return 'inset(18% 18% 0% 0%)';
    default:
      return null;
  }
}

/**
 * Reveal animated horizontal hairline dividers tagged with `[data-gsap="divider"]`.
 */
export function setupDividerReveals(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const dividers = scope.querySelectorAll<HTMLElement>('[data-gsap="divider"]');
  dividers.forEach((el) => {
    const origin = el.dataset.origin || 'left center';
    gsap.fromTo(
      el,
      { scaleX: 0, transformOrigin: origin },
      {
        scaleX: 1,
        duration: 1.45,
        ease: EASE_EDITORIAL,
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      }
    );
  });
}

/**
 * Reveal clipped image frames tagged with `[data-gsap="clip"]`.
 * Supports directional clip & slide via `data-dir="left|right|top|bottom|diag-tl|diag-tr|diag-bl|diag-br"`.
 */
export function setupClipReveals(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const isCompact =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  const slide = isCompact ? 18 : 34;

  const frames = scope.querySelectorAll<HTMLElement>('[data-gsap="clip"]');
  frames.forEach((frame) => {
    const innerImg = frame.querySelector<HTMLElement>('img');
    const delay = Number(frame.dataset.delay || '0');
    const dir = frame.dataset.dir || 'bottom';

    const fromVars: gsap.TweenVars = {
      clipPath: getClipForDirection(dir) || 'inset(14% 0% 0% 0%)',
      opacity: 0.01,
    };

    if (dir === 'left') fromVars.x = -slide;
    else if (dir === 'right') fromVars.x = slide;
    else if (dir === 'top') fromVars.y = -slide;
    else if (dir === 'bottom') fromVars.y = Math.round(slide * 0.7);
    else if (dir === 'diag-tl') {
      fromVars.x = -slide;
      fromVars.y = -Math.round(slide * 0.7);
    } else if (dir === 'diag-tr') {
      fromVars.x = slide;
      fromVars.y = -Math.round(slide * 0.7);
    } else if (dir === 'diag-bl') {
      fromVars.x = -slide;
      fromVars.y = Math.round(slide * 0.7);
    } else if (dir === 'diag-br') {
      fromVars.x = slide;
      fromVars.y = Math.round(slide * 0.7);
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: frame,
        start: 'top 84%',
        once: true,
      },
    });

    tl.fromTo(frame, fromVars, {
      clipPath: 'inset(0% 0% 0% 0%)',
      x: 0,
      y: 0,
      opacity: 1,
      duration: isCompact ? 1.1 : 1.55,
      delay,
      ease: EASE_EDITORIAL,
      clearProps: 'clipPath,transform',
    });

    if (innerImg) {
      tl.fromTo(
        innerImg,
        { scale: isCompact ? 1.05 : 1.08 },
        {
          scale: 1,
          duration: isCompact ? 1.25 : 1.75,
          ease: EASE_SMOOTH,
          clearProps: 'transform',
        },
        '<'
      );
    }
  });
}

/**
 * Mixed-direction ScrollTrigger reveals for `[data-gsap="dir"]`.
 * Responsive distances keep mobile light and free of horizontal overflow.
 */
export function setupDirectionalReveals(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const isCompact =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  const dist = isCompact ? 20 : 40;

  const items = scope.querySelectorAll<HTMLElement>('[data-gsap="dir"]');
  items.forEach((el) => {
    const dir = (el.dataset.dir || 'bottom') as RevealDirection;
    const delay = Number(el.dataset.delay || '0');
    const clip = el.dataset.clip === 'true';

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: isCompact ? 0.98 : 1.35,
      delay,
      ease: EASE_SMOOTH,
      clearProps: clip ? 'clipPath,transform' : 'transform',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true,
      },
    };

    switch (dir) {
      case 'left':
        fromVars.x = -dist;
        break;
      case 'right':
        fromVars.x = dist;
        break;
      case 'top':
        fromVars.y = -dist;
        break;
      case 'bottom':
        fromVars.y = dist;
        break;
      case 'diag-tl':
        fromVars.x = -dist;
        fromVars.y = -Math.round(dist * 0.72);
        break;
      case 'diag-tr':
        fromVars.x = dist;
        fromVars.y = -Math.round(dist * 0.72);
        break;
      case 'diag-bl':
        fromVars.x = -dist;
        fromVars.y = Math.round(dist * 0.72);
        break;
      case 'diag-br':
        fromVars.x = dist;
        fromVars.y = Math.round(dist * 0.72);
        break;
      case 'rotate-in':
        fromVars.rotation = isCompact ? -8 : -14;
        fromVars.scale = 0.9;
        fromVars.y = Math.round(dist * 0.5);
        break;
      case 'scale-in':
        fromVars.scale = isCompact ? 0.95 : 0.9;
        fromVars.y = Math.round(dist * 0.5);
        break;
    }

    if (clip) {
      const clipFrom = getClipForDirection(dir);
      if (clipFrom) {
        fromVars.clipPath = clipFrom;
        toVars.clipPath = 'inset(0% 0% 0% 0%)';
      }
    }

    gsap.fromTo(el, fromVars, toVars);
  });
}

/**
 * Subtle scroll-driven vertical parallax for `[data-gsap="parallax"]`.
 */
export function setupParallaxElements(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const isCompact =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  if (isCompact) return;

  const items = scope.querySelectorAll<HTMLElement>('[data-gsap="parallax"]');
  items.forEach((el) => {
    const strength = Number(el.dataset.parallax || '32');
    gsap.fromTo(
      el,
      { y: -strength },
      {
        y: strength,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.1,
        },
      }
    );
  });
}

/**
 * Reveal masked lines/words inside `[data-gsap="text-reveal"]`.
 * Supports `data-dir="top|bottom|left|right"` (defaults to `top` for headings).
 */
export function setupTextReveals(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const groups = scope.querySelectorAll<HTMLElement>('[data-gsap="text-reveal"]');
  groups.forEach((group) => {
    const targets = group.querySelectorAll<HTMLElement>('[data-word]');
    if (!targets.length) return;
    const dir = group.dataset.dir || 'top';

    const fromVars: gsap.TweenVars = { opacity: 0 };
    if (dir === 'top') fromVars.yPercent = -108;
    else if (dir === 'left') fromVars.xPercent = -45;
    else if (dir === 'right') fromVars.xPercent = 45;
    else fromVars.yPercent = 108;

    gsap.fromTo(targets, fromVars, {
      xPercent: 0,
      yPercent: 0,
      opacity: 1,
      duration: 1.45,
      stagger: 0.08,
      ease: EASE_CINEMATIC,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: group,
        start: 'top 84%',
        once: true,
      },
    });
  });
}

/**
 * Staggered fade-up reveals for `[data-gsap="fade-up"]`.
 */
export function setupFadeUps(scope: HTMLElement | null) {
  if (!scope || prefersReducedMotion()) return;
  const els = scope.querySelectorAll<HTMLElement>('[data-gsap="fade-up"]');
  els.forEach((el) => {
    const delay = Number(el.dataset.delay || '0');
    const y = Number(el.dataset.y || '26');
    gsap.fromTo(
      el,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.25,
        delay,
        ease: EASE_SMOOTH,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });
}

/**
 * Bind smooth magnetic cursor pull to an element.
 */
export function attachMagnetic(el: HTMLElement, strength = 0.25): () => void {
  if (prefersReducedMotion()) return () => {};
  const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

  const onMove = (e: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    xTo(dx * strength);
    yTo(dy * strength);
  };

  const onLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener('mousemove', onMove);
  el.addEventListener('mouseleave', onLeave);

  return () => {
    el.removeEventListener('mousemove', onMove);
    el.removeEventListener('mouseleave', onLeave);
  };
}

export { gsap, ScrollTrigger, useGSAP };
