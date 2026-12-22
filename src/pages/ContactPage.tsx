import React, { useEffect } from 'react';
import { Calendar, ExternalLink, MapPin, Phone, Trash2 } from 'lucide-react';
import { AppointmentRequest, CLINIC } from '../data/clinic';
import { BookingForm } from '../components/BookingForm';
import { MaskedLine, ScrollReveal } from '../components/MotionPrimitives';

interface ContactPageProps {
  initialTreatment?: string;
  initialMessage?: string;
  focusAppointment?: boolean;
  appointments: AppointmentRequest[];
  onSubmitBooking: (req: AppointmentRequest) => void;
  onClearAppointments: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTreatment,
  initialMessage,
  focusAppointment,
  appointments,
  onSubmitBooking,
  onClearAppointments,
}) => {
  useEffect(() => {
    if (!focusAppointment) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('appointment');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusAppointment]);

  return (
    <>
      <section className="bg-surface pt-14 pb-14 border-b border-outline">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl flex flex-col gap-4">
            <span className="font-label text-xs font-semibold tracking-[0.14em] text-muted">
              CONTACT &amp; APPOINTMENTS
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] lg:leading-[1.04] font-semibold tracking-[-0.03em] text-on-surface">
              <MaskedLine immediate>Visit Ritam Dental</MaskedLine>
            </h1>
            <p className="font-body text-base sm:text-[17px] leading-relaxed text-muted">
              Conveniently located in T. Nagar, Chennai. Schedule your visit online or
              reach us directly on{' '}
              <a
                href={CLINIC.phoneHref}
                className="text-on-surface font-medium underline underline-offset-4 tabular-nums"
              >
                {CLINIC.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section id="appointment" className="bg-surface-warm py-20 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ScrollReveal>
                <div className="bg-surface rounded-[24px] border border-outline p-8 flex flex-col gap-6">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-on-surface">
                    {CLINIC.upperName}
                  </h2>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-start gap-3.5">
                      <MapPin
                        className="w-5 h-5 text-on-surface mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-body text-base font-semibold text-on-surface">
                          {CLINIC.area}
                        </p>
                        <p className="font-body text-sm text-muted">{CLINIC.region}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <Phone
                        className="w-5 h-5 text-on-surface mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <a
                          href={CLINIC.phoneHref}
                          className="font-body text-base font-semibold text-on-surface hover:underline tabular-nums"
                        >
                          Phone: {CLINIC.phone}
                        </a>
                        <p className="font-body text-sm text-muted">{CLINIC.hours}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="relative rounded-[24px] border border-outline bg-surface overflow-hidden p-8 min-h-[280px] flex flex-col items-center justify-center text-center gap-4">
                  <svg
                    className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
                    viewBox="0 0 600 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <path d="M0 80H600M0 160H600M0 240H600" stroke="#D8CFC2" strokeWidth="1" />
                    <path d="M120 0V320M240 0V320M360 0V320M480 0V320" stroke="#D8CFC2" strokeWidth="1" />
                    <path d="M-10 260C140 210 220 110 340 160C440 200 520 70 620 95" stroke="#B9AE9E" strokeWidth="2.5" />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center gap-3 bg-white/85 backdrop-blur-sm px-6 py-5 rounded-2xl border border-outline">
                    <div className="w-11 h-11 rounded-full bg-surface-warm flex items-center justify-center">
                      <MapPin
                        className="w-5 h-5 text-on-surface"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <p className="font-display text-xl font-semibold tracking-tight text-on-surface">
                        Google Maps Location
                      </p>
                      <p className="font-body text-sm text-muted">
                        {CLINIC.fullLocation}
                      </p>
                    </div>
                    <a
                      href={CLINIC.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 font-label text-xs font-semibold text-on-surface hover:bg-surface-warm transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-8">
              <ScrollReveal delay={0.08}>
                <BookingForm
                  title="Book Your Appointment"
                  initialTreatment={initialTreatment}
                  initialMessage={initialMessage}
                  onSubmitted={onSubmitBooking}
                />
              </ScrollReveal>

              {appointments.length > 0 && (
                <ScrollReveal delay={0.14}>
                  <div className="bg-surface border border-outline rounded-[24px] p-6 sm:p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4 border-b border-outline pb-3">
                      <h3 className="font-display text-lg font-semibold text-on-surface">
                        Your Recent Requests
                      </h3>
                      <button
                        type="button"
                        onClick={onClearAppointments}
                        className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-muted hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Clear</span>
                      </button>
                    </div>
                    <div className="divide-y divide-outline">
                      {appointments.map((req) => (
                        <div
                          key={req.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="flex flex-col gap-0.5">
                            <p className="font-body text-sm font-semibold text-on-surface">
                              {req.treatment}
                            </p>
                            <p className="font-body text-xs text-muted">
                              {req.fullName} · {req.phone} · Ref {req.id}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-on-surface-warm tabular-nums shrink-0">
                            <Calendar className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                            {req.date}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
