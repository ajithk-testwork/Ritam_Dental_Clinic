import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Scan,
  Sparkles,
  Stethoscope,
  UserCheck,
} from 'lucide-react';
import {
  AppointmentRequest,
  CLINIC,
  DOCTORS,
  GALLERY_ITEMS,
  IMAGES,
  PageRoute,
  TREATMENTS,
  WHY_CHOOSE_ITEMS,
} from '../data/clinic';
import { BookingForm } from '../components/BookingForm';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  EASE_EDITORIAL,
  MagneticButton,
  MaskedLine,
  ParallaxFrame,
  RevealMask,
  ScrollReveal,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onSubmitBooking: (req: AppointmentRequest) => void;
}

const iconMap = {
  UserCheck,
  Scan,
  Sparkles,
  Stethoscope,
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSubmitBooking,
}) => {
  const reduced = useReducedMotion();
  const [activeTreatmentIdx, setActiveTreatmentIdx] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeTreatment = TREATMENTS[activeTreatmentIdx] || TREATMENTS[0];

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Curated gallery subset for asymmetric masonry showcase
  const masonryItems = GALLERY_ITEMS.slice(0, 6);

  return (
    <>
      {/* ==================================================
          1. HERO SECTION — DENTISSIMO-INSPIRED ASYMMETRIC COMPOSITION
         ================================================== */}
      <section className="bg-surface pt-5 sm:pt-7 pb-16 lg:pb-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch lg:min-h-[680px]">
            {/* LEFT COLUMN: Editorial Headline + CTAs + Two Horizontal Dental Cards */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-10 lg:gap-8 lg:pt-6">
              <div className="flex flex-col gap-6">
                <motion.p
                  initial={reduced ? undefined : { opacity: 0, y: 12 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }}
                  className="font-label text-xs font-semibold tracking-[0.14em] text-muted"
                >
                  YOUR SMILE, OUR PRIORITY.
                </motion.p>

                <h1 className="font-display text-[clamp(2.85rem,5.4vw,5.1rem)] leading-[0.98] tracking-[-0.035em] font-semibold text-on-surface">
                  <MaskedLine immediate delay={0.22}>
                    State of the Art
                  </MaskedLine>
                  <MaskedLine immediate delay={0.34}>
                    Dentistry
                  </MaskedLine>
                </h1>

                <motion.p
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.48, ease: EASE_EDITORIAL }}
                  className="font-body text-base sm:text-[17px] leading-[1.65] text-muted max-w-[52ch]"
                >
                  We are proud to serve our community with personalised dental care,
                  modern technology and a commitment to healthier, more confident smiles.
                </motion.p>

                <motion.div
                  initial={reduced ? undefined : { opacity: 0, y: 16 }}
                  animate={reduced ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.6, ease: EASE_EDITORIAL }}
                  className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-1"
                >
                  <MagneticButton
                    onClick={scrollToAppointment}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-opacity duration-200 hover:opacity-90"
                  >
                    <span>Schedule Appointment</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </MagneticButton>

                  <a
                    href={CLINIC.phoneHref}
                    className="group inline-flex items-center gap-2 font-label text-sm font-medium text-on-surface border-b border-outline hover:border-primary pb-1 transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-muted group-hover:text-on-surface transition-colors" aria-hidden="true" />
                    <span>Emergency: {CLINIC.phone}</span>
                  </a>
                </motion.div>
              </div>

              {/* TWO HORIZONTAL IMAGE CARDS SIDE BY SIDE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-2">
                <RevealMask immediate delay={0.68} className="group rounded-2xl bg-surface-warm">
                  <button
                    type="button"
                    onClick={() => onNavigate('treatments', 'general-dentistry')}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-warm">
                      <ImageWithFallback
                        src={IMAGES.heroDentistExam}
                        alt="Indian dentist performing a digital dental examination"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white">
                          Digital Examination
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </RevealMask>

                <RevealMask immediate delay={0.78} className="group rounded-2xl bg-surface-warm">
                  <button
                    type="button"
                    onClick={() => onNavigate('gallery')}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-surface-warm">
                      <ImageWithFallback
                        src={IMAGES.treatmentSuite}
                        alt="Bright premium dental treatment suite with modern equipment"
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-white">
                          Modern Suites
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </RevealMask>
              </div>
            </div>

            {/* RIGHT COLUMN: Towering Portrait Image + Floating Glass Card */}
            <div className="lg:col-span-6 relative">
              <RevealMask
                immediate
                delay={0.32}
                direction="vertical"
                className="relative h-[460px] sm:h-[580px] lg:h-full lg:min-h-[680px] w-full rounded-[28px] bg-surface-warm overflow-hidden"
              >
                <ParallaxFrame offset={24} className="w-full h-full">
                  <ImageWithFallback
                    src={IMAGES.heroWoman}
                    alt="Naturally smiling Indian woman showing healthy teeth at Ritam Dental"
                    className="w-full h-full object-cover object-top"
                  />
                </ParallaxFrame>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/25 to-transparent" />
              </RevealMask>

              {/* FLOATING TRANSLUCENT GLASS CARD (Bottom-Right Corner) */}
              <motion.a
                href={CLINIC.phoneHref}
                initial={reduced ? undefined : { opacity: 0, scale: 0.92, y: 18 }}
                animate={reduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.92, ease: EASE_EDITORIAL }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:right-6 block sm:w-[272px] rounded-2xl bg-white/75 backdrop-blur-xl border border-white/85 shadow-[0_16px_44px_rgba(17,17,17,0.12)] p-5 sm:p-6 transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(17,17,17,0.16)]"
              >
                <p className="font-label text-[10px] font-semibold tracking-[0.14em] text-on-surface/70">
                  PRIORITIZE YOUR DENTAL HEALTH
                </p>
                <div className="mt-3 pt-3 border-t border-black/10 flex items-end justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-body text-xs text-on-surface/70">
                      Call Us:
                    </span>
                    <span className="font-display text-xl font-bold tracking-tight text-on-surface tabular-nums">
                      {CLINIC.phone}
                    </span>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          2. ABOUT SECTION — ASYMMETRIC EDITORIAL SPLIT
         ================================================== */}
      <section className="bg-surface-warm py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 relative">
              <RevealMask className="rounded-[28px] aspect-[4/3] w-full bg-surface">
                <ParallaxFrame offset={22} className="w-full h-full">
                  <ImageWithFallback
                    src={IMAGES.clinicInterior}
                    alt="Ritam Dental serene reception lounge in T. Nagar, Chennai"
                    className="w-full h-full object-cover"
                  />
                </ParallaxFrame>
              </RevealMask>

              {/* Floating Editorial Detail Frame */}
              <ScrollReveal
                delay={0.2}
                y={26}
                className="hidden sm:block absolute -bottom-8 right-6 lg:-right-6 w-52 lg:w-60 rounded-2xl overflow-hidden border border-white/80 bg-surface shadow-[0_18px_40px_rgba(17,17,17,0.08)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={IMAGES.sterileCraft}
                    alt="Sterilised precision dental instruments on ceramic tray"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 bg-surface">
                  <p className="font-label text-[11px] font-semibold tracking-wide text-on-surface">
                    Class-B Sterilisation
                  </p>
                  <p className="font-body text-xs text-muted">
                    {CLINIC.area}
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-6">
              <ScrollReveal>
                <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                  ABOUT RITAM DENTAL
                </span>
              </ScrollReveal>

              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface-warm">
                <MaskedLine>Thoughtful Care.</MaskedLine>
                <MaskedLine delay={0.1}>Beautiful Smiles.</MaskedLine>
              </h2>

              <ScrollReveal delay={0.14}>
                <p className="font-body text-base sm:text-[17px] leading-[1.7] text-on-surface-warm/85 max-w-prose">
                  Located in the heart of T. Nagar, Chennai, Ritam Dental brings together
                  evidence-based dentistry, quiet architectural calm, and unhurried
                  personal attention.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="font-body text-[15px] leading-[1.7] text-muted max-w-prose">
                  Every treatment plan is tailored around your comfort, long-term oral
                  health, and natural aesthetics—delivered by MDS specialists who listen
                  first.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.26} className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface-warm border-b border-primary pb-1 cursor-pointer hover:opacity-75 transition-opacity"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          3. TREATMENTS — UNCONVENTIONAL ASYMMETRIC SHOWCASE
         ================================================== */}
      <section id="treatments" className="bg-surface py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                OUR TREATMENTS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface">
                <MaskedLine>Comprehensive Care,</MaskedLine>
                <MaskedLine delay={0.1}>Tailored to You</MaskedLine>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('treatments')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface border-b border-primary pb-1 self-start md:self-auto cursor-pointer hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>View All Treatments</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Large Interactive Featured Treatment Image */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden bg-surface-warm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTreatment.id}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={activeTreatment.featuredImage || IMAGES.treatmentSuite}
                      alt={activeTreatment.title}
                      className={`w-full h-full object-cover ${
                        activeTreatment.id === 'teeth-whitening'
                          ? 'object-top'
                          : 'object-center'
                      }`}
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5 max-w-md">
                    <span className="font-label text-xs font-medium text-white/80 tabular-nums">
                      {activeTreatment.index} · {activeTreatment.categoryLabel}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                      {activeTreatment.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-white/85">
                      {activeTreatment.shortDesc}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('treatments', activeTreatment.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-on-surface px-5 py-2.5 font-label text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer hover:bg-surface-warm transition-colors self-start sm:self-auto"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Asymmetric Numbered Editorial Treatment Index */}
            <div className="lg:col-span-5 divide-y divide-outline border-t border-b border-outline">
              {TREATMENTS.map((item, idx) => {
                const isActive = idx === activeTreatmentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveTreatmentIdx(idx)}
                    onFocus={() => setActiveTreatmentIdx(idx)}
                    onClick={() => onNavigate('treatments', item.id)}
                    className={`group w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors duration-200 ${
                      isActive ? 'text-on-surface' : 'text-muted hover:text-on-surface'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span className="font-display text-xs font-semibold tabular-nums text-muted shrink-0">
                        {item.index}
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span
                          className={`font-display text-xl sm:text-2xl tracking-[-0.02em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isActive
                              ? 'font-semibold text-on-surface translate-x-1'
                              : 'font-medium group-hover:translate-x-1'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="font-body text-xs text-muted truncate">
                          {item.categoryLabel} · {item.duration}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-on-surface translate-x-0 opacity-100'
                          : 'text-muted -translate-x-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          4. WHY CHOOSE US — HORIZONTAL EDITORIAL STRIP
         ================================================== */}
      <section className="bg-surface-warm py-24 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                WHY CHOOSE US
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface-warm">
                <MaskedLine>Dentistry Built Around</MaskedLine>
                <MaskedLine delay={0.1}>Trust &amp; Calm</MaskedLine>
              </h2>
            </div>

            <p className="font-body text-[15px] leading-relaxed text-muted max-w-sm">
              Every detail at Ritam Dental is shaped to make visits reassuring,
              transparent, and genuinely comfortable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-outline-warm divide-y sm:divide-y-0 lg:divide-x divide-outline-warm">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.icon];
              return (
                <ScrollReveal
                  key={item.title}
                  delay={idx * 0.08}
                  className="group py-8 sm:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between gap-10 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl sm:text-6xl font-light tracking-tighter text-on-surface-warm/25 tabular-nums transition-colors duration-300 group-hover:text-on-surface-warm">
                      {item.index}
                    </span>
                    <Icon
                      className="w-5 h-5 text-on-surface-warm/70 mt-2 transition-transform duration-300 group-hover:-translate-y-0.5"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-on-surface-warm">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-muted">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          5. OUR DOCTORS — STAGGERED EDITORIAL PORTRAITS
         ================================================== */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 lg:mb-16">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                OUR DOCTORS
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface">
                <MaskedLine>Experienced Hands.</MaskedLine>
                <MaskedLine delay={0.1}>Attentive Care.</MaskedLine>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('doctors')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface border-b border-primary pb-1 self-start md:self-auto cursor-pointer hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Meet the Team</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
            {DOCTORS.map((doc, idx) => (
              <ScrollReveal
                key={doc.id}
                delay={idx * 0.1}
                className={idx === 1 ? 'md:mt-12' : ''}
              >
                <article
                  onClick={() => onNavigate('doctors')}
                  className="group cursor-pointer flex flex-col gap-5"
                >
                  <RevealMask
                    delay={idx * 0.08}
                    className="aspect-[3/4] w-full rounded-[24px] bg-surface-warm"
                  >
                    <ImageWithFallback
                      src={doc.image}
                      alt={doc.name}
                      className={`w-full h-full object-cover ${doc.imagePosition || 'object-top'} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                    />
                  </RevealMask>
                  <div className="flex items-start justify-between gap-4 pt-3 border-t border-outline">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-on-surface">
                        {doc.name}
                      </h3>
                      <p className="font-body text-sm text-muted">{doc.specialty}</p>
                      <p className="font-body text-sm text-on-surface/80 pt-1">
                        {doc.focusShort}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-muted shrink-0 mt-1 transition-all duration-200 group-hover:text-on-surface group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================
          6. GALLERY — ASYMMETRIC EDITORIAL MASONRY
         ================================================== */}
      <section className="bg-surface-warm py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                CLINIC GALLERY
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface-warm">
                Inside Ritam Dental
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface-warm border-b border-primary pb-1 self-start md:self-auto cursor-pointer hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {masonryItems.map((item, idx) => {
              const spanClasses = [
                'md:col-span-7 aspect-[16/10]',
                'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-12 aspect-[16/9] md:aspect-[21/9]',
              ];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className={`group relative rounded-[24px] overflow-hidden bg-surface cursor-pointer text-left ${spanClasses[idx] || 'md:col-span-6 aspect-[4/3]'}`}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${
                      idx === 5 ? 'object-[50%_22%]' : item.objectPosition || 'object-center'
                    } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="font-display text-sm font-semibold text-white">
                      {item.title}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white shrink-0" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          7. APPOINTMENT — EDITORIAL SPLIT COMPOSITION
         ================================================== */}
      <section id="appointment" className="bg-surface py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
              <ScrollReveal>
                <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                  BOOK A VISIT
                </span>
              </ScrollReveal>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.03] text-on-surface">
                <MaskedLine>Schedule Your</MaskedLine>
                <MaskedLine delay={0.1}>Appointment</MaskedLine>
              </h2>

              <ScrollReveal delay={0.15}>
                <p className="font-body text-base leading-[1.7] text-muted max-w-md">
                  Share your preferred date and treatment interest. Our T. Nagar front
                  desk will reach out promptly to confirm your consultation.
                </p>
              </ScrollReveal>

              <div className="pt-4 border-t border-outline flex flex-col gap-4 max-w-sm">
                <a
                  href={CLINIC.phoneHref}
                  className="flex items-center gap-3 font-body text-sm font-medium text-on-surface hover:opacity-75 transition-opacity tabular-nums"
                >
                  <Phone className="w-4 h-4 text-muted shrink-0" aria-hidden="true" />
                  <span>{CLINIC.phone}</span>
                </a>
                <div className="flex items-center gap-3 font-body text-sm text-muted">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CLINIC.hoursLong}</span>
                </div>
                <div className="flex items-center gap-3 font-body text-sm text-muted">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{CLINIC.fullLocation}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ScrollReveal delay={0.12}>
                <BookingForm onSubmitted={onSubmitBooking} />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          8. CONTACT & ARCHITECTURAL MAP
         ================================================== */}
      <section className="bg-surface-warm py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
                  VISIT US
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-on-surface-warm">
                  {CLINIC.upperName}
                </h2>
                <p className="font-body text-base text-muted leading-relaxed">
                  {CLINIC.area}, {CLINIC.region}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-4 border-t border-outline-warm">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span>Directions &amp; Hours</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={CLINIC.phoneHref}
                  className="font-display text-base font-semibold text-on-surface-warm hover:opacity-75 transition-opacity tabular-nums"
                >
                  {CLINIC.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative rounded-[28px] border border-outline-warm bg-surface overflow-hidden min-h-[300px] h-full flex items-center justify-center p-8 sm:p-12">
                {/* Architectural Minimal Street Grid Motif */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
                  viewBox="0 0 800 360"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path d="M0 90H800M0 180H800M0 270H800" stroke="#D8CFC2" strokeWidth="1" />
                  <path d="M160 0V360M320 0V360M480 0V360M640 0V360" stroke="#D8CFC2" strokeWidth="1" />
                  <path d="M-20 300C180 240 280 120 420 180C560 240 660 80 820 110" stroke="#B9AE9E" strokeWidth="2.5" />
                  <path d="M240 -20L420 180L560 380" stroke="#C8BCAE" strokeWidth="1.5" strokeDasharray="6 6" />
                </svg>

                <div className="relative z-10 bg-white/88 backdrop-blur-md border border-outline rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-3 max-w-sm shadow-sm">
                  <div className="w-11 h-11 rounded-full bg-surface-warm flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-on-surface" aria-hidden="true" />
                  </div>
                  <p className="font-display text-xl font-semibold tracking-tight text-on-surface">
                    {CLINIC.area}
                  </p>
                  <p className="font-body text-sm text-muted">
                    {CLINIC.upperName} · {CLINIC.fullLocation}
                  </p>
                  <a
                    href={CLINIC.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 font-label text-xs font-semibold text-on-surface hover:bg-surface-warm transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
};
