import { AppointmentRequest, PageRoute } from '../data/clinic';

export const VALID_ROUTES: readonly PageRoute[] = [
  'home',
  'about',
  'treatments',
  'doctors',
  'gallery',
  'contact',
];

export interface BookingDraft {
  fullName: string;
  phone: string;
  treatment: string;
  date: string;
  message: string;
}

export function parseHashRoute(hash: string): {
  route: PageRoute;
  sectionId?: string;
} {
  const raw = hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home' };
  const [first, second] = raw.split('/');
  if (VALID_ROUTES.includes(first as PageRoute)) {
    return { route: first as PageRoute, sectionId: second || undefined };
  }
  return { route: 'home' };
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateBookingDraft(draft: BookingDraft): string | null {
  if (draft.fullName.trim().length < 2) {
    return 'Please enter your full name.';
  }
  if (normalizePhoneDigits(draft.phone).length < 8) {
    return 'Please enter a valid contact phone number.';
  }
  if (!draft.date.trim()) {
    return 'Please choose your preferred appointment date.';
  }
  return null;
}

export function createBookingReference(seed?: number): string {
  const value =
    typeof seed === 'number'
      ? Math.max(1000, Math.min(9999, Math.floor(seed)))
      : Math.floor(1000 + Math.random() * 9000);
  return `RD-${value}`;
}

export function buildAppointmentRequest(
  draft: BookingDraft,
  options?: { refId?: string; createdAt?: string }
): AppointmentRequest {
  return {
    id: options?.refId ?? createBookingReference(),
    fullName: draft.fullName.trim(),
    phone: draft.phone.trim(),
    treatment: draft.treatment,
    date: draft.date,
    message: draft.message.trim(),
    createdAt: options?.createdAt ?? new Date().toISOString(),
  };
}

export function formatCounter(index: number, total: number): {
  current: string;
  totalLabel: string;
} {
  const safeIndex = Math.max(1, Math.min(total, index + 1));
  return {
    current: String(safeIndex).padStart(2, '0'),
    totalLabel: String(total).padStart(2, '0'),
  };
}
