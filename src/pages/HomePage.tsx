import React, { useRef, useState } from 'react';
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
  WHY_CHOOSE_ITEMS,
} from '../data/clinic';
import {
  EASE_EDITORIAL,
  gsap,
  prefersReducedMotion,
  setupClipReveals,
  setupDirectionalReveals,
  setupDividerReveals,
  setupFadeUps,
  setupParallaxElements,
  setupTextReveals,
  useGSAP,
} from '../utils/gsapMotion';
import { BookingForm } from '../components/BookingForm';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { HeroSection } from '../components/HeroSection';
import { HorizontalTreatments } from '../components/HorizontalTreatments';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { MagneticCta } from '../components/MagneticCta';
import { OrthodonticKnowledge } from '../components/OrthodonticKnowledge';
import { SplitHeading } from '../components/SplitHeading';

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
  const pageRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useGSAP(
    () => {
      const scope = pageRef.current;
      if (!scope || prefersReducedMotion()) return;

      // 1. Map SVG route line draw animation
      const mapPath = scope.querySelector<SVGPathElement>('[data-map-route]');
      if (mapPath) {
        const length = mapPath.getTotalLength();
        gsap.fromTo(
          mapPath,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mapPath,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      // 3. Global scroll utilities scoped to HomePage
      setupDividerReveals(scope);
      setupClipReveals(scope);
      setupDirectionalReveals(scope);
      setupParallaxElements(scope);
      setupTextReveals(scope);
      setupFadeUps(scope);
    },
    { scope: pageRef }
  );

  const scrollToAppointment = () => {
    const el = document.getElementById('appointment');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={pageRef}>
      {/* ==================================================
          1. HERO SECTION — BESPOKE EDITORIAL COMPOSITION
         ================================================== */}
      <HeroSection onNavigate={onNavigate} onBookClick={scrollToAppointment} />

      {/* ==================================================
          2. ABOUT SECTION — ASYMMETRIC EDITORIAL SPREAD
         ================================================== */}
      <section className="bg-surface-warm py-24 lg:py-32 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <span
              data-gsap="dir"
              data-dir="left"
              className="font-label text-xs font-semibold tracking-[0.16em] text-muted"
            >
              ABOUT RITAM DENTAL
            </span>
            <p
              data-gsap="dir"
              data-dir="right"
              data-delay="0.08"
              className="font-body text-sm text-muted"
            >
              {CLINIC.area} · {CLINIC.hours}
            </p>
          </div>
          <div
            data-gsap="divider"
            className="h-[1px] w-full bg-outline-warm mb-14 lg:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 relative">
              <div
                data-gsap="clip"
                data-dir="right"
                className="rounded-[28px] overflow-hidden bg-surface aspect-[4/3] w-full"
              >
                <div
                  data-gsap="parallax"
                  data-parallax="26"
                  className="w-full h-full will-change-transform"
                >
                  <ImageWithFallback
                    src={IMAGES.clinicInterior}
                    alt="Ritam Dental calm travertine reception lounge in T. Nagar, Chennai"
                    className="w-full h-full object-cover scale-[1.08]"
                  />
                </div>
              </div>

              {/* Floating Experience Element */}
              <div
                data-gsap="dir"
                data-dir="diag-br"
                data-delay="0.18"
                className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-6 lg:-right-8 bg-surface border border-outline rounded-2xl p-5 shadow-[0_18px_40px_rgba(17,17,17,0.07)] max-w-[260px]"
              >
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-warm mb-3">
                  <ImageWithFallback
                    src={IMAGES.sterileCraft}
                    alt="Class-B sterilised dental preparation instruments"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-display text-sm font-semibold text-on-surface">
                  Hospital-Grade Calm
                </p>
                <p className="font-body text-xs text-muted mt-0.5">
                  Class-B sterilisation &amp; 3D digital diagnostics.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-8 flex flex-col gap-6">
              <SplitHeading
                lines={['Thoughtful Care.', 'Beautiful Smiles.']}
                className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-on-surface-warm"
              />

              <p
                data-gsap="dir"
                data-dir="left"
                data-delay="0.08"
                className="font-body text-base sm:text-[17px] leading-[1.7] text-on-surface-warm/85 max-w-prose"
              >
                Located in the heart of T. Nagar, Chennai, Ritam Dental brings together
                evidence-based dentistry, quiet architectural calm, and unhurried
                personal attention.
              </p>

              <p
                data-gsap="dir"
                data-dir="left"
                data-delay="0.16"
                className="font-body text-[15px] leading-[1.7] text-muted max-w-prose"
              >
                Every treatment plan is shaped around long-term oral health, natural
                aesthetics, and your comfort—delivered by MDS specialists who listen
                first.
              </p>

              <div data-gsap="dir" data-dir="left" data-delay="0.22" className="pt-2">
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          3. TREATMENTS — PINNED HORIZONTAL SCROLL SHOWCASE
         ================================================== */}
      <HorizontalTreatments onNavigate={onNavigate} />

      {/* ==================================================
          4. WHY CHOOSE US — OVERSIZED TYPOGRAPHY INDEX
         ================================================== */}
      <section className="bg-surface py-24 lg:py-32 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span
                data-gsap="dir"
                data-dir="left"
                className="font-label text-xs font-semibold tracking-[0.16em] text-muted"
              >
                WHY CHOOSE US
              </span>
              <SplitHeading
                lines={['Dentistry Built Around', 'Trust & Calm']}
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.035em] leading-[1.02] text-on-surface"
              />
            </div>
            <p
              data-gsap="dir"
              data-dir="right"
              data-delay="0.1"
              className="lg:col-span-5 font-body text-[15px] leading-relaxed text-muted max-w-md lg:justify-self-end"
            >
              Every touchpoint at Ritam Dental replaces clinical rush with clarity,
              gentle precision, and quiet comfort.
            </p>
          </div>

          <div className="border-t border-outline">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = iconMap[item.icon];
              const rowDir = idx % 2 === 0 ? 'left' : 'right';
              return (
                <div key={item.title} className="group">
                  <div
                    data-gsap="dir"
                    data-dir={rowDir}
                    data-delay={String(idx * 0.05)}
                    className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center transition-colors duration-300 group-hover:bg-surface-warm/50 md:px-4 -mx-0 md:-mx-4"
                  >
                    <div className="md:col-span-2 flex items-center justify-between md:block">
                      <span className="font-display text-5xl sm:text-6xl lg:text-7xl font-light tracking-[-0.04em] text-on-surface/20 group-hover:text-on-surface transition-colors duration-300 tabular-nums">
                        {item.index}
                      </span>
                      <Icon
                        className="w-5 h-5 text-on-surface/65 md:hidden"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="md:col-span-5 font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-[-0.025em] text-on-surface transition-transform duration-300 group-hover:translate-x-1.5">
                      {item.title}
                    </h3>

                    <p className="md:col-span-4 font-body text-[15px] leading-relaxed text-muted">
                      {item.desc}
                    </p>

                    <div className="hidden md:flex md:col-span-1 justify-end">
                      <Icon
                        className="w-6 h-6 text-on-surface/55 transition-all duration-300 group-hover:text-on-surface group-hover:-translate-y-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                  <div
                    data-gsap="divider"
                    className="h-[1px] w-full bg-outline"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          ORTHODONTIC KNOWLEDGE — DR. SNEHA EDITORIAL HUB
         ================================================== */}
      <OrthodonticKnowledge onNavigate={onNavigate} />

      {/* ==================================================
          5. OUR DOCTORS — ASYMMETRIC MAGAZINE PORTRAITS
         ================================================== */}
      <section className="bg-surface-warm py-16 md:py-24 lg:py-32 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-10 md:mb-16 lg:mb-20">
            <div className="flex flex-col gap-2 md:gap-3 max-w-2xl">
              <span
                data-gsap="dir"
                data-dir="left"
                className="font-label text-[11px] md:text-xs font-semibold tracking-[0.16em] text-muted"
              >
                OUR DOCTORS
              </span>
              <SplitHeading
                lines={['Experienced Hands.', 'Attentive Care.']}
                className="font-display text-[30px] sm:text-4xl md:text-5xl lg:text-[56px] font-semibold tracking-[-0.035em] leading-[1.05] lg:leading-[1.02] text-on-surface-warm"
              />
            </div>

            <button
              type="button"
              data-gsap="dir"
              data-dir="right"
              onClick={() => onNavigate('doctors')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface-warm border-b border-primary pb-1 self-start md:self-auto cursor-pointer hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Meet the Full Team</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="flex flex-col gap-5 md:gap-20 lg:gap-28">
            {DOCTORS.map((doc, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={doc.id}
                  onClick={() => onNavigate('doctors', doc.id)}
                  data-cursor="Profile"
                  className="group grid grid-cols-[108px_minmax(0,1fr)] gap-x-4 gap-y-3.5 items-start rounded-[20px] bg-surface border border-outline-warm/80 p-4 md:rounded-none md:bg-transparent md:border-0 md:p-0 md:grid-cols-1 md:gap-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-0 lg:items-center cursor-pointer"
                >
                  {/* Doctor Photograph */}
                  <div
                    className={`col-start-1 row-start-1 md:col-auto md:row-auto lg:row-start-1 lg:row-span-2 lg:col-span-5 ${
                      reversed ? 'lg:col-start-8' : 'lg:col-start-1'
                    }`}
                  >
                    <div
                      data-gsap="clip"
                      data-dir="right"
                      className="aspect-[3/4] w-full rounded-[14px] md:rounded-[28px] overflow-hidden bg-surface-warm md:bg-surface"
                    >
                      <div
                        data-gsap="parallax"
                        data-parallax="18"
                        className="w-full h-full will-change-transform"
                      >
                        <ImageWithFallback
                          src={doc.image}
                          alt={doc.name}
                          className={`w-full h-full object-cover ${
                            doc.imagePosition || 'object-top'
                          } scale-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.1]`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Doctor Identity (Name, Designation, Qualifications) */}
                  <div
                    data-gsap="dir"
                    data-dir="left"
                    className={`col-start-2 row-start-1 self-center min-w-0 flex flex-col gap-1.5 md:gap-4 md:col-auto md:row-auto lg:row-start-1 lg:self-end lg:pb-5 lg:col-span-6 ${
                      reversed ? 'lg:col-start-1' : 'lg:col-start-7'
                    }`}
                  >
                    <span className="font-display text-[11px] md:text-xs font-semibold tracking-[0.12em] md:tracking-[0.14em] text-muted tabular-nums leading-snug">
                      0{idx + 1} · {doc.specialty}
                    </span>

                    <SplitHeading
                      as="h3"
                      lines={[doc.name]}
                      className="font-display text-[20px] sm:text-2xl md:text-5xl lg:text-[58px] font-semibold tracking-[-0.03em] lg:tracking-[-0.035em] leading-[1.1] lg:leading-[1.02] text-on-surface-warm break-words"
                    />

                    <p className="md:hidden font-body text-[11.5px] leading-[1.45] text-muted/90">
                      {doc.credentials}
                    </p>
                  </div>

                  {/* Description & View Profile / Consult CTA */}
                  <div
                    data-gsap="dir"
                    data-dir="left"
                    data-delay="0.06"
                    className={`col-span-2 row-start-2 min-w-0 flex flex-col gap-3 md:gap-5 md:col-auto md:row-auto lg:row-start-2 lg:self-start lg:col-span-6 ${
                      reversed ? 'lg:col-start-1' : 'lg:col-start-7'
                    }`}
                  >
                    <p className="font-body text-[13px] md:text-base lg:text-[17px] leading-[1.58] md:leading-[1.7] text-muted line-clamp-3 md:line-clamp-none max-w-md">
                      {doc.bio}
                    </p>

                    <div
                      data-gsap="divider"
                      className="h-[1px] w-full max-w-md bg-outline-warm/80 md:bg-outline-warm md:my-1"
                    />

                    <div className="flex items-center justify-between max-w-md min-h-[36px] md:min-h-0">
                      <span className="md:hidden font-label text-[13px] font-semibold text-on-surface-warm">
                        View Profile
                      </span>
                      <span className="hidden md:inline font-label text-sm font-semibold text-on-surface-warm">
                        Consult with {doc.shortName}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 md:w-5 md:h-5 text-on-surface-warm transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================================
          6. GALLERY — ASYMMETRIC EDITORIAL MASONRY
         ================================================== */}
      <section className="bg-surface py-24 lg:py-32 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span
                data-gsap="dir"
                data-dir="left"
                className="font-label text-xs font-semibold tracking-[0.16em] text-muted"
              >
                CLINIC GALLERY
              </span>
              <SplitHeading
                lines={['Inside Ritam Dental']}
                className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-on-surface"
              />
            </div>

            <button
              type="button"
              data-gsap="dir"
              data-dir="right"
              onClick={() => onNavigate('gallery')}
              className="group inline-flex items-center gap-2 font-label text-sm font-semibold text-on-surface border-b border-primary pb-1 self-start md:self-auto cursor-pointer hover:opacity-75 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const spanMap = [
                'md:col-span-7 aspect-[16/10]',
                'md:col-span-5 aspect-[4/3] md:aspect-auto md:h-full',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-4 aspect-[4/3]',
                'md:col-span-6 aspect-[16/10]',
                'md:col-span-2 aspect-[3/4]',
                'md:col-span-2 aspect-[3/4]',
                'md:col-span-2 aspect-[3/4]',
              ];
              const galleryDirs = [
                'diag-tl',
                'right',
                'left',
                'bottom',
                'top',
                'diag-br',
                'left',
                'bottom',
                'right',
              ];
              return (
                <button
                  key={item.id}
                  type="button"
                  data-gsap="clip"
                  data-dir={galleryDirs[idx % galleryDirs.length]}
                  data-delay={String((idx % 3) * 0.06)}
                  data-cursor="View"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`View ${item.title}`}
                  className={`group relative rounded-[22px] overflow-hidden bg-surface-warm cursor-pointer text-left ${
                    spanMap[idx] || 'md:col-span-4 aspect-[4/3]'
                  }`}
                >
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover ${
                      idx === 5
                        ? 'object-[50%_20%]'
                        : item.objectPosition || 'object-center'
                    } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="font-display text-xs sm:text-sm font-semibold text-white truncate">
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
          7. APPOINTMENT — EDITORIAL SPLIT BOOKING
         ================================================== */}
      <section id="appointment" className="bg-surface-warm py-24 lg:py-32 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
              <span
                data-gsap="dir"
                data-dir="left"
                className="font-label text-xs font-semibold tracking-[0.16em] text-muted"
              >
                BOOK A VISIT
              </span>
              <SplitHeading
                lines={['Schedule Your', 'Appointment']}
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.035em] leading-[1.02] text-on-surface-warm"
              />
              <p
                data-gsap="dir"
                data-dir="left"
                data-delay="0.1"
                className="font-body text-base leading-[1.7] text-muted max-w-md"
              >
                Share your preferred date and treatment interest. Our T. Nagar front
                desk will call shortly to confirm your consultation.
              </p>

              <div
                data-gsap="divider"
                className="h-[1px] w-full max-w-sm bg-outline-warm"
              />

              <div
                data-gsap="dir"
                data-dir="left"
                data-delay="0.16"
                className="flex flex-col gap-3.5 max-w-sm"
              >
                <a
                  href={CLINIC.phoneHref}
                  className="flex items-center gap-3 font-body text-sm font-medium text-on-surface-warm hover:opacity-75 transition-opacity tabular-nums"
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

            <div data-gsap="dir" data-dir="right" data-delay="0.1" className="lg:col-span-7">
              <BookingForm onSubmitted={onSubmitBooking} />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          8. CONTACT & ANIMATED ARCHITECTURAL MAP
         ================================================== */}
      <section className="bg-surface py-24 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <span
                  data-gsap="dir"
                  data-dir="left"
                  className="font-label text-xs font-semibold tracking-[0.16em] text-muted"
                >
                  VISIT US
                </span>
                <SplitHeading
                  lines={[CLINIC.upperName]}
                  className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.04] text-on-surface"
                />
                <p
                  data-gsap="dir"
                  data-dir="left"
                  data-delay="0.1"
                  className="font-body text-base text-muted leading-relaxed"
                >
                  {CLINIC.area}, {CLINIC.region}
                </p>
              </div>

              <div
                data-gsap="dir"
                data-dir="bottom"
                data-delay="0.14"
                className="flex flex-wrap items-center gap-5 pt-5 border-t border-outline"
              >
                <MagneticCta
                  onClick={() => onNavigate('contact')}
                  className="group inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-sm font-semibold cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <span>Directions &amp; Hours</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </MagneticCta>
                <a
                  href={CLINIC.phoneHref}
                  className="font-display text-base font-semibold text-on-surface hover:opacity-75 transition-opacity tabular-nums"
                >
                  {CLINIC.phone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                data-gsap="dir"
                data-dir="right"
                data-delay="0.08"
                className="relative rounded-[28px] border border-outline bg-surface-warm overflow-hidden min-h-[300px] h-full flex items-center justify-center p-8 sm:p-12"
              >
                <svg
                  className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                  viewBox="0 0 800 360"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path d="M0 90H800M0 180H800M0 270H800" stroke="#D8CFC2" strokeWidth="1" />
                  <path d="M160 0V360M320 0V360M480 0V360M640 0V360" stroke="#D8CFC2" strokeWidth="1" />
                  <path
                    data-map-route
                    d="M-20 300C180 240 280 120 420 180C560 240 660 80 820 110"
                    stroke="#111111"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                  <path d="M240 -20L420 180L560 380" stroke="#B9AE9E" strokeWidth="1.5" strokeDasharray="6 6" />
                </svg>

                <div className="relative z-10 bg-white/90 backdrop-blur-md border border-white rounded-2xl p-6 sm:p-8 text-center flex flex-col items-center gap-3 max-w-sm shadow-sm">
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
    </div>
  );
};
