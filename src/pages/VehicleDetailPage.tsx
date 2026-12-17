import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import { ExhibitionMedia } from '../components/ExhibitionMedia';
import { VehiclePlacardCard } from '../components/VehiclePlacardCard';
import { WHATSAPP_URL } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { ANGLE_META, getVehicleGallery } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';
import { calculateMonthlyInstallment } from '../utils/finance';
import { formatCurrencyEgp, formatMileage, formatNumber } from '../utils/format';

export function VehicleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang, dir, t } = useLanguage();
  const vehicle = VEHICLES.find((v) => v.id === id);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'safety' | 'comfort' | 'smartAssist' | 'exterior'>(
    'safety'
  );
  const touchStartX = useRef<number | null>(null);

  const gallery = vehicle ? getVehicleGallery(vehicle.id) : [];
  const hasMultiplePhotos = gallery.length > 1;

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen && !hasMultiplePhotos) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowRight' && hasMultiplePhotos) {
        setActiveIndex((prev) =>
          (prev + (dir === 'rtl' ? -1 : 1) + gallery.length) % gallery.length
        );
      } else if (e.key === 'ArrowLeft' && hasMultiplePhotos) {
        setActiveIndex((prev) =>
          (prev + (dir === 'rtl' ? 1 : -1) + gallery.length) % gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, hasMultiplePhotos, gallery.length, dir]);

  usePageMeta(
    vehicle
      ? `${vehicle.model[lang]} | ${lang === 'ar' ? 'نخبة العاصمة' : 'NOKHBAT ALASEMA'}`
      : t.notFound.title,
    vehicle ? vehicle.shortDescription[lang] : t.notFound.subtitle
  );

  if (!vehicle) {
    return (
      <div className="min-h-[82vh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 bg-[#15171A] text-[#F6F2E9]">
        <p className="text-xs tracking-[0.2em] uppercase text-[#C8A464] mb-4">
          {t.notFound.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl mb-4">{t.notFound.title}</h1>
        <p className="text-sm text-[#D4CFC4] max-w-md mb-8">{t.notFound.subtitle}</p>
        <Link
          to="/showroom"
          className="min-h-[48px] px-7 py-3 btn-luxury-primary text-sm font-ui inline-flex items-center"
        >
          {t.vehicleDetail.backToShowroom}
        </Link>
      </div>
    );
  }

  const currentRecord = gallery[activeIndex] || gallery[0];
  const ArrowBackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const installment = calculateMonthlyInstallment(vehicle.priceEgp, 30, 60);

  const similarVehicles = VEHICLES.filter(
    (v) => v.id !== vehicle.id && (v.bodyType === vehicle.bodyType || v.marque === vehicle.marque)
  )
    .concat(VEHICLES.filter((v) => v.id !== vehicle.id))
    .filter((v, idx, arr) => arr.findIndex((x) => x.id === v.id) === idx)
    .slice(0, 3);

  const goGallery = (delta: number) => {
    if (!hasMultiplePhotos) return;
    setActiveIndex((prev) => (prev + delta + gallery.length) % gallery.length);
  };

  const whatsappInquiryUrl = `${WHATSAPP_URL}?text=${encodeURIComponent(
    lang === 'ar'
      ? `مرحباً نخبة العاصمة، أود الاستفسار عن ${vehicle.model.ar} (${vehicle.year}).`
      : `Hello Nokhbat Alasema, I would like to inquire about the ${vehicle.year} ${vehicle.model.en}.`
  )}`;

  const specRows = [
    { label: t.vehicleDetail.specLabels.engine, value: vehicle.specs.engine[lang] },
    {
      label: t.vehicleDetail.specLabels.horsepower,
      value: `${formatNumber(vehicle.specs.horsepower, lang)} ${t.showroom.card.horsepowerUnit}`,
    },
    { label: t.vehicleDetail.specLabels.transmission, value: vehicle.specs.transmission[lang] },
    { label: t.vehicleDetail.specLabels.fuel, value: vehicle.specs.fuel[lang] },
    { label: t.vehicleDetail.specLabels.mileage, value: formatMileage(vehicle.specs.mileageKm, lang) },
    { label: t.vehicleDetail.specLabels.exteriorColor, value: vehicle.specs.exteriorColor[lang] },
    { label: t.vehicleDetail.specLabels.interiorTrim, value: vehicle.specs.interiorTrim[lang] },
  ];

  const accordionSections: Array<{
    key: 'safety' | 'comfort' | 'smartAssist' | 'exterior';
    title: string;
    items: string[];
  }> = [
    {
      key: 'safety',
      title: t.vehicleDetail.accordions.safety,
      items: vehicle.features.safety[lang],
    },
    {
      key: 'comfort',
      title: t.vehicleDetail.accordions.comfort,
      items: vehicle.features.comfort[lang],
    },
    {
      key: 'smartAssist',
      title: t.vehicleDetail.accordions.smartAssist,
      items: vehicle.features.smartAssist[lang],
    },
    {
      key: 'exterior',
      title: t.vehicleDetail.accordions.exterior,
      items: vehicle.features.exterior[lang],
    },
  ];

  return (
    <div className="bg-[var(--surface-canvas)] pb-28 lg:pb-20">
      {/* ===================================================================
          THE SPOTLIGHT ROOM HERO
         =================================================================== */}
      <section className="relative bg-[#131518] text-[#F6F2E9] pt-28 pb-14 border-b border-[#C8A464]/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 25%, rgba(246, 242, 233, 0.08), transparent 70%)',
          }}
        />
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/showroom"
              className="inline-flex items-center gap-2 text-xs font-ui tracking-wider uppercase text-[#C8A464] hover:text-[#F6F2E9] transition-colors min-h-[44px]"
            >
              <ArrowBackIcon className="w-4 h-4" />
              <span>{t.vehicleDetail.backToShowroom}</span>
            </Link>

            <div className="flex items-center gap-3 text-xs tracking-wider uppercase text-[#D4CFC4]">
              <span className="text-[#C8A464]">{vehicle.marque}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatNumber(vehicle.year, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t.showroom.badges[vehicle.status]}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
                {vehicle.model[lang]}
              </h1>
              <p className="text-base sm:text-lg text-[#D4CFC4] max-w-2xl">
                {vehicle.shortDescription[lang]}
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-end space-y-1">
              <p className="text-xs text-[#C8A464]">{t.vehicleDetail.illustrativePriceNote}</p>
              <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#F6F2E9]">
                {formatCurrencyEgp(vehicle.priceEgp, lang)}
              </p>
            </div>
          </div>

          {/* Vehicle Photographic Stage */}
          <div className="space-y-4">
            <div
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              }}
              aria-label={t.vehicleDetail.openFullscreen}
              className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#C8A464]/35 bg-[#0F1114] cursor-zoom-in"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const delta = e.changedTouches[0].clientX - touchStartX.current;
                if (Math.abs(delta) > 40) {
                  const forward = dir === 'rtl' ? delta > 0 : delta < 0;
                  goGallery(forward ? 1 : -1);
                }
                touchStartX.current = null;
              }}
            >
              <ExhibitionMedia
                key={currentRecord.id}
                record={currentRecord}
                bodyType={vehicle.bodyType}
                paintHex={vehicle.specs.exteriorColorHex}
                title={vehicle.model[lang]}
                className="w-full h-full"
                priority
                showAngleCaption
              />

              {/* Gallery Controls */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
                {hasMultiplePhotos ? (
                  <span className="px-3 py-1.5 rounded-md bg-black/60 backdrop-blur-sm border border-[#C8A464]/25 text-xs font-ui text-[#F6F2E9] tabular-nums">
                    {t.vehicleDetail.galleryCounter
                      .replace('{current}', formatNumber(activeIndex + 1, lang))
                      .replace('{total}', formatNumber(gallery.length, lang))}
                  </span>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(true);
                  }}
                  aria-label={t.vehicleDetail.openFullscreen}
                  className="pointer-events-auto min-w-[44px] min-h-[44px] px-3 inline-flex items-center gap-2 rounded-md bg-black/65 backdrop-blur-sm border border-[#C8A464]/45 text-xs text-[#F6F2E9] hover:border-[#C8A464] transition-colors"
                >
                  <Maximize2 className="w-4 h-4 text-[#C8A464]" />
                  <span className="hidden sm:inline">{t.vehicleDetail.openFullscreen}</span>
                </button>
              </div>

              {hasMultiplePhotos && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goGallery(-1);
                    }}
                    aria-label={t.vehicleDetail.previousAngle}
                    className="absolute top-1/2 -translate-y-1/2 inset-inline-start-3 sm:inset-inline-start-5 w-11 h-11 rounded-full bg-black/65 border border-[#C8A464]/40 text-[#F6F2E9] inline-flex items-center justify-center hover:border-[#C8A464] transition-colors"
                  >
                    {dir === 'rtl' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goGallery(1);
                    }}
                    aria-label={t.vehicleDetail.nextAngle}
                    className="absolute top-1/2 -translate-y-1/2 inset-inline-end-3 sm:inset-inline-end-5 w-11 h-11 rounded-full bg-black/65 border border-[#C8A464]/40 text-[#F6F2E9] inline-flex items-center justify-center hover:border-[#C8A464] transition-colors"
                  >
                    {dir === 'rtl' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                  </button>
                </>
              )}
            </div>

            {/* Photographic Thumbnail Buttons with Angle Labels */}
            {hasMultiplePhotos && (
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {gallery.map((item, idx) => {
                  const active = idx === activeIndex;
                  const meta = ANGLE_META.find((m) => m.angle === item.angle);
                  const angleLabel = meta
                    ? lang === 'ar'
                      ? meta.shortAr
                      : meta.shortEn
                    : item.angle;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={item.alt[lang]}
                      aria-pressed={active}
                      className={`group flex flex-col rounded-lg overflow-hidden border transition-all text-start ${
                        active
                          ? 'border-[#C8A464] ring-1 ring-[#C8A464] bg-[#4A1525]/35'
                          : 'border-white/15 bg-white/[0.03] opacity-75 hover:opacity-100 hover:border-[#C8A464]/50'
                      }`}
                    >
                      <div className="w-full aspect-[16/10] overflow-hidden bg-[#111316]">
                        <ExhibitionMedia
                          record={item}
                          bodyType={vehicle.bodyType}
                          paintHex={vehicle.specs.exteriorColorHex}
                          title={vehicle.model[lang]}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          priority
                          compactFallback
                        />
                      </div>
                      <span
                        className={`w-full px-2.5 py-2 text-[11px] font-ui font-medium truncate ${
                          active ? 'text-[#C8A464]' : 'text-[#D4CFC4]'
                        }`}
                      >
                        {angleLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===================================================================
          SPECIFICATIONS, ACCORDIONS & STICKY EXHIBIT PLACARD
         =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Technical Content */}
          <div className="lg:col-span-8 space-y-14">
            {/* Curatorial Note */}
            <p className="font-display text-2xl sm:text-3xl leading-relaxed text-[var(--text-primary)] border-b border-[var(--border-hairline)] pb-10">
              {vehicle.curatorialNote[lang]}
            </p>

            {/* Specifications Table */}
            <div className="space-y-6">
              <h2 className="font-display text-3xl text-[var(--text-primary)]">
                {t.vehicleDetail.specsTitle}
              </h2>
              <dl className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <dt className="text-xs font-ui uppercase tracking-wider text-[var(--text-muted)]">
                      {row.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-medium text-[var(--text-primary)] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Feature Accordions */}
            <div className="space-y-5">
              <h2 className="font-display text-3xl text-[var(--text-primary)]">
                {t.vehicleDetail.accordionsTitle}
              </h2>
              <div className="border-y border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {accordionSections.map((sec) => {
                  const isOpen = openAccordion === sec.key;
                  return (
                    <div key={sec.key}>
                      <button
                        type="button"
                        onClick={() => setOpenAccordion(sec.key)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-start font-ui text-base font-medium text-[var(--text-primary)] hover:text-[#C8A464] transition-colors"
                      >
                        <span>{sec.title}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#C8A464] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <ul className="pb-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--text-secondary)]">
                          {sec.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="text-[#C8A464]" aria-hidden="true">
                                ·
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Desktop Sticky Exhibit Placard */}
          <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div
              className="p-8 rounded-xl border border-[#C8A464]/40 bg-[var(--surface-card)] space-y-6"
              style={{ boxShadow: 'var(--shadow-architectural)' }}
            >
              <div className="space-y-1 border-b border-[var(--border-hairline)] pb-5">
                <p className="text-xs font-ui uppercase tracking-[0.16em] text-[#C8A464]">
                  {vehicle.marque} · {formatNumber(vehicle.year, lang)}
                </p>
                <h2 className="font-display text-2xl font-medium text-[var(--text-primary)]">
                  {vehicle.model[lang]}
                </h2>
                <p className="font-ui text-2xl font-semibold text-[var(--text-primary)] tabular-nums pt-2">
                  {formatCurrencyEgp(vehicle.priceEgp, lang)}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {t.vehicleDetail.illustrativePriceNote}
                </p>
              </div>

              {/* Monthly Installment Estimate */}
              <div className="p-4 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-hairline)] space-y-2">
                <p className="text-xs font-ui uppercase tracking-wider text-[#C8A464]">
                  {t.vehicleDetail.installmentBox.title}
                </p>
                <p className="font-ui text-xl font-semibold text-[var(--text-primary)] tabular-nums">
                  {formatCurrencyEgp(installment.monthlyInstallment, lang)}{' '}
                  <span className="text-xs font-normal text-[var(--text-muted)]">
                    {t.vehicleDetail.installmentBox.perMonth}
                  </span>
                </p>
                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                  {t.vehicleDetail.installmentBox.disclaimer}
                </p>
                <Link
                  to={`/packages?price=${vehicle.priceEgp}#calculator`}
                  className="inline-block text-xs font-ui text-[#C8A464] underline underline-offset-4 pt-1"
                >
                  {t.vehicleDetail.installmentBox.customizeLink}
                </Link>
              </div>

              {/* Primary Actions */}
              <div className="space-y-3">
                <Link
                  to={`/book?vehicle=${vehicle.id}`}
                  className="w-full min-h-[52px] inline-flex items-center justify-center btn-luxury-primary text-sm font-ui font-semibold"
                >
                  {t.vehicleDetail.placard.bookViewing}
                </Link>
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 btn-luxury-secondary text-sm font-ui font-medium"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8A464]" />
                  <span>{t.vehicleDetail.placard.whatsappUs}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ===================================================================
          SIMILAR EXHIBITS
         =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 pt-20">
        <div className="border-t border-[var(--border-hairline)] pt-14 space-y-10">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
            {t.vehicleDetail.similarTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {similarVehicles.map((car) => (
              <VehiclePlacardCard key={car.id} vehicle={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Fixed Bottom Action Bar (Concise <= 64px) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--surface-glass)] backdrop-blur-md border-t border-[#C8A464]/45 px-4 py-2.5 flex items-center gap-3">
        <Link
          to={`/book?vehicle=${vehicle.id}`}
          className="flex-1 min-h-[46px] inline-flex items-center justify-center btn-luxury-primary text-xs font-ui font-semibold"
        >
          {t.vehicleDetail.placard.bookViewing}
        </Link>
        <a
          href={whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[46px] px-4 inline-flex items-center justify-center gap-1.5 btn-luxury-secondary text-xs font-ui font-medium"
        >
          <MessageCircle className="w-4 h-4 text-[#C8A464]" />
          <span>{t.vehicleDetail.placard.whatsappUs}</span>
        </a>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={vehicle.model[lang]}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[80] bg-black/95 text-[#F6F2E9] flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            className="flex items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm font-ui text-[#C8A464] truncate">
              {vehicle.model[lang]} — {currentRecord.alt[lang]}
            </p>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={t.vehicleDetail.closeFullscreen}
              className="w-12 h-12 rounded-lg border border-[#C8A464]/50 inline-flex items-center justify-center hover:border-[#C8A464] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 my-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 40) {
                const forward = dir === 'rtl' ? delta > 0 : delta < 0;
                goGallery(forward ? 1 : -1);
              }
              touchStartX.current = null;
            }}
          >
            <div className="w-full max-w-6xl aspect-[16/9] rounded-xl overflow-hidden border border-[#C8A464]/35">
              <ExhibitionMedia
                key={`lightbox-${currentRecord.id}`}
                record={currentRecord}
                bodyType={vehicle.bodyType}
                paintHex={vehicle.specs.exteriorColorHex}
                title={vehicle.model[lang]}
                className="w-full h-full"
              />
            </div>

            {hasMultiplePhotos && (
              <>
                <button
                  type="button"
                  onClick={() => goGallery(-1)}
                  aria-label={t.vehicleDetail.previousAngle}
                  className="absolute inset-inline-start-2 sm:inset-inline-start-6 w-12 h-12 rounded-full bg-black/70 border border-[#C8A464]/50 inline-flex items-center justify-center hover:border-[#C8A464] transition-colors"
                >
                  {dir === 'rtl' ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
                </button>
                <button
                  type="button"
                  onClick={() => goGallery(1)}
                  aria-label={t.vehicleDetail.nextAngle}
                  className="absolute inset-inline-end-2 sm:inset-inline-end-6 w-12 h-12 rounded-full bg-black/70 border border-[#C8A464]/50 inline-flex items-center justify-center hover:border-[#C8A464] transition-colors"
                >
                  {dir === 'rtl' ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
                </button>
              </>
            )}
          </div>

          {hasMultiplePhotos && (
            <p className="text-center text-xs text-[#D4CFC4] tabular-nums">
              {t.vehicleDetail.galleryCounter
                .replace('{current}', formatNumber(activeIndex + 1, lang))
                .replace('{total}', formatNumber(gallery.length, lang))}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
