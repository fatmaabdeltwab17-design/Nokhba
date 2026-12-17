import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { FINANCE_CONFIG } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { usePageMeta } from '../hooks/usePageMeta';
import { calculateMonthlyInstallment } from '../utils/finance';
import { formatCurrencyEgp, formatNumber } from '../utils/format';

export function PackagesPage() {
  const { lang, dir, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  usePageMeta(
    lang === 'ar' ? 'الباقات والتمويل | نخبة العاصمة' : 'Packages & Finance | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'اكتشف باقات التملك وحاسبة الأقساط التقديرية في نخبة العاصمة.'
      : 'Explore configurable ownership packages and estimate monthly installments transparently.'
  );

  const initialPrice = Number(searchParams.get('price')) || FINANCE_CONFIG.defaultPriceEgp;
  const [vehiclePrice, setVehiclePrice] = useState<number>(initialPrice);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(30);
  const [months, setMonths] = useState<number>(60);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const paramPrice = Number(searchParams.get('price'));
    if (paramPrice && paramPrice > 0) {
      setVehiclePrice(paramPrice);
    }
  }, [searchParams]);

  const calc = calculateMonthlyInstallment(vehiclePrice, downPaymentPct, months);

  const cardSurfaceClasses = [
    'bg-gradient-to-br from-[#2B2E33] via-[#1C1E22] to-[#15171A] text-[#F6F2E9] border-[#C8A464]/50',
    'bg-gradient-to-br from-[#4A1525] via-[#340E1A] to-[#1F0810] text-[#F6F2E9] border-[#C8A464]/65',
    'bg-gradient-to-br from-[#E9E2D2] via-[#F6F2E9] to-[#DDD3BE] text-[#1F2226] border-[#C8A464]/70',
  ];

  return (
    <div className="pt-28">
      {/* Header */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pb-14 space-y-4">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.packages.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[var(--text-primary)] max-w-3xl">
          {t.packages.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl">
          {t.packages.subtitle}
        </p>
        <p className="text-xs text-[var(--text-muted)] border-y border-[var(--border-hairline)] py-3">
          {t.packages.disclaimer}
        </p>
      </section>

      {/* Three Metal-Inspired Membership Cards */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {t.packages.cards.map((card, idx) => {
            const isLightCard = idx === 2;
            return (
              <article
                key={card.id}
                className={`relative rounded-xl border p-8 sm:p-9 flex flex-col justify-between gap-8 overflow-hidden ${cardSurfaceClasses[idx]}`}
                style={{ boxShadow: 'var(--shadow-architectural)' }}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase">
                    <span className="text-[#C8A464] font-semibold">{card.tier}</span>
                    <span
                      className={
                        isLightCard ? 'text-[#4A1525]/70' : 'text-[#F6F2E9]/55'
                      }
                    >
                      NOKHBAT ALASEMA
                    </span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-medium">
                    {card.title}
                  </h2>

                  <p
                    className={`text-sm leading-relaxed ${
                      isLightCard ? 'text-[#43474E]' : 'text-[#D4CFC4]'
                    }`}
                  >
                    {card.subtitle}
                  </p>
                </div>

                <ul
                  className={`space-y-3 pt-6 border-t text-sm ${
                    isLightCard
                      ? 'border-[#4A1525]/15 text-[#2E3136]'
                      : 'border-[#C8A464]/25 text-[#F6F2E9]/90'
                  }`}
                >
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="text-[#C8A464] font-bold" aria-hidden="true">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Installment Calculator */}
      <section
        id="calculator"
        className="py-20 sm:py-24 px-6 sm:px-10 bg-[var(--surface-elevated)] border-y border-[var(--border-hairline)]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
                {t.packages.calculator.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
                {t.packages.calculator.title}
              </h2>
            </div>

            {/* Vehicle Preset Quick Selector + Manual Price Input */}
            <div className="space-y-4">
              <label className="block space-y-2">
                <span className="text-sm font-ui text-[var(--text-secondary)]">
                  {t.packages.calculator.vehiclePrice}
                </span>
                <input
                  type="number"
                  min={1000000}
                  max={40000000}
                  step={50000}
                  value={vehiclePrice}
                  onChange={(e) => setVehiclePrice(Math.max(500000, Number(e.target.value) || 0))}
                  className="w-full min-h-[52px] px-4 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-lg font-ui font-semibold text-[var(--text-primary)] tabular-nums"
                />
              </label>

              {/* Quick Exhibit Select */}
              <div className="flex flex-wrap gap-2">
                {VEHICLES.slice(0, 4).map((car) => (
                  <button
                    key={car.id}
                    type="button"
                    onClick={() => setVehiclePrice(car.priceEgp)}
                    className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-ui border transition-colors ${
                      vehiclePrice === car.priceEgp
                        ? 'border-[#C8A464] bg-[#4A1525] text-[#F6F2E9]'
                        : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[#C8A464]'
                    }`}
                  >
                    {car.model[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Down Payment Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-ui text-[var(--text-secondary)]">
                  {t.packages.calculator.downPayment}
                </span>
                <span className="font-ui font-semibold text-[#C8A464] tabular-nums">
                  {formatNumber(downPaymentPct, lang)}% ({formatCurrencyEgp(calc.downPaymentAmount, lang)})
                </span>
              </div>
              <input
                type="range"
                min={FINANCE_CONFIG.minDownPaymentPct}
                max={FINANCE_CONFIG.maxDownPaymentPct}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                aria-label={t.packages.calculator.downPayment}
                className="w-full gold-slider"
              />
            </div>

            {/* Duration Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-ui text-[var(--text-secondary)]">
                  {t.packages.calculator.duration}
                </span>
                <span className="font-ui font-semibold text-[#C8A464] tabular-nums">
                  {formatNumber(months, lang)} {t.packages.calculator.monthsUnit} (
                  {formatNumber(Number((months / 12).toFixed(1)), lang)} {t.packages.calculator.yearsUnit})
                </span>
              </div>
              <input
                type="range"
                min={FINANCE_CONFIG.minMonths}
                max={FINANCE_CONFIG.maxMonths}
                step={12}
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                aria-label={t.packages.calculator.duration}
                className="w-full gold-slider"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 rounded-xl bg-[#191B1F] text-[#F6F2E9] border border-[#C8A464]/50">
            <div className="space-y-6">
              <div className="space-y-1 border-b border-[#C8A464]/25 pb-5">
                <p className="text-xs font-ui uppercase tracking-[0.16em] text-[#C8A464]">
                  {t.packages.calculator.financedAmount}
                </p>
                <p className="font-ui text-xl font-medium tabular-nums">
                  {formatCurrencyEgp(calc.principal, lang)}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-ui uppercase tracking-[0.16em] text-[#C8A464]">
                  {t.packages.calculator.monthlyResult}
                </p>
                <p className="font-display text-4xl sm:text-5xl font-semibold text-[#F6F2E9] tabular-nums transition-all duration-300">
                  {formatCurrencyEgp(calc.monthlyInstallment, lang)}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-8 border-t border-[#C8A464]/25 mt-8">
              <p className="text-xs font-ui font-medium text-[#C8A464]">
                {t.packages.calculator.labelNotice}
              </p>
              <p className="text-xs text-[#D4CFC4]/80 leading-relaxed">
                {t.packages.calculator.rateAssumption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gold-Line Timeline */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="space-y-2 mb-14 max-w-2xl">
          <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
            {t.packages.timeline.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
            {t.packages.timeline.title}
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 inset-x-10 h-[1px] bg-[#C8A464]/45"
          />
          {t.packages.timeline.steps.map((s) => (
            <div key={s.step} className="relative space-y-3 pt-1">
              <div className="w-12 h-12 rounded-full bg-[var(--surface-canvas)] border border-[#C8A464] flex items-center justify-center font-ui text-sm font-semibold text-[#C8A464] tabular-nums relative z-10">
                {s.step}
              </div>
              <h3 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                {s.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-20 px-6 sm:px-10 max-w-4xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)] mb-8">
          {t.packages.faqTitle}
        </h2>
        <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {t.packages.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-start font-ui text-base font-medium text-[var(--text-primary)] hover:text-[#C8A464]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C8A464] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final Burgundy CTA */}
      <section className="bg-[#4A1525] text-[#F6F2E9] py-20 px-6 sm:px-10 border-t border-[#C8A464]/45 mt-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-medium">
            {t.packages.ctaTitle}
          </h2>
          <Link
            to="/book?type=consultation"
            className="min-h-[52px] px-8 py-3.5 inline-flex items-center gap-2.5 rounded-[10px] bg-[#F6F2E9] text-[#4A1525] font-ui font-semibold text-sm hover:bg-[#C8A464] hover:text-[#1A1C20] transition-colors"
          >
            <span>{t.packages.ctaButton}</span>
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
