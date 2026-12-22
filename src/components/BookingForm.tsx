import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { AppointmentRequest, CLINIC, TREATMENTS } from '../data/clinic';

interface BookingFormProps {
  title?: string;
  initialTreatment?: string;
  initialMessage?: string;
  showInlinePhone?: boolean;
  onSubmitted: (request: AppointmentRequest) => void;
}

const getTodayDateString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export const BookingForm: React.FC<BookingFormProps> = ({
  title,
  initialTreatment,
  initialMessage,
  showInlinePhone = false,
  onSubmitted,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(
    initialTreatment || TREATMENTS[0].title
  );
  const [date, setDate] = useState('');
  const [message, setMessage] = useState(initialMessage || '');
  const [error, setError] = useState<string | null>(null);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
  }, [initialTreatment]);

  useEffect(() => {
    if (initialMessage !== undefined && initialMessage !== '') {
      setMessage(initialMessage);
    }
  }, [initialMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (digitsOnly.length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    if (!date) {
      setError('Please choose your preferred appointment date.');
      return;
    }

    const refId = `RD-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newRequest: AppointmentRequest = {
      id: refId,
      fullName: trimmedName,
      phone: phone.trim(),
      treatment,
      date,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    onSubmitted(newRequest);
    setConfirmationRef(refId);
    setFullName('');
    setPhone('');
    setDate('');
    setMessage('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface border border-outline rounded-2xl p-6 sm:p-8 md:p-12 flex flex-col gap-6"
    >
      {title && (
        <h2 className="font-headline text-2xl sm:text-3xl font-semibold tracking-tight text-on-surface">
          {title}
        </h2>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="font-label text-sm font-semibold text-on-surface">
            Full Name
          </span>
          <input
            type="text"
            name="fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="w-full rounded-lg bg-surface border border-outline px-4 py-3.5 font-body text-sm sm:text-base text-on-surface placeholder:text-muted/75 focus:border-primary focus:outline-none transition-colors"
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-label text-sm font-semibold text-on-surface">
            Phone Number
          </span>
          <input
            type="tel"
            name="phone"
            required
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={CLINIC.phone}
            className="w-full rounded-lg bg-surface border border-outline px-4 py-3.5 font-body text-sm sm:text-base text-on-surface placeholder:text-muted/75 focus:border-primary focus:outline-none transition-colors tabular-nums"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <label className="flex flex-col gap-2">
          <span className="font-label text-sm font-semibold text-on-surface">
            Select Treatment
          </span>
          <select
            name="treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="w-full rounded-lg bg-surface border border-outline px-4 py-3.5 font-body text-sm sm:text-base text-on-surface focus:border-primary focus:outline-none transition-colors"
          >
            {TREATMENTS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className="font-label text-sm font-semibold text-on-surface">
            Preferred Date
          </span>
          <input
            type="date"
            name="date"
            required
            min={getTodayDateString()}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg bg-surface border border-outline px-4 py-3.5 font-body text-sm sm:text-base text-on-surface focus:border-primary focus:outline-none transition-colors tabular-nums"
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-label text-sm font-semibold text-on-surface">
          Message
        </span>
        <textarea
          name="message"
          rows={title ? 4 : 3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about your dental concern or preferred time..."
          className="w-full rounded-lg bg-surface border border-outline px-4 py-3.5 font-body text-sm sm:text-base text-on-surface placeholder:text-muted/75 focus:border-primary focus:outline-none transition-colors resize-y"
        />
      </label>

      {error && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 border border-error/25 px-4 py-3 flex items-center gap-2.5 text-error text-sm font-medium"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div
        className={`flex flex-col sm:flex-row gap-4 pt-2 ${
          showInlinePhone
            ? 'sm:items-center sm:justify-between'
            : 'sm:justify-end'
        }`}
      >
        {showInlinePhone && (
          <a
            href={CLINIC.phoneHref}
            className="font-body text-sm text-muted hover:text-on-surface transition-colors tabular-nums"
          >
            Or call us directly at {CLINIC.phone}
          </a>
        )}
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-3.5 font-label text-sm font-semibold cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
        >
          Book Appointment
        </button>
      </div>

      {confirmationRef && (
        <div
          role="status"
          className="rounded-xl bg-surface-warm border border-outline-warm p-4 sm:p-5 flex items-start gap-3"
        >
          <CheckCircle2
            className="w-5 h-5 text-success shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <p className="font-body text-sm sm:text-base text-on-surface-warm">
              Thank you. Your appointment request has been received—our T. Nagar clinic
              team will call you shortly to confirm.
            </p>
            <p className="font-label text-xs font-semibold text-muted tabular-nums">
              Reference: {confirmationRef}
            </p>
          </div>
        </div>
      )}
    </form>
  );
};
