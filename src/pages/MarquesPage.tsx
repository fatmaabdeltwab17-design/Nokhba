import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { MARQUES } from '../data/marques';
import { usePageMeta } from '../hooks/usePageMeta';
import { formatNumber } from '../utils/format';

export function MarquesPage() {
  const { lang, dir, t } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  usePageMeta(
    lang === 'ar' ? 'العلامات الفاخرة | نخبة العاصمة' : 'Marques — The Collection | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'اكتشف عشر علامات سيارات عالمية مختارة بعناية في صالة نخبة العاصمة.'
      : 'Browse ten international luxury automotive marques represented at Nokhbat Alasema.'
  );

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-[1440px] mx-auto">
      <div className="max-w-3xl space-y-4 pb-14 border-b border-[var(--border-hairline)]">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.marques.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[var(--text-primary)]">
          {t.marques.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)]">
          {t.marques.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
        {MARQUES.map((marque, idx) => {
          const count = VEHICLES.filter((v) => v.marque === marque.name).length;
          const wordmarkClass =
            marque.wordmarkStyle === 'serif'
              ? 'font-display tracking-[0.1em]'
              : marque.wordmarkStyle === 'geometric'
              ? 'font-ui tracking-[0.22em] uppercase font-semibold'
              : 'font-ui tracking-[0.14em] uppercase font-medium';

          return (
            <article
              key={marque.id}
              className="group p-8 sm:p-10 rounded-xl border border-[var(--border-hairline)] hover:border-[#C8A464]/70 bg-[var(--surface-card)] flex flex-col justify-between gap-8 transition-colors duration-400"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-ui">
                  <span>{marque.origin[lang]}</span>
                  <span className="tabular-nums text-[#C8A464]">
                    {String(idx + 1).padStart(2, '0')} · {formatNumber(count, lang)}
                  </span>
                </div>

                {/* Refined Text Wordmark */}
                <div>
                  <h2
                    className={`text-3xl sm:text-4xl text-[var(--text-primary)] group-hover:text-[#C8A464] transition-colors ${wordmarkClass}`}
                  >
                    {lang === 'ar' ? marque.arabicName : marque.name}
                  </h2>
                  {lang === 'ar' && (
                    <p className="font-display text-sm tracking-[0.18em] uppercase text-[var(--text-muted)] mt-1">
                      {marque.name}
                    </p>
                  )}
                </div>

                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {marque.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <Link
                  to={`/showroom?marque=${encodeURIComponent(marque.name)}`}
                  className="inline-flex items-center gap-2.5 min-h-[44px] text-sm font-ui font-medium text-[#C8A464] hover:text-[var(--text-primary)] transition-colors"
                >
                  <span>{t.marques.exploreLink}</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
