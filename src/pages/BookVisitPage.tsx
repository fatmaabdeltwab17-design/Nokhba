import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, MessageCircle } from 'lucide-react';
import { N8N_WEBHOOK_URL, OPENING_HOURS, WHATSAPP_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { usePageMeta } from '../hooks/usePageMeta';

type BookingType = 'viewing' | 'consultation' | 'test-drive';

interface BookingErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
}

interface ConfirmedBooking {
  fullName: string;
  email: string;
  phone: string;
  vehicleLabel: string;
  bookingTypeLabel: string;
  preferredDate: string;
  preferredTime: string;
  attendees: number;
  notes: string;
}

export function BookVisitPage() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();

  usePageMeta(
    lang === 'ar' ? 'احجز زيارة خاصة | نخبة العاصمة' : 'Book a Visit | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'احجز موعد معاينة خاصة أو تجربة قيادة ميسرة في معرض نخبة العاصمة.'
      : 'Reserve a private viewing, VIP consultation, or accompanied Easy-Drive session.'
  );

  const initialVehicle = searchParams.get('vehicle') || 'not-sure';
  const initialTypeParam = searchParams.get('type');
  const initialBookingType: BookingType =
    initialTypeParam === 'consultation' || initialTypeParam === 'test-drive'
      ? initialTypeParam
      : 'viewing';

  const todayIso = new Date().toISOString().split('T')[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleId, setVehicleId] = useState(initialVehicle);
  const [bookingType, setBookingType] = useState<BookingType>(initialBookingType);
  const [preferredDate, setPreferredDate] = useState(todayIso);
  const [preferredTime, setPreferredTime] = useState('15:00');
  const [attendees, setAttendees] = useState(1);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitIssue, setSubmitIssue] = useState<'none' | 'unconfigured' | 'failed'>('none');
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const validate = (): BookingErrors => {
    const next: BookingErrors = {};
    if (!fullName.trim()) next.fullName = t.book.form.errors.fullName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = t.book.form.errors.email;
    if (phone.trim().length < 8) next.phone = t.book.form.errors.phone;
    if (!preferredDate || preferredDate < todayIso) {
      next.preferredDate = t.book.form.errors.date;
    }

    if (!preferredTime) {
      next.preferredTime = t.book.form.errors.time;
    } else if (preferredDate) {
      const [hh, mm] = preferredTime.split(':').map(Number);
      const minutes = hh * 60 + mm;
      const dayOfWeek = new Date(`${preferredDate}T12:00:00`).getDay(); // 5 = Friday
      const isFriday = dayOfWeek === 5;
      const minMinutes = isFriday
        ? OPENING_HOURS.friday.openHour * 60
        : OPENING_HOURS.satThu.openHour * 60;
      const maxMinutes = 23 * 60;

      if (minutes < minMinutes || minutes > maxMinutes) {
        next.preferredTime = isFriday
          ? t.book.form.errors.fridayHours
          : t.book.form.errors.weekdayHours;
      }
    }

    return next;
  };

  const selectedVehicleObj = VEHICLES.find((v) => v.id === vehicleId);
  const vehicleLabel = selectedVehicleObj
    ? `${selectedVehicleObj.model[lang]} (${selectedVehicleObj.year})`
    : t.book.form.notSureYet;

  const bookingTypeLabel =
    bookingType === 'consultation'
      ? t.book.form.bookingTypes.consultation
      : bookingType === 'test-drive'
      ? t.book.form.bookingTypes.testDrive
      : t.book.form.bookingTypes.viewing;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (!N8N_WEBHOOK_URL) {
      setSubmitIssue('unconfigured');
      return;
    }

    setSubmitting(true);
    setSubmitIssue('none');

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      vehicleId,
      vehicleLabel,
      bookingType,
      bookingTypeLabel,
      preferredDate,
      preferredTime,
      attendees,
      notes: notes.trim(),
      language: lang,
      createdAt: new Date().toISOString(),
    };

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error('Booking confirmation failed');
      setConfirmed({
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        vehicleLabel,
        bookingTypeLabel,
        preferredDate,
        preferredTime,
        attendees,
        notes: payload.notes,
      });
    } catch {
      setSubmitIssue('failed');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummaryHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `${t.brand.name} — ${bookingTypeLabel}\n${t.book.form.fullName}: ${fullName || '-'}\n${t.book.form.phone}: ${phone || '-'}\n${t.book.form.vehicle}: ${vehicleLabel}\n${t.book.form.preferredDate}: ${preferredDate} ${preferredTime}`
  )}`;

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-[1440px] mx-auto">
      {confirmed ? (
        /* Confirmed Appointment Card (Only shown when live backend returns HTTP 2xx) */
        <section className="max-w-2xl mx-auto p-8 sm:p-12 rounded-xl border border-[#C8A464]/60 bg-[var(--surface-card)] text-center space-y-8">
          <div className="w-16 h-16 rounded-full border-2 border-[#C8A464] bg-[#4A1525] text-[#C8A464] flex items-center justify-center mx-auto">
            <Check className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl text-[var(--text-primary)]">
              {t.book.confirmation.title}
            </h1>
            <p className="text-base text-[var(--text-secondary)]">
              {t.book.confirmation.subtitle}
            </p>
          </div>

          <div className="text-start border-y border-[var(--border-hairline)] py-6 space-y-3 text-sm">
            <p className="text-xs font-ui uppercase tracking-[0.16em] text-[#C8A464] mb-2">
              {t.book.confirmation.summaryTitle}
            </p>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--text-muted)]">{t.book.form.fullName}</span>
              <span className="font-medium text-[var(--text-primary)]">{confirmed.fullName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--text-muted)]">{t.book.form.vehicle}</span>
              <span className="font-medium text-[var(--text-primary)]">{confirmed.vehicleLabel}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--text-muted)]">{t.book.form.bookingType}</span>
              <span className="font-medium text-[var(--text-primary)]">{confirmed.bookingTypeLabel}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--text-muted)]">{t.book.form.preferredDate}</span>
              <span className="font-medium text-[var(--text-primary)] tabular-nums">
                {confirmed.preferredDate} · {confirmed.preferredTime}
              </span>
            </div>
          </div>

          <Link
            to="/"
            className="min-h-[50px] px-8 py-3 inline-flex items-center justify-center btn-luxury-primary text-sm font-ui font-semibold"
          >
            {t.book.confirmation.backHome}
          </Link>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Intro & Opening Hours */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
                {t.book.eyebrow}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-medium text-[var(--text-primary)]">
                {t.book.title}
              </h1>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {t.book.subtitle}
              </p>
            </div>

            <div className="p-6 rounded-xl border border-[#C8A464]/40 bg-[var(--surface-card)] space-y-3">
              <h2 className="text-xs font-ui uppercase tracking-[0.16em] text-[#C8A464]">
                {t.book.hoursCardTitle}
              </h2>
              <p className="text-sm text-[var(--text-primary)]">
                {lang === 'ar' ? OPENING_HOURS.satThu.labelAr : OPENING_HOURS.satThu.labelEn}
              </p>
              <p className="text-sm text-[var(--text-primary)]">
                {lang === 'ar' ? OPENING_HOURS.friday.labelAr : OPENING_HOURS.friday.labelEn}
              </p>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-8 p-7 sm:p-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)]">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.fullName} *
                  </span>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.book.form.fullNamePlaceholder}
                    className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.fullName && (
                    <span className="text-xs text-[#C8A464] block">{errors.fullName}</span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.phone} *
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.book.form.phonePlaceholder}
                    className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.phone && (
                    <span className="text-xs text-[#C8A464] block">{errors.phone}</span>
                  )}
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.email} *
                  </span>
                  <input
                    type="email"
                    dir="ltr"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.book.form.emailPlaceholder}
                    className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.email && (
                    <span className="text-xs text-[#C8A464] block">{errors.email}</span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.vehicle}
                  </span>
                  <select
                    value={vehicleId}
                    onChange={(e) => setVehicleId(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  >
                    <option value="not-sure">{t.book.form.notSureYet}</option>
                    {VEHICLES.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.model[lang]} ({car.year})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Booking Type Selection */}
              <div className="space-y-2">
                <span className="text-xs font-ui text-[var(--text-secondary)] block">
                  {t.book.form.bookingType}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(
                    [
                      { id: 'viewing', label: t.book.form.bookingTypes.viewing },
                      { id: 'consultation', label: t.book.form.bookingTypes.consultation },
                      { id: 'test-drive', label: t.book.form.bookingTypes.testDrive },
                    ] as Array<{ id: BookingType; label: string }>
                  ).map((opt) => {
                    const active = bookingType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBookingType(opt.id)}
                        aria-pressed={active}
                        className={`min-h-[52px] px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-ui text-center transition-colors ${
                          active
                            ? 'bg-[#4A1525] text-[#F6F2E9] border-[#C8A464]'
                            : 'bg-[var(--surface-canvas)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[#C8A464]/65'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date, Time, Attendees */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.preferredDate}
                  </span>
                  <input
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] tabular-nums"
                  />
                  {errors.preferredDate && (
                    <span className="text-xs text-[#C8A464] block">{errors.preferredDate}</span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.preferredTime}
                  </span>
                  <input
                    type="time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] tabular-nums"
                  />
                  {errors.preferredTime && (
                    <span className="text-xs text-[#C8A464] block">{errors.preferredTime}</span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.book.form.attendees}
                  </span>
                  <input
                    type="number"
                    min={1}
                    max={8}
                    value={attendees}
                    onChange={(e) => setAttendees(Math.max(1, Math.min(8, Number(e.target.value) || 1)))}
                    className="w-full min-h-[48px] px-3 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)] tabular-nums"
                  />
                </label>
              </div>

              <p className="text-xs text-[var(--text-muted)]">{t.book.form.hoursHint}</p>

              <label className="block space-y-1.5">
                <span className="text-xs font-ui text-[var(--text-secondary)]">
                  {t.book.form.notes}
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.book.form.notesPlaceholder}
                  className="w-full p-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                />
              </label>

              {submitIssue === 'unconfigured' && (
                <div
                  role="alert"
                  className="p-5 rounded-xl border border-[#C8A464] bg-[#4A1525]/15 space-y-3"
                >
                  <p className="text-sm font-ui font-semibold text-[#C8A464]">
                    {t.book.form.webhookNotConfiguredTitle}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {t.book.form.webhookNotConfiguredBody}
                  </p>
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-5 inline-flex items-center gap-2 btn-luxury-secondary text-xs font-ui font-medium"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C8A464]" />
                    <span>{t.book.form.whatsappFallback}</span>
                  </a>
                </div>
              )}

              {submitIssue === 'failed' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg border border-[#C8A464] bg-[#4A1525]/25 text-xs text-[var(--text-primary)]"
                >
                  {t.book.form.submitFailed}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[54px] px-8 py-3.5 btn-luxury-primary text-sm font-ui font-semibold disabled:opacity-60"
              >
                {submitting ? t.book.form.submitting : t.book.form.submit}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
