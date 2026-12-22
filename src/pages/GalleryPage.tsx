import React, { useState } from 'react';
import { GALLERY_ITEMS, GalleryItem } from '../data/clinic';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MaskedLine, ScrollReveal } from '../components/MotionPrimitives';

type GalleryFilter = 'all' | GalleryItem['category'];

const FILTER_OPTIONS: { value: GalleryFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'spaces', label: 'Spaces' },
  { value: 'team', label: 'Clinical Team' },
  { value: 'patients', label: 'Patient Moments' },
];

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <>
      <section className="bg-surface pt-14 pb-14 border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl flex flex-col gap-4">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                GALLERY
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.04] font-semibold tracking-[-0.03em] text-on-surface">
                <MaskedLine immediate>Inside Our T. Nagar</MaskedLine>
                <MaskedLine immediate delay={0.1}>Sanctuary</MaskedLine>
              </h1>
              <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted">
                Explore our sunlit reception lounge, ergonomic treatment suites, and
                modern digital dental environment.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter gallery images"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      setFilter(option.value);
                      setLightboxIndex(null);
                    }}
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
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 3) * 0.06} className="break-inside-avoid">
                <figure
                  onClick={() => setLightboxIndex(idx)}
                  className="group rounded-[24px] overflow-hidden bg-surface border border-outline cursor-pointer"
                >
                  <div className={`${item.aspect} w-full overflow-hidden bg-surface-warm`}>
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    />
                  </div>
                  <figcaption className="p-5 flex flex-col gap-0.5">
                    <span className="font-display text-sm font-semibold text-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-xs text-muted">{item.subtitle}</span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
};
