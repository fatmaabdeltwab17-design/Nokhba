import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { VehiclePlacardCard } from '../components/VehiclePlacardCard';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { MARQUES } from '../data/marques';
import { usePageMeta } from '../hooks/usePageMeta';
import type { BodyType, EasyDriveFeature, FuelType, TransmissionType } from '../types';
import { formatCurrencyEgp, formatNumber } from '../utils/format';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'year-desc';

const MAX_PRICE_CEILING = 17000000;
const MIN_PRICE_FLOOR = 3500000;

export function ShowroomPage() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  usePageMeta(
    lang === 'ar' ? 'صالة العرض | نخبة العاصمة' : 'Showroom — The Gallery Wall | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'تصفح مجموعة السيارات المختارة في نخبة العاصمة مع فلاتر العلامة التجارية والهيكل والقيادة الميسرة.'
      : 'Explore twelve curated luxury exhibits across ten international marques with refined filtering and sorting.'
  );

  const [selectedMarque, setSelectedMarque] = useState<string>(
    () => searchParams.get('marque') || 'all'
  );
  const [selectedBody, setSelectedBody] = useState<'all' | BodyType>('all');
  const [selectedYear, setSelectedYear] = useState<'all' | '2026' | '2027'>('all');
  const [selectedFuel, setSelectedFuel] = useState<'all' | FuelType>('all');
  const [selectedTransmission, setSelectedTransmission] = useState<'all' | TransmissionType>('all');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_CEILING);
  const [easyDriveSelected, setEasyDriveSelected] = useState<EasyDriveFeature[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  // Sync URL ?marque=... if user navigates from Marques page
  useEffect(() => {
    const param = searchParams.get('marque');
    if (param) {
      setSelectedMarque(param);
    }
  }, [searchParams]);

  const handleMarqueChange = (value: string) => {
    setSelectedMarque(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'all') {
      next.delete('marque');
    } else {
      next.set('marque', value);
    }
    setSearchParams(next, { replace: true });
  };

  const toggleEasyDrive = (feature: EasyDriveFeature) => {
    setEasyDriveSelected((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const resetFilters = () => {
    setSelectedMarque('all');
    setSelectedBody('all');
    setSelectedYear('all');
    setSelectedFuel('all');
    setSelectedTransmission('all');
    setMaxPrice(MAX_PRICE_CEILING);
    setEasyDriveSelected([]);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredVehicles = useMemo(() => {
    const list = VEHICLES.filter((car) => {
      if (selectedMarque !== 'all' && car.marque !== selectedMarque) return false;
      if (selectedBody !== 'all' && car.bodyType !== selectedBody) return false;
      if (selectedYear !== 'all' && String(car.year) !== selectedYear) return false;
      if (selectedFuel !== 'all' && car.specs.fuelType !== selectedFuel) return false;
      if (selectedTransmission !== 'all' && car.specs.transmissionType !== selectedTransmission)
        return false;
      if (car.priceEgp > maxPrice) return false;
      if (
        easyDriveSelected.length > 0 &&
        !easyDriveSelected.every((feat) => car.easyDriveFeatures.includes(feat))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceEgp - b.priceEgp);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceEgp - a.priceEgp);
    }
    if (sortBy === 'year-desc') {
      return [...list].sort((a, b) => b.year - a.year || b.priceEgp - a.priceEgp);
    }
    return list;
  }, [
    selectedMarque,
    selectedBody,
    selectedYear,
    selectedFuel,
    selectedTransmission,
    maxPrice,
    easyDriveSelected,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedMarque !== 'all' ||
    selectedBody !== 'all' ||
    selectedYear !== 'all' ||
    selectedFuel !== 'all' ||
    selectedTransmission !== 'all' ||
    maxPrice < MAX_PRICE_CEILING ||
    easyDriveSelected.length > 0;

  const filterControls = (
    <div className="space-y-5">
      {/* Primary Dropdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.marque}</span>
          <select
            value={selectedMarque}
            onChange={(e) => handleMarqueChange(e.target.value)}
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{t.showroom.filters.allMarques}</option>
            {MARQUES.map((m) => (
              <option key={m.id} value={m.name}>
                {lang === 'ar' ? `${m.arabicName} · ${m.name}` : m.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.bodyType}</span>
          <select
            value={selectedBody}
            onChange={(e) => setSelectedBody(e.target.value as 'all' | BodyType)}
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{t.showroom.filters.allBodies}</option>
            {(['Sedan', 'SUV', 'Coupe', 'Hatchback'] as BodyType[]).map((body) => (
              <option key={body} value={body}>
                {t.showroom.bodyTypes[body]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.year}</span>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value as 'all' | '2026' | '2027')}
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{t.showroom.filters.allYears}</option>
            <option value="2027">{formatNumber(2027, lang)}</option>
            <option value="2026">{formatNumber(2026, lang)}</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.fuel}</span>
          <select
            value={selectedFuel}
            onChange={(e) => setSelectedFuel(e.target.value as 'all' | FuelType)}
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{t.showroom.filters.allFuels}</option>
            {(['Petrol', 'Hybrid', 'Electric'] as FuelType[]).map((fuel) => (
              <option key={fuel} value={fuel}>
                {t.showroom.fuelTypes[fuel]}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.transmission}</span>
          <select
            value={selectedTransmission}
            onChange={(e) =>
              setSelectedTransmission(e.target.value as 'all' | TransmissionType)
            }
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="all">{t.showroom.filters.allTransmissions}</option>
            {(['Automatic', 'Dual-Clutch', 'Single-Speed EV'] as TransmissionType[]).map(
              (tr) => (
                <option key={tr} value={tr}>
                  {t.showroom.transmissionTypes[tr]}
                </option>
              )
            )}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-xs">
          <span className="text-[var(--text-muted)] font-ui">{t.showroom.filters.sort}</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="min-h-[46px] px-3 rounded-lg bg-[var(--surface-card)] border border-[var(--border-hairline)] text-sm text-[var(--text-primary)]"
          >
            <option value="featured">{t.showroom.filters.sortFeatured}</option>
            <option value="price-asc">{t.showroom.filters.sortPriceAsc}</option>
            <option value="price-desc">{t.showroom.filters.sortPriceDesc}</option>
            <option value="year-desc">{t.showroom.filters.sortYearDesc}</option>
          </select>
        </label>
      </div>

      {/* Price Slider + Easy-Drive Filter Buttons + Reset */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pt-3 border-t border-[var(--border-hairline)]">
        <div className="flex-1 max-w-md space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)] font-ui">
              {t.showroom.filters.maxPrice}
            </span>
            <span className="font-ui font-semibold text-[#C8A464] tabular-nums">
              {formatCurrencyEgp(maxPrice, lang)}
            </span>
          </div>
          <input
            type="range"
            min={MIN_PRICE_FLOOR}
            max={MAX_PRICE_CEILING}
            step={250000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            aria-label={t.showroom.filters.maxPrice}
            className="w-full gold-slider"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs text-[var(--text-muted)] font-ui me-1">
            {t.showroom.filters.easyDrive}:
          </span>
          {(
            [
              { id: 'auto-park', label: t.showroom.filters.autoPark },
              { id: 'voice-commands', label: t.showroom.filters.voiceCommands },
              { id: 'adaptive-controls', label: t.showroom.filters.adaptiveControls },
            ] as Array<{ id: EasyDriveFeature; label: string }>
          ).map((feat) => {
            const active = easyDriveSelected.includes(feat.id);
            return (
              <button
                key={feat.id}
                type="button"
                onClick={() => toggleEasyDrive(feat.id)}
                aria-pressed={active}
                className={`min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs font-ui border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#4A1525] text-[#F6F2E9] border-[#C8A464]'
                    : 'bg-transparent text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[#C8A464]/65'
                }`}
              >
                {feat.label}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs font-ui text-[#C8A464] border border-[#C8A464]/45 hover:bg-[#C8A464]/10 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.showroom.filters.reset}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-24">
      {/* Page Header */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pb-10 space-y-4">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.showroom.eyebrow}
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display text-4xl sm:text-6xl font-medium text-[var(--text-primary)]">
              {t.showroom.title}
            </h1>
            <p className="text-base text-[var(--text-secondary)]">
              {t.showroom.subtitle}
            </p>
          </div>
          <p className="text-sm font-ui text-[#C8A464] tabular-nums shrink-0">
            {t.showroom.resultsCount.replace('{count}', formatNumber(filteredVehicles.length, lang))}
          </p>
        </div>

        {/* Illustrative Data Transparency Notice */}
        <p className="text-xs text-[var(--text-muted)] border-y border-[var(--border-hairline)] py-3">
          {t.showroom.illustrativeBanner}
        </p>
      </section>

      {/* Desktop Sticky Filtering Toolbar */}
      <section className="hidden lg:block sticky top-20 z-30 bg-[var(--surface-glass)] backdrop-blur-md border-y border-[var(--border-hairline)] py-5 px-10">
        <div className="max-w-[1440px] mx-auto">{filterControls}</div>
      </section>

      {/* Mobile Filter Trigger Bar */}
      <div className="lg:hidden sticky top-20 z-30 bg-[var(--surface-glass)] backdrop-blur-md border-y border-[var(--border-hairline)] px-6 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="min-h-[48px] px-4 py-2 rounded-lg border border-[#C8A464]/50 text-sm font-ui inline-flex items-center gap-2 text-[var(--text-primary)]"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#C8A464]" />
          <span>{t.showroom.filters.mobileOpen}</span>
        </button>

        <span className="text-xs font-ui text-[#C8A464] tabular-nums">
          {t.showroom.resultsCount.replace('{count}', formatNumber(filteredVehicles.length, lang))}
        </span>
      </div>

      {/* Mobile Bottom-Sheet Filter Drawer */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.showroom.filters.mobileOpen}
          className="lg:hidden fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-end"
        >
          <div className="w-full max-h-[86vh] overflow-y-auto bg-[var(--surface-canvas)] border-t border-[#C8A464]/50 rounded-t-2xl p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
              <h2 className="font-display text-2xl text-[var(--text-primary)]">
                {t.showroom.filters.mobileOpen}
              </h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label={t.nav.menuClose}
                className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {filterControls}

            <button
              type="button"
              onClick={() => setMobileSheetOpen(false)}
              className="w-full min-h-[52px] btn-luxury-primary text-sm font-ui font-semibold"
            >
              {t.showroom.filters.mobileApply} ({formatNumber(filteredVehicles.length, lang)})
            </button>
          </div>
        </div>
      )}

      {/* Gallery Grid (3-col staggered desktop, 2-col tablet, 1-col mobile) */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pt-12 sm:pt-16">
        {filteredVehicles.length === 0 ? (
          <div className="py-20 text-center max-w-lg mx-auto space-y-5 border border-[var(--border-hairline)] rounded-xl p-10 bg-[var(--surface-card)]">
            <h2 className="font-display text-3xl text-[var(--text-primary)]">
              {t.showroom.empty.title}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {t.showroom.empty.subtitle}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[48px] px-6 py-3 btn-luxury-primary text-sm font-ui"
            >
              {t.showroom.empty.action}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:pb-12">
            {filteredVehicles.map((vehicle, idx) => (
              <div
                key={vehicle.id}
                className={idx % 3 === 1 ? 'lg:translate-y-8 transition-transform duration-500' : ''}
              >
                <VehiclePlacardCard vehicle={vehicle} className="h-full" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
