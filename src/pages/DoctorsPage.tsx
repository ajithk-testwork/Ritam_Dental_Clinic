import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DOCTORS } from '../data/clinic';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  MaskedLine,
  RevealMask,
  ScrollReveal,
} from '../components/MotionPrimitives';

interface DoctorsPageProps {
  focusDoctorId?: string | null;
  onConsultDoctor: (doctorName: string, recommendedTreatment: string) => void;
}

export const DoctorsPage: React.FC<DoctorsPageProps> = ({
  focusDoctorId,
  onConsultDoctor,
}) => {
  useEffect(() => {
    if (!focusDoctorId) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(focusDoctorId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 320);
    return () => window.clearTimeout(timer);
  }, [focusDoctorId]);

  return (
    <>
      <section className="bg-surface pt-14 pb-14 border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
              OUR DOCTORS
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.04] font-semibold tracking-[-0.03em] text-on-surface">
              <MaskedLine immediate>Specialists in Gentle,</MaskedLine>
              <MaskedLine immediate delay={0.1}>Precision Care</MaskedLine>
            </h1>
            <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted">
              Our clinical team in T. Nagar brings together specialists dedicated
              to conservative, comfortable, and natural-looking dentistry.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-warm py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-9 items-start">
            {DOCTORS.map((doc, idx) => {
              const isFocused = focusDoctorId === doc.id;
              return (
                <ScrollReveal
                  key={doc.id}
                  delay={idx * 0.08}
                  className={idx % 2 === 1 ? 'lg:mt-10' : ''}
                >
                  <article
                    id={doc.id}
                    className={`group flex flex-col gap-6 rounded-[28px] transition-all duration-300 ${
                      isFocused ? 'ring-2 ring-[#6B1D2B] ring-offset-4 ring-offset-surface-warm p-1' : ''
                    }`}
                  >
                    <RevealMask
                      delay={idx * 0.06}
                      className="aspect-[3/4] w-full rounded-[24px] bg-surface"
                    >
                      <ImageWithFallback
                        src={doc.image}
                        alt={doc.name}
                        className={`w-full h-full object-cover ${doc.imagePosition || 'object-top'} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                      />
                    </RevealMask>

                    <div className="flex flex-col gap-2 pt-3 border-t border-outline-warm">
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-on-surface">
                        {doc.name}
                      </h2>
                      <p className="font-body text-sm text-muted">{doc.credentials}</p>
                      <p className="font-body text-[14.5px] leading-relaxed text-on-surface/85 pt-1.5">
                        {doc.bio}
                      </p>

                      <button
                        type="button"
                        onClick={() => onConsultDoctor(doc.name, doc.recommendedTreatment)}
                        className="mt-3 inline-flex items-center justify-between gap-2 font-label text-sm font-semibold text-on-surface py-3 border-t border-outline-warm cursor-pointer hover:opacity-75 transition-opacity"
                      >
                        <span>Consult with {doc.shortName}</span>
                        <ArrowUpRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
