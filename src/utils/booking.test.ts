import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAppointmentRequest,
  createBookingReference,
  formatCounter,
  normalizePhoneDigits,
  parseHashRoute,
  validateBookingDraft,
} from './booking';

test('parseHashRoute resolves valid routes and deep-link section IDs', () => {
  assert.deepEqual(parseHashRoute(''), { route: 'home' });
  assert.deepEqual(parseHashRoute('#about'), { route: 'about', sectionId: undefined });
  assert.deepEqual(parseHashRoute('#/treatments/clear-aligners'), {
    route: 'treatments',
    sectionId: 'clear-aligners',
  });
  assert.deepEqual(parseHashRoute('#unknown-page'), { route: 'home' });
});

test('normalizePhoneDigits strips spaces and punctuation', () => {
  assert.equal(normalizePhoneDigits('+91 63790-20832'), '916379020832');
});

test('validateBookingDraft enforces name, phone, and date', () => {
  assert.equal(
    validateBookingDraft({
      fullName: 'A',
      phone: '6379020832',
      treatment: 'Clear Aligners',
      date: '2026-12-30',
      message: '',
    }),
    'Please enter your full name.'
  );

  assert.equal(
    validateBookingDraft({
      fullName: 'Priya Nair',
      phone: '1234',
      treatment: 'Clear Aligners',
      date: '2026-12-30',
      message: '',
    }),
    'Please enter a valid contact phone number.'
  );

  assert.equal(
    validateBookingDraft({
      fullName: 'Priya Nair',
      phone: '63790 20832',
      treatment: 'Clear Aligners',
      date: '',
      message: '',
    }),
    'Please choose your preferred appointment date.'
  );

  assert.equal(
    validateBookingDraft({
      fullName: 'Priya Nair',
      phone: '63790 20832',
      treatment: 'Clear Aligners',
      date: '2026-12-30',
      message: 'Morning slot',
    }),
    null
  );
});

test('createBookingReference and buildAppointmentRequest format cleanly', () => {
  assert.equal(createBookingReference(4821), 'RD-4821');
  const req = buildAppointmentRequest(
    {
      fullName: '  Priya Nair  ',
      phone: ' 63790 20832 ',
      treatment: 'Smile Makeover',
      date: '2026-12-30',
      message: '  Consultation  ',
    },
    { refId: 'RD-4821', createdAt: '2026-12-22T00:00:00.000Z' }
  );
  assert.equal(req.id, 'RD-4821');
  assert.equal(req.fullName, 'Priya Nair');
  assert.equal(req.phone, '63790 20832');
  assert.equal(req.message, 'Consultation');
});

test('formatCounter zero-pads indices and clamps bounds', () => {
  assert.deepEqual(formatCounter(0, 8), { current: '01', totalLabel: '08' });
  assert.deepEqual(formatCounter(7, 8), { current: '08', totalLabel: '08' });
  assert.deepEqual(formatCounter(12, 8), { current: '08', totalLabel: '08' });
});
