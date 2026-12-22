import React from 'react';
import { ArrowRight, Box, MessageSquare, ShieldCheck } from 'lucide-react';
import { IMAGES, PageRoute } from '../data/clinic';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  MaskedLine,
  ParallaxFrame,
  RevealMask,
  ScrollReveal,
} from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

const STANDARDS = [
  {
    index: '01',
    icon: ShieldCheck,
    title: 'Hospital-Grade Sterilisation',
    desc: 'Every instrument undergoes multi-stage Class-B autoclave sterilisation and sealed pouch tracking.',
  },
  {
    index: '02',
    icon: Box,
    title: 'Digital Diagnostics',
    desc: '3D intraoral scanning and low-dose digital radiography ensure accurate, comfortable treatment planning.',
  },
  {
    index: '03',
    icon: MessageSquare,
    title: 'Transparent Guidance',
    desc: 'You receive clear visual explanations, conservative options, and upfront cost clarity before any procedure.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="bg-surface pt-14 pb-14 border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl flex flex-col gap-4">
            <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
              ABOUT US
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.04] font-semibold tracking-[-0.03em] text-on-surface">
              <MaskedLine immediate>Thoughtful Care.</MaskedLine>
              <MaskedLine immediate delay={0.1}>Beautiful Smiles.</MaskedLine>
            </h1>
            <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted max-w-prose">
              Ritam Dental is a modern dental sanctuary in T. Nagar, Chennai—built on the
              belief that clinical excellence and gentle hospitality belong together.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-warm py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 relative">
              <RevealMask className="rounded-[28px] bg-surface aspect-[4/3]">
                <ParallaxFrame offset={20} className="w-full h-full">
                  <ImageWithFallback
                    src={IMAGES.clinicInterior}
                    alt="Ritam Dental serene clinic reception in T. Nagar"
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </RevealMask>

              <ScrollReveal
                delay={0.2}
                className="hidden sm:block absolute -bottom-8 right-6 w-56 rounded-2xl overflow-hidden border border-white/80 bg-surface shadow-md"
              >
                <div className="aspect-[4/3]">
                  <ImageWithFallback
                    src={IMAGES.sterileCraft}
                    alt="Curated precision dental instruments"
                    className="w-full h-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                OUR PHILOSOPHY
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-on-surface-warm">
                Unhurried Dentistry in the Heart of Chennai
              </h2>
              <p className="font-body text-[15px] leading-[1.7] text-on-surface-warm/90 max-w-prose">
                We designed Ritam Dental to feel calm from the moment you step inside. Soft
                natural light, quiet treatment suites, and clear, jargon-free conversations
                replace the rush of conventional clinics.
              </p>
              <p className="font-body text-[15px] leading-[1.7] text-muted max-w-prose">
                Whether you visit us for a routine checkup, clear aligners, or a full smile
                rehabilitation, our specialists take time to understand your comfort and
                long-term goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl flex flex-col gap-3 mb-14">
            <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
              CLINICAL STANDARDS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-on-surface">
              How We Care for Every Patient
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-outline divide-y md:divide-y-0 md:divide-x divide-outline">
            {STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.title}
                  delay={idx * 0.08}
                  className="py-10 md:px-8 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-10"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl font-light text-on-surface/20 tabular-nums">
                      {item.index}
                    </span>
                    <Icon
                      className="w-5 h-5 text-on-surface mt-2"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-[15px] leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-surface-warm py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-on-surface-warm">
            Experience Thoughtful Dental Care
          </h2>
          <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted max-w-xl">
            Visit Ritam Dental in T. Nagar, Chennai or schedule a consultation with our
            specialists.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('contact', 'appointment')}
            className="group inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span>Book Your Appointment</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </section>
    </>
  );
};
