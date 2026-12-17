import React, { useState } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONFIG, CONTACT_WEBHOOK_URL, OPENING_HOURS, WHATSAPP_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

interface ContactErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const { lang, t } = useLanguage();

  usePageMeta(
    lang === 'ar' ? 'تواصل معنا | نخبة العاصمة' : 'Contact — The Concierge | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'تواصل مع مكتب الاستقبال في نخبة العاصمة بالعاصمة الإدارية الجديدة.'
      : 'Connect with our private gallery concierge in Cairo’s New Administrative Capital.'
  );

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'unconfigured' | 'error' | 'success'>(
    'idle'
  );

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!fullName.trim()) next.fullName = t.contact.form.errors.nameRequired;
    if (phone.trim().length < 8) next.phone = t.contact.form.errors.phoneRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = t.contact.form.errors.emailInvalid;
    if (message.trim().length < 6) next.message = t.contact.form.errors.messageRequired;
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (!CONTACT_WEBHOOK_URL) {
      setSubmitState('unconfigured');
      return;
    }

    setSubmitting(true);
    setSubmitState('idle');
    try {
      const res = await fetch(CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim(),
          language: lang,
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setSubmitState('success');
    } catch {
      setSubmitState('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-[1440px] mx-auto space-y-14">
      <div className="max-w-3xl space-y-4">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.contact.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[var(--text-primary)]">
          {t.contact.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)]">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 p-7 sm:p-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)]">
          {submitState === 'success' ? (
            <div className="py-10 text-center space-y-5">
              <CheckCircle2 className="w-12 h-12 text-[#C8A464] mx-auto" />
              <h2 className="font-display text-3xl text-[var(--text-primary)]">
                {t.contact.form.successTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto">
                {t.contact.form.successBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFullName('');
                  setPhone('');
                  setEmail('');
                  setMessage('');
                  setSubmitState('idle');
                }}
                className="min-h-[48px] px-6 py-2.5 btn-luxury-secondary text-sm font-ui"
              >
                {t.contact.form.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {!CONTACT_WEBHOOK_URL && (
                <p className="p-4 rounded-lg border border-[#C8A464]/45 bg-[#C8A464]/10 text-xs text-[var(--text-secondary)] leading-relaxed">
                  {t.contact.form.webhookNotice}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.contact.form.fullName}
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.contact.form.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.fullName && (
                    <span className="text-xs text-[#C8A464] block">{errors.fullName}</span>
                  )}
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-ui text-[var(--text-secondary)]">
                    {t.contact.form.phone}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contact.form.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                  />
                  {errors.phone && (
                    <span className="text-xs text-[#C8A464] block">{errors.phone}</span>
                  )}
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-ui text-[var(--text-secondary)]">
                  {t.contact.form.email}
                </span>
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className="w-full min-h-[48px] px-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                />
                {errors.email && (
                  <span className="text-xs text-[#C8A464] block">{errors.email}</span>
                )}
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-ui text-[var(--text-secondary)]">
                  {t.contact.form.message}
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.form.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full p-4 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
                />
                {errors.message && (
                  <span className="text-xs text-[#C8A464] block">{errors.message}</span>
                )}
              </label>

              {submitState === 'unconfigured' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg border border-[#C8A464] bg-[#4A1525]/15 text-xs text-[var(--text-primary)] leading-relaxed"
                >
                  {t.contact.form.unavailableError}
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="p-4 rounded-lg border border-[#C8A464] bg-[#4A1525]/25 text-xs text-[var(--text-primary)] leading-relaxed"
                >
                  {t.contact.form.networkError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[52px] px-8 py-3 btn-luxury-primary text-sm font-ui font-semibold disabled:opacity-60"
              >
                {submitting ? t.contact.form.submitting : t.contact.form.submit}
              </button>
            </form>
          )}
        </div>

        {/* Branch Card */}
        <aside className="lg:col-span-5 p-7 sm:p-9 rounded-xl border border-[#C8A464]/40 bg-[var(--surface-card)] space-y-6">
          <div className="space-y-2 border-b border-[var(--border-hairline)] pb-5">
            <h2 className="font-display text-3xl text-[var(--text-primary)]">
              {t.contact.branch.title}
            </h2>
            <p className="text-xs text-[#C8A464] uppercase tracking-wider">
              {lang === 'ar' ? BRAND_CONFIG.locationAr : BRAND_CONFIG.locationEn}
            </p>
          </div>

          <div className="space-y-4 text-sm text-[var(--text-secondary)]">
            <div>
              <p className="text-xs font-ui uppercase tracking-wider text-[#C8A464] mb-1">
                {t.contact.branch.addressLabel}
              </p>
              <p>{t.contact.branch.addressPlaceholder}</p>
            </div>

            <div>
              <p className="text-xs font-ui uppercase tracking-wider text-[#C8A464] mb-1">
                {t.contact.branch.hoursLabel}
              </p>
              <p>{lang === 'ar' ? OPENING_HOURS.satThu.labelAr : OPENING_HOURS.satThu.labelEn}</p>
              <p className="mt-1">
                {lang === 'ar' ? OPENING_HOURS.friday.labelAr : OPENING_HOURS.friday.labelEn}
              </p>
            </div>
          </div>

          {/* Architectural Map Placeholder */}
          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-6 text-center space-y-2">
            <MapPin className="w-6 h-6 text-[#C8A464] mx-auto" />
            <p className="font-ui text-sm font-medium text-[var(--text-primary)]">
              {t.contact.branch.mapPlaceholderTitle}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {t.contact.branch.mapPlaceholderSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href={BRAND_CONFIG.phoneHref}
              className="min-h-[48px] px-4 inline-flex items-center justify-center gap-2 btn-luxury-secondary text-xs font-ui font-medium"
            >
              <Phone className="w-4 h-4 text-[#C8A464]" />
              <span>{t.contact.branch.callButton}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-4 inline-flex items-center justify-center gap-2 btn-luxury-primary text-xs font-ui font-medium"
            >
              <MessageCircle className="w-4 h-4 text-[#C8A464]" />
              <span>{t.contact.branch.whatsappButton}</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
