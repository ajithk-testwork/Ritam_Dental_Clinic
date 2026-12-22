import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AppointmentRequest, PageRoute } from './data/clinic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { EASE_EDITORIAL } from './components/MotionPrimitives';

const STORAGE_KEY = 'ritam_dental_appointments_v1';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'treatments',
  'doctors',
  'gallery',
  'contact',
];

function parseHashRoute(): { route: PageRoute; sectionId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home' };
  const [first, second] = raw.split('/');
  if (VALID_ROUTES.includes(first as PageRoute)) {
    return { route: first as PageRoute, sectionId: second || undefined };
  }
  return { route: 'home' };
}

function loadAppointments(): AppointmentRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(
    () => parseHashRoute().route
  );
  const [focusSectionId, setFocusSectionId] = useState<string | null>(
    () => parseHashRoute().sectionId || null
  );
  const [presetTreatment, setPresetTreatment] = useState<string | undefined>(
    undefined
  );
  const [presetMessage, setPresetMessage] = useState<string | undefined>(
    undefined
  );
  const [appointments, setAppointments] = useState<AppointmentRequest[]>(
    () => loadAppointments()
  );

  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentRoute(parsed.route);
      setFocusSectionId(parsed.sectionId || null);
      if (!parsed.sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((route: PageRoute, sectionId?: string) => {
    const nextHash = sectionId ? `#${route}/${sectionId}` : `#${route}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setCurrentRoute(route);
    setFocusSectionId(sectionId || null);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleBookClick = useCallback(() => {
    if (currentRoute === 'home' || currentRoute === 'contact') {
      const el = document.getElementById('appointment');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    handleNavigate('contact', 'appointment');
  }, [currentRoute, handleNavigate]);

  const handleBookTreatment = useCallback(
    (treatmentTitle: string) => {
      setPresetTreatment(treatmentTitle);
      setPresetMessage(`Interested in a consultation for ${treatmentTitle}.`);
      handleNavigate('contact', 'appointment');
    },
    [handleNavigate]
  );

  const handleConsultDoctor = useCallback(
    (doctorName: string, recommendedTreatment: string) => {
      setPresetTreatment(recommendedTreatment);
      setPresetMessage(`Requesting a consultation with ${doctorName}.`);
      handleNavigate('contact', 'appointment');
    },
    [handleNavigate]
  );

  const handleSubmitBooking = useCallback((req: AppointmentRequest) => {
    setAppointments((prev) => {
      const updated = [req, ...prev].slice(0, 10);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });
  }, []);

  const handleClearAppointments = useCallback(() => {
    setAppointments([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <Header
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onBookClick={handleBookClick}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            >
              {currentRoute === 'home' && (
                <HomePage
                  onNavigate={handleNavigate}
                  onSubmitBooking={handleSubmitBooking}
                />
              )}
              {currentRoute === 'about' && (
                <AboutPage onNavigate={handleNavigate} />
              )}
              {currentRoute === 'treatments' && (
                <TreatmentsPage
                  focusTreatmentId={focusSectionId}
                  onBookTreatment={handleBookTreatment}
                />
              )}
              {currentRoute === 'doctors' && (
                <DoctorsPage onConsultDoctor={handleConsultDoctor} />
              )}
              {currentRoute === 'gallery' && <GalleryPage />}
              {currentRoute === 'contact' && (
                <ContactPage
                  initialTreatment={presetTreatment}
                  initialMessage={presetMessage}
                  focusAppointment={focusSectionId === 'appointment'}
                  appointments={appointments}
                  onSubmitBooking={handleSubmitBooking}
                  onClearAppointments={handleClearAppointments}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
