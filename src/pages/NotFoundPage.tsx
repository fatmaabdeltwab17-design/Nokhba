import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  const { lang, t } = useLanguage();

  usePageMeta(
    lang === 'ar' ? 'معروض غير موجود | نخبة العاصمة' : '404 — The Empty Exhibit | NOKHBAT ALASEMA',
    t.notFound.subtitle
  );

  return (
    <section className="relative min-h-[88vh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 bg-[#121417] text-[#F6F2E9] overflow-hidden">
      {/* Single dramatic overhead spotlight onto empty exhibition pedestal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[520px]"
        style={{
          background:
            'conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(246, 242, 233, 0.14) 15deg, rgba(200, 164, 100, 0.08) 25deg, transparent 42deg)',
        }}
      />

      {/* Minimalist Architectural Pedestal */}
      <div className="relative z-10 max-w-xl mx-auto space-y-6">
        <div
          aria-hidden="true"
          className="w-64 h-16 mx-auto mb-4 rounded-full border border-[#C8A464]/35 bg-gradient-to-b from-[#23262B] to-[#121417] shadow-2xl"
        />

        <p className="font-ui text-xs tracking-[0.2em] uppercase text-[#C8A464]">
          {t.notFound.eyebrow}
        </p>

        <h1 className="font-display text-4xl sm:text-6xl font-medium">
          {t.notFound.title}
        </h1>

        <p className="text-base text-[#D4CFC4] leading-relaxed">
          {t.notFound.subtitle}
        </p>

        <div className="pt-4">
          <Link
            to="/"
            className="min-h-[52px] px-8 py-3.5 inline-flex items-center justify-center btn-luxury-primary text-sm font-ui font-semibold"
          >
            {t.notFound.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
