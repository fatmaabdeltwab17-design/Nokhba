import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Car,
  Check,
  Compass,
  Cpu,
  Gauge,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { ExhibitionMedia } from '../components/ExhibitionMedia';
import { useLanguage } from '../context/LanguageContext';
import { getVehicleMainImage } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  type BodyPreference,
  type BudgetPreference,
  type ConciergePreferences,
  type PriorityPreference,
  type UsagePreference,
  recommendVehicles,
} from '../utils/concierge';
import { formatCurrencyEgp, formatNumber } from '../utils/format';

const TOTAL_STEPS = 4;

const INITIAL_PREFERENCES: ConciergePreferences = {
  budget: '5m-12.5m',
  bodyType: 'any',
  usage: 'personal',
  priorities: ['luxury'],
};

export function ConciergePage() {
  const { lang, dir, t } = useLanguage();
  const [step, setStep] = useState<number>(1);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [prefs, setPrefs] = useState<ConciergePreferences>(INITIAL_PREFERENCES);

  usePageMeta(
    `${t.nav.concierge} | ${t.brand.name}`,
    t.concierge.subtitle
  );

  const ForwardIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  const result = useMemo(() => recommendVehicles(prefs), [prefs]);

  const progressPercent = showResults ? 100 : Math.round((step / TOTAL_STEPS) * 100);

  const stepHeaders = [
    { num: 1, label: t.concierge.steps.budget.short },
    { num: 2, label: t.concierge.steps.bodyType.short },
    { num: 3, label: t.concierge.steps.usage.short },
    { num: 4, label: t.concierge.steps.priorities.short },
  ];

  const handlePriorityToggle = (priorityId: PriorityPreference) => {
    setPrefs((prev) => {
      const exists = prev.priorities.includes(priorityId);
      if (exists) {
        if (prev.priorities.length === 1) return prev;
        return { ...prev, priorities: prev.priorities.filter((p) => p !== priorityId) };
      }
      if (prev.priorities.length >= 2) {
        return { ...prev, priorities: [prev.priorities[1], priorityId] };
      }
      return { ...prev, priorities: [...prev.priorities, priorityId] };
    });
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowResults(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (showResults) {
      setShowResults(false);
      setStep(TOTAL_STEPS);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (step > 1) {
      setStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestart = () => {
    setPrefs(INITIAL_PREFERENCES);
    setStep(1);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const budgetOptionIcon = (id: string) => {
    switch (id) {
      case 'flexible':
        return Compass;
      default:
        return Wallet;
    }
  };

  const usageOptionIcon = (id: string) => {
    switch (id) {
      case 'family':
        return Users;
      case 'business':
        return Briefcase;
      default:
        return Compass;
    }
  };

  const priorityOptionIcon = (id: string) => {
    switch (id) {
      case 'performance':
        return Gauge;
      case 'comfort':
        return Sparkles;
      case 'technology':
        return Cpu;
      case 'value':
        return Wallet;
      default:
        return Award;
    }
  };

  const selectedBudgetLabel =
    t.concierge.steps.budget.options.find((o) => o.id === prefs.budget)?.title ?? '';
  const selectedBodyLabel =
    t.concierge.steps.bodyType.options.find((o) => o.id === prefs.bodyType)?.title ?? '';
  const selectedUsageLabel =
    t.concierge.steps.usage.options.find((o) => o.id === prefs.usage)?.title ?? '';
  const selectedPriorityLabels = prefs.priorities
    .map((pid) => t.concierge.steps.priorities.options.find((o) => o.id === pid)?.title)
    .filter(Boolean)
    .join(' & ');

  return (
    <div className="bg-[var(--surface-canvas)] pb-24">
      {/* ===================================================================
          DARK ARCHITECTURAL CONCIERGE HEADER
         =================================================================== */}
      <section className="relative bg-[#131518] text-[#F6F2E9] pt-32 pb-16 border-b border-[#C8A464]/30 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 15%, rgba(200, 164, 100, 0.10), transparent 72%), radial-gradient(ellipse 50% 45% at 80% 80%, rgba(74, 21, 37, 0.22), transparent 70%)',
          }}
        />
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-ui uppercase tracking-[0.22em] text-[#C8A464]">
              {t.concierge.eyebrow}
            </p>
            {!showResults && (
              <span className="text-xs font-ui tracking-wider uppercase text-[#D4CFC4] tabular-nums">
                {t.concierge.stepCounter
                  .replace('{current}', formatNumber(step, lang))
                  .replace('{total}', formatNumber(TOTAL_STEPS, lang))}
              </span>
            )}
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
              {showResults ? t.concierge.results.title : t.concierge.title}
            </h1>
            <p className="text-base sm:text-lg text-[#D4CFC4] leading-relaxed">
              {showResults ? t.concierge.results.subtitle : t.concierge.subtitle}
            </p>
          </div>

          {/* Architectural Progress Rail */}
          <div className="pt-4 space-y-4">
            <div className="h-[2px] w-full bg-[#C8A464]/20 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#C8A464] transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-3 pt-1">
              {stepHeaders.map((item) => {
                const isActive = !showResults && step === item.num;
                const isDone = showResults || step > item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => {
                      setShowResults(false);
                      setStep(item.num);
                    }}
                    className={`text-start py-2 px-1 transition-colors border-b-2 ${
                      isActive
                        ? 'border-[#C8A464] text-[#F6F2E9]'
                        : isDone
                        ? 'border-[#C8A464]/45 text-[#C8A464]'
                        : 'border-transparent text-[#D4CFC4]/55 hover:text-[#D4CFC4]'
                    }`}
                  >
                    <span className="block text-[11px] font-ui tabular-nums opacity-75">
                      0{formatNumber(item.num, lang)}
                    </span>
                    <span className="block text-xs sm:text-sm font-ui font-medium truncate mt-0.5">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          INTERACTIVE CONSULTATION STAGE OR TOP 3 RECOMMENDATIONS
         =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-12 sm:pt-16">
        {!showResults ? (
          <div
            key={step}
            className="reveal-section max-w-5xl mx-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-10 lg:p-12 space-y-10"
            style={{ boxShadow: 'var(--shadow-architectural)' }}
          >
            {/* Step 1: Budget */}
            {step === 1 && (
              <div className="space-y-8">
                <div className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
                  <p className="text-xs font-ui uppercase tracking-[0.18em] text-[#C8A464] tabular-nums">
                    01 · {t.concierge.steps.budget.short}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
                    {t.concierge.steps.budget.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    {t.concierge.steps.budget.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {t.concierge.steps.budget.options.map((opt) => {
                    const active = prefs.budget === opt.id;
                    const Icon = budgetOptionIcon(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setPrefs((prev) => ({ ...prev, budget: opt.id as BudgetPreference }))
                        }
                        aria-pressed={active}
                        className={`text-start p-6 rounded-xl border transition-all duration-300 flex items-start justify-between gap-4 min-h-[124px] ${
                          active
                            ? 'border-[#C8A464] bg-[#4A1525] text-[#F6F2E9]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 text-[var(--text-primary)] hover:border-[#C8A464]/60'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className={`w-4 h-4 shrink-0 ${
                                active ? 'text-[#C8A464]' : 'text-[#C8A464]'
                              }`}
                            />
                            <span className="font-display text-xl sm:text-2xl font-medium">
                              {opt.title}
                            </span>
                          </div>
                          <p
                            className={`text-sm leading-relaxed ${
                              active ? 'text-[#D4CFC4]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.detail}
                          </p>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 ${
                            active
                              ? 'border-[#C8A464] bg-[#C8A464] text-[#1A1C20]'
                              : 'border-[#C8A464]/35'
                          }`}
                        >
                          {active && <Check className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Body Type */}
            {step === 2 && (
              <div className="space-y-8">
                <div className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
                  <p className="text-xs font-ui uppercase tracking-[0.18em] text-[#C8A464] tabular-nums">
                    02 · {t.concierge.steps.bodyType.short}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
                    {t.concierge.steps.bodyType.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    {t.concierge.steps.bodyType.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {t.concierge.steps.bodyType.options.map((opt) => {
                    const active = prefs.bodyType === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setPrefs((prev) => ({ ...prev, bodyType: opt.id as BodyPreference }))
                        }
                        aria-pressed={active}
                        className={`text-start p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-4 min-h-[144px] ${
                          active
                            ? 'border-[#C8A464] bg-[#4A1525] text-[#F6F2E9]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 text-[var(--text-primary)] hover:border-[#C8A464]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <Car className="w-5 h-5 text-[#C8A464] shrink-0 mt-0.5" />
                          <span
                            className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                              active
                                ? 'border-[#C8A464] bg-[#C8A464] text-[#1A1C20]'
                                : 'border-[#C8A464]/35'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <span className="block font-display text-2xl font-medium">
                            {opt.title}
                          </span>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              active ? 'text-[#D4CFC4]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Main Usage */}
            {step === 3 && (
              <div className="space-y-8">
                <div className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
                  <p className="text-xs font-ui uppercase tracking-[0.18em] text-[#C8A464] tabular-nums">
                    03 · {t.concierge.steps.usage.short}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
                    {t.concierge.steps.usage.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    {t.concierge.steps.usage.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {t.concierge.steps.usage.options.map((opt) => {
                    const active = prefs.usage === opt.id;
                    const Icon = usageOptionIcon(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setPrefs((prev) => ({ ...prev, usage: opt.id as UsagePreference }))
                        }
                        aria-pressed={active}
                        className={`text-start p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-6 min-h-[180px] ${
                          active
                            ? 'border-[#C8A464] bg-[#4A1525] text-[#F6F2E9]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 text-[var(--text-primary)] hover:border-[#C8A464]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <Icon className="w-5 h-5 text-[#C8A464] shrink-0" />
                          <span
                            className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                              active
                                ? 'border-[#C8A464] bg-[#C8A464] text-[#1A1C20]'
                                : 'border-[#C8A464]/35'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                        <div className="space-y-2">
                          <span className="block font-display text-2xl font-medium">
                            {opt.title}
                          </span>
                          <p
                            className={`text-sm leading-relaxed ${
                              active ? 'text-[#D4CFC4]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Priorities */}
            {step === 4 && (
              <div className="space-y-8">
                <div className="space-y-3 border-b border-[var(--border-hairline)] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-ui uppercase tracking-[0.18em] text-[#C8A464] tabular-nums">
                      04 · {t.concierge.steps.priorities.short}
                    </p>
                    <span className="text-xs font-ui text-[var(--text-muted)]">
                      {t.concierge.multiHint}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
                    {t.concierge.steps.priorities.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)]">
                    {t.concierge.steps.priorities.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {t.concierge.steps.priorities.options.map((opt) => {
                    const active = prefs.priorities.includes(opt.id as PriorityPreference);
                    const Icon = priorityOptionIcon(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handlePriorityToggle(opt.id as PriorityPreference)}
                        aria-pressed={active}
                        className={`text-start p-6 rounded-xl border transition-all duration-300 flex flex-col justify-between gap-5 min-h-[156px] ${
                          active
                            ? 'border-[#C8A464] bg-[#4A1525] text-[#F6F2E9]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-subtle)]/55 text-[var(--text-primary)] hover:border-[#C8A464]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <Icon className="w-5 h-5 text-[#C8A464] shrink-0" />
                          <span
                            className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${
                              active
                                ? 'border-[#C8A464] bg-[#C8A464] text-[#1A1C20]'
                                : 'border-[#C8A464]/35'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5" />}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <span className="block font-display text-2xl font-medium">
                            {opt.title}
                          </span>
                          <p
                            className={`text-xs sm:text-sm leading-relaxed ${
                              active ? 'text-[#D4CFC4]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.detail}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Navigation Action Bar */}
            <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className={`min-h-[48px] px-6 py-2.5 inline-flex items-center justify-center gap-2 text-sm font-ui font-medium rounded-[10px] border transition-colors whitespace-nowrap ${
                  step === 1
                    ? 'opacity-40 cursor-not-allowed border-[var(--border-hairline)] text-[var(--text-muted)]'
                    : 'btn-luxury-secondary'
                }`}
              >
                <BackIcon className="w-4 h-4 text-[#C8A464]" />
                <span>{t.concierge.back}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="min-h-[48px] px-8 py-2.5 inline-flex items-center justify-center gap-2.5 text-sm font-ui font-semibold btn-luxury-primary whitespace-nowrap"
              >
                <span>
                  {step === TOTAL_STEPS ? t.concierge.seeResults : t.concierge.next}
                </span>
                <ForwardIcon className="w-4 h-4 text-[#C8A464]" />
              </button>
            </div>
          </div>
        ) : (
          <div className="reveal-section space-y-10">
            {/* Selected Profile Summary & Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
              <div className="space-y-2">
                <p className="text-xs font-ui uppercase tracking-[0.18em] text-[#C8A464]">
                  {t.concierge.results.eyebrow}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[var(--text-secondary)]">
                  <span>{selectedBudgetLabel}</span>
                  <span aria-hidden="true" className="text-[#C8A464]">·</span>
                  <span>{selectedBodyLabel}</span>
                  <span aria-hidden="true" className="text-[#C8A464]">·</span>
                  <span>{selectedUsageLabel}</span>
                  <span aria-hidden="true" className="text-[#C8A464]">·</span>
                  <span className="text-[var(--text-primary)] font-medium">
                    {selectedPriorityLabels}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleBack}
                  className="min-h-[48px] px-5 py-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-ui font-medium btn-luxury-secondary whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#C8A464]" />
                  <span>{t.concierge.refine}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="min-h-[48px] px-5 py-2.5 inline-flex items-center gap-2 text-xs sm:text-sm font-ui font-medium btn-luxury-secondary whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 text-[#C8A464]" />
                  <span>{t.concierge.restart}</span>
                </button>
              </div>
            </div>

            {/* Honest Notice when exact matches are partial or closest alternatives are shown */}
            {result.notice && (
              <div className="rounded-xl border border-[#C8A464]/45 bg-[var(--surface-card)] px-6 py-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                {result.notice[lang]}
              </div>
            )}

            {/* Top 3 Ranked Recommendations Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {result.recommendations.map((rec) => {
                const { vehicle } = rec;
                const mainImage = getVehicleMainImage(vehicle.id);
                return (
                  <article
                    key={vehicle.id}
                    className={`flex flex-col rounded-xl overflow-hidden border bg-[var(--surface-card)] transition-all duration-500 ${
                      rec.rank === 1
                        ? 'border-[#C8A464]/75'
                        : 'border-[var(--border-hairline)] hover:border-[#C8A464]/55'
                    }`}
                    style={{ boxShadow: 'var(--shadow-architectural)' }}
                  >
                    {/* Unboxed Editorial Rank Header */}
                    <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-3 bg-[var(--surface-subtle)]/45">
                      <span className="text-xs font-ui uppercase tracking-wider text-[#C8A464] font-semibold">
                        {t.concierge.results.rankLabels[rec.rank]}
                      </span>
                      <span className="text-xs font-ui text-[var(--text-secondary)] tabular-nums">
                        {formatNumber(rec.matchPercentage, lang)}% {t.concierge.results.matchLabel}
                      </span>
                    </div>

                    {/* Existing Vehicle Studio Photograph */}
                    <Link
                      to={`/showroom/${vehicle.id}`}
                      className="block relative aspect-[16/10] overflow-hidden bg-[#141619] group"
                      aria-label={vehicle.model[lang]}
                    >
                      <ExhibitionMedia
                        record={mainImage}
                        bodyType={vehicle.bodyType}
                        paintHex={vehicle.specs.exteriorColorHex}
                        title={vehicle.model[lang]}
                        className="w-full h-full"
                        imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        priority
                      />
                    </Link>

                    {/* Details, Specs, Rationale & Actions */}
                    <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 gap-6">
                      <div className="space-y-5">
                        {/* Unboxed Marque & Status Metadata */}
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">
                            <span className="text-[#C8A464] font-medium">{vehicle.marque}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{formatNumber(vehicle.year, lang)}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {rec.exactMatch
                                ? t.concierge.results.exactBadge
                                : t.concierge.results.closestBadge}
                            </span>
                          </div>
                          <h2 className="font-display text-2xl sm:text-[26px] font-medium leading-snug text-[var(--text-primary)]">
                            <Link
                              to={`/showroom/${vehicle.id}`}
                              className="hover:text-[#C8A464] transition-colors"
                            >
                              {vehicle.model[lang]}
                            </Link>
                          </h2>
                          <p className="font-ui text-xl font-semibold text-[var(--text-primary)] tabular-nums pt-1">
                            {formatCurrencyEgp(vehicle.priceEgp, lang)}
                          </p>
                        </div>

                        {/* Key Specifications */}
                        <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] text-xs">
                          <div className="py-2.5 flex items-center justify-between gap-3">
                            <dt className="text-[var(--text-muted)] uppercase tracking-wider">
                              {t.vehicleDetail.specLabels.engine}
                            </dt>
                            <dd className="text-[var(--text-primary)] font-medium text-end">
                              {vehicle.specs.engine[lang]}
                            </dd>
                          </div>
                          <div className="py-2.5 flex items-center justify-between gap-3">
                            <dt className="text-[var(--text-muted)] uppercase tracking-wider">
                              {t.vehicleDetail.specLabels.horsepower}
                            </dt>
                            <dd className="text-[var(--text-primary)] font-medium tabular-nums">
                              {formatNumber(vehicle.specs.horsepower, lang)}{' '}
                              {t.showroom.card.horsepowerUnit}
                            </dd>
                          </div>
                          <div className="py-2.5 flex items-center justify-between gap-3">
                            <dt className="text-[var(--text-muted)] uppercase tracking-wider">
                              {t.vehicleDetail.specLabels.fuel}
                            </dt>
                            <dd className="text-[var(--text-primary)] font-medium">
                              {vehicle.specs.fuel[lang]}
                            </dd>
                          </div>
                        </dl>

                        {/* Match Rationale */}
                        <div className="space-y-2.5">
                          <p className="text-xs font-ui uppercase tracking-wider text-[#C8A464]">
                            {t.concierge.results.reasonsTitle}
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {rec.reasons[lang].map((reason) => (
                              <li key={reason} className="flex items-start gap-2">
                                <span className="text-[#C8A464] shrink-0" aria-hidden="true">
                                  ·
                                </span>
                                <span>{reason}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Card Action Links */}
                      <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-2.5">
                        <Link
                          to={`/showroom/${vehicle.id}`}
                          className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 btn-luxury-primary text-sm font-ui font-semibold whitespace-nowrap"
                        >
                          <span>{t.concierge.results.viewDetails}</span>
                          <ForwardIcon className="w-4 h-4 text-[#C8A464]" />
                        </Link>
                        <Link
                          to={`/book?vehicle=${vehicle.id}`}
                          className="w-full min-h-[44px] inline-flex items-center justify-center btn-luxury-secondary text-xs font-ui font-medium whitespace-nowrap"
                        >
                          {t.concierge.results.bookPrivateViewing}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Browse Showroom Action */}
            <div className="pt-4 flex justify-center">
              <Link
                to="/showroom"
                className="min-h-[48px] px-8 py-3 inline-flex items-center gap-2.5 btn-luxury-secondary text-sm font-ui font-medium"
              >
                <span>{t.concierge.results.exploreAll}</span>
                <ForwardIcon className="w-4 h-4 text-[#C8A464]" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
