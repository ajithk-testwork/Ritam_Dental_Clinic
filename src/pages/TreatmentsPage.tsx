import React, { useEffect, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { IMAGES, TREATMENTS, TreatmentCategory } from '../data/clinic';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MaskedLine, ScrollReveal } from '../components/MotionPrimitives';

interface TreatmentsPageProps {
  focusTreatmentId?: string | null;
  onBookTreatment: (treatmentTitle: string) => void;
}

const FILTER_OPTIONS: { value: TreatmentCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'restorative', label: 'Preventive & Restorative' },
  { value: 'orthodontics', label: 'Orthodontics' },
  { value: 'cosmetic', label: 'Cosmetic & Implants' },
];

export const TreatmentsPage: React.FC<TreatmentsPageProps> = ({
  focusTreatmentId,
  onBookTreatment,
}) => {
  const [filter, setFilter] = useState<TreatmentCategory>('all');

  useEffect(() => {
    if (!focusTreatmentId) return;
    setFilter('all');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(focusTreatmentId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [focusTreatmentId]);

  const visibleTreatments =
    filter === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === filter);

  return (
    <>
      <section className="bg-surface pt-14 pb-14 border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-4">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                TREATMENTS
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.04] font-semibold tracking-[-0.03em] text-on-surface">
                <MaskedLine immediate>Precision Dental Care</MaskedLine>
              </h1>
              <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted">
                From preventive general dentistry to bespoke smile makeovers, every
                procedure is delivered with modern technology and gentle attention.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter treatments by category"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    className={`rounded-full px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                      isActive
                        ? 'bg-primary text-on-primary border border-primary'
                        : 'bg-surface border border-outline text-on-surface hover:bg-surface-warm'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-warm py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
            {visibleTreatments.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 2) * 0.08} className="h-full">
                <article
                  id={item.id}
                  className={`group h-full bg-surface rounded-[24px] border overflow-hidden flex flex-col transition-colors duration-200 ${
                    focusTreatmentId === item.id
                      ? 'border-primary'
                      : 'border-outline hover:border-outline-warm'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-warm">
                    <ImageWithFallback
                      src={item.featuredImage || IMAGES.treatmentSuite}
                      alt={item.title}
                      className={`w-full h-full object-cover ${
                        item.id === 'teeth-whitening' ? 'object-top' : 'object-center'
                      } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    />
                    <span className="absolute top-4 left-4 font-display text-xs font-semibold text-white bg-black/55 backdrop-blur-sm px-3 py-1 rounded-full tabular-nums">
                      {item.index}
                    </span>
                  </div>

                  <div className="p-8 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted font-body">
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.duration}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-on-surface">
                        {item.title}
                      </h2>

                      <p className="font-body text-[15px] leading-relaxed text-muted">
                        {item.longDesc}
                      </p>

                      <ul className="pt-2 flex flex-col gap-1.5">
                        {item.highlights.map((h) => (
                          <li
                            key={h}
                            className="font-body text-sm text-on-surface/85 flex items-center gap-2"
                          >
                            <span
                              className="w-1 h-1 rounded-full bg-muted shrink-0"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookTreatment(item.title)}
                      className="inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface self-start pt-4 border-t border-outline w-full cursor-pointer hover:opacity-75 transition-opacity"
                    >
                      <span>Book Consultation</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
