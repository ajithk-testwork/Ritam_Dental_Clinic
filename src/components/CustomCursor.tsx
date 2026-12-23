import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/gsapMotion';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const el = cursorRef.current;
    const labelEl = labelRef.current;
    if (!el || !labelEl) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.25, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.25, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      const target = e.target as HTMLElement | null;
      const hit = target?.closest<HTMLElement>('[data-cursor]');
      if (hit) {
        const text = hit.dataset.cursor || '';
        labelEl.textContent = text;
        gsap.to(el, {
          scale: text ? 1 : 0.65,
          opacity: text ? 0.96 : 0.45,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      } else {
        labelEl.textContent = '';
        gsap.to(el, {
          scale: 0.24,
          opacity: 0.35,
          duration: 0.22,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    };

    const onLeave = () => {
      gsap.to(el, { opacity: 0, duration: 0.2, overwrite: 'auto' });
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 opacity-0 hidden lg:flex items-center justify-center rounded-full bg-primary text-on-primary shadow-md will-change-transform"
      style={{ width: 72, height: 72 }}
    >
      <span
        ref={labelRef}
        className="font-label text-[10px] font-semibold tracking-[0.12em] uppercase"
      />
    </div>
  );
};
