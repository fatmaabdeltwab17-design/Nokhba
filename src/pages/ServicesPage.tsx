import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ExhibitionMedia } from '../components/ExhibitionMedia';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  const { lang, dir, t } = useLanguage();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const zones = t.services.zones;
  const [selectedId, setSelectedId] = useState<string>(zones[0].id);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  usePageMeta(
    lang === 'ar' ? 'الخدمات والمخطط المعماري | نخبة العاصمة' : 'Services — The House | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'استكشف المخطط المعماري لمعرض نخبة العاصمة وأجنحة العرض الخاصة وصالة الضيافة.'
      : 'Explore the architectural floor plan of Nokhbat Alasema including private display suites and VIP lounges.'
  );

  const selectedZone = zones.find((z) => z.id === selectedId) || zones[0];
  const selectedImage = BRAND_IMAGES[selectedZone.slot] || BRAND_IMAGES['lounge'];

  const handleSelectZone = (zoneId: string) => {
    setSelectedId(zoneId);
    if (window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  };

  // Architectural coordinates inside SVG floor plan (viewBox 800 x 500)
  const roomRects: Record<string, { x: number; y: number; w: number; h: number }> = {
    'display-suites': { x: 36, y: 36, w: 340, h: 195 },
    'vip-consultation': { x: 400, y: 36, w: 185, h: 195 },
    'client-lounge': { x: 605, y: 36, w: 160, h: 270 },
    customization: { x: 36, y: 255, w: 260, h: 205 },
    'test-drives': { x: 316, y: 255, w: 269, h: 205 },
    'door-to-door': { x: 605, y: 326, w: 160, h: 134 },
  };

  const zoneDetailsMarkup = (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-xs font-ui tracking-[0.16em] uppercase text-[#C8A464]">
        <span>{t.services.selectedPrompt}</span>
        <span>{selectedZone.code}</span>
      </div>

      <div className="aspect-[3/2] rounded-xl overflow-hidden border border-[var(--border-hairline)]">
        <ExhibitionMedia
          record={selectedImage}
          title={selectedZone.title}
          className="w-full h-full"
        />
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-3xl text-[var(--text-primary)]">
          {selectedZone.title}
        </h2>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {selectedZone.description}
        </p>
      </div>

      <ul className="space-y-2 pt-4 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)]">
        {selectedZone.highlights.map((hl) => (
          <li key={hl} className="flex items-center gap-2.5">
            <span className="text-[#C8A464]" aria-hidden="true">
              ·
            </span>
            <span>{hl}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/book"
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 btn-luxury-primary text-sm font-ui"
      >
        <span>{t.nav.bookVisit}</span>
        <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
      </Link>
    </div>
  );

  return (
    <div className="pt-28 pb-24 px-6 sm:px-10 max-w-[1440px] mx-auto space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.services.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl font-medium text-[var(--text-primary)]">
          {t.services.title}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)]">
          {t.services.subtitle}
        </p>
      </div>

      {/* Interactive Architectural Floor Plan + Desktop Side Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-4 sm:p-8 rounded-xl border border-[#C8A464]/40 bg-[#17191C] text-[#F6F2E9]">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C8A464] pb-4 border-b border-[#C8A464]/20 mb-5">
            <span>NOKHBAT ALASEMA · PAVILION LEVEL 01</span>
            <span>NEW ADMINISTRATIVE CAPITAL</span>
          </div>

          <svg
            viewBox="0 0 800 495"
            className="w-full h-auto"
            role="group"
            aria-label={t.services.title}
          >
            {/* Outer architectural perimeter */}
            <rect
              x="16"
              y="16"
              width="768"
              height="463"
              rx="8"
              fill="#121417"
              stroke="#C8A464"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Central promenade corridor */}
            <line
              x1="36"
              y1="243"
              x2="585"
              y2="243"
              stroke="#C8A464"
              strokeOpacity="0.2"
              strokeDasharray="4 4"
            />

            {zones.map((zone) => {
              const rect = roomRects[zone.id];
              const active = zone.id === selectedId;
              return (
                <g
                  key={zone.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={zone.title}
                  onClick={() => handleSelectZone(zone.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectZone(zone.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={rect.x}
                    y={rect.y}
                    width={rect.w}
                    height={rect.h}
                    rx="6"
                    fill={active ? '#4A1525' : '#1E2126'}
                    fillOpacity={active ? 0.85 : 0.9}
                    stroke={active ? '#C8A464' : '#C8A464'}
                    strokeOpacity={active ? 1 : 0.3}
                    strokeWidth={active ? 1.8 : 1}
                  />
                  <text
                    x={rect.x + rect.w / 2}
                    y={rect.y + rect.h / 2 - 10}
                    textAnchor="middle"
                    fill="#C8A464"
                    fontSize="11"
                    letterSpacing="2"
                  >
                    {zone.code}
                  </text>
                  <text
                    x={rect.x + rect.w / 2}
                    y={rect.y + rect.h / 2 + 14}
                    textAnchor="middle"
                    fill="#F6F2E9"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {zone.title.length > 26 ? `${zone.title.slice(0, 24)}…` : zone.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Desktop Side Panel */}
        <aside className="hidden lg:block lg:col-span-5 p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)]">
          {zoneDetailsMarkup}
        </aside>
      </div>

      {/* Plain Accessible Directory Fallback List */}
      <section className="pt-8 border-t border-[var(--border-hairline)] space-y-6">
        <h2 className="font-display text-2xl sm:text-3xl text-[var(--text-primary)]">
          {t.services.fallbackHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {zones.map((zone) => {
            const active = zone.id === selectedId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleSelectZone(zone.id)}
                className={`text-start p-6 rounded-xl border transition-colors ${
                  active
                    ? 'border-[#C8A464] bg-[#4A1525]/10 dark:bg-[#4A1525]/35'
                    : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:border-[#C8A464]/60'
                }`}
              >
                <span className="text-xs font-ui tracking-[0.16em] uppercase text-[#C8A464]">
                  {zone.code}
                </span>
                <h3 className="font-display text-2xl text-[var(--text-primary)] mt-1">
                  {zone.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-2">{zone.short}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Mobile Bottom Sheet */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedZone.title}
          className="lg:hidden fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-end"
        >
          <div className="w-full max-h-[85vh] overflow-y-auto bg-[var(--surface-canvas)] border-t border-[#C8A464]/50 rounded-t-2xl p-6 space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label={t.nav.menuClose}
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {zoneDetailsMarkup}
          </div>
        </div>
      )}
    </div>
  );
}
