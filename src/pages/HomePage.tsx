import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ExhibitionMedia } from '../components/ExhibitionMedia';
import { VehiclePlacardCard } from '../components/VehiclePlacardCard';
import { BRAND_CONFIG, HERO_VIDEO_URL, SHOWROOM_STATS } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { VEHICLES } from '../data/cars';
import { BRAND_IMAGES } from '../data/images';
import { useCountUp } from '../hooks/useCountUp';
import { usePageMeta } from '../hooks/usePageMeta';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { formatNumber } from '../utils/format';

function StatCounter({
  target,
  suffix,
  label,
  active,
  lang,
}: {
  target: number;
  suffix: string;
  label: string;
  active: boolean;
  lang: 'ar' | 'en';
}) {
  const count = useCountUp(target, active);
  return (
    <div className="px-6 py-8 sm:py-10 text-center flex flex-col items-center justify-center">
      <p className="font-display text-4xl sm:text-5xl font-semibold text-[#C8A464] tabular-nums">
        {formatNumber(count, lang)}
        <span>{suffix}</span>
      </p>
      <p className="mt-2 text-sm text-[var(--text-secondary)] font-ui tracking-wide">
        {label}
      </p>
    </div>
  );
}

export function HomePage() {
  const { lang, dir, t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  usePageMeta(
    lang === 'ar'
      ? 'نخبة العاصمة | معرض السيارات الفاخرة الخاص — العاصمة الإدارية'
      : 'NOKHBAT ALASEMA | Private Luxury Automotive Gallery — Cairo',
    lang === 'ar'
      ? 'معرض سيارات خاص وحصري في العاصمة الإدارية الجديدة، القاهرة. أجنحة عرض خاصة واستشارات VIP وتجربة القيادة الميسرة.'
      : 'An exclusive private luxury automotive gallery in Cairo’s New Administrative Capital presenting curated marques and VIP hospitality.'
  );

  // Hero spotlight cursor tracking
  const heroRef = useRef<HTMLElement | null>(null);
  const [spotlight, setSpotlight] = useState({ x: 52, y: 48 });
  const [parallaxY, setParallaxY] = useState(0);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia('(pointer: coarse)').matches);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onScroll = () => {
      const y = Math.min(window.scrollY * 0.16, 90);
      setParallaxY(y);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || isTouchDevice || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  // Stats Intersection Observer
  const statsRef = useRef<HTMLElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Moments Worth Remembering Carousel (4.5s autoplay, pause on hover/touch, swipe)
  const slides = t.home.moments.slides;
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (carouselPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
      setProgressKey((k) => k + 1);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [carouselPaused, slides.length, reducedMotion]);

  const goToSlide = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setActiveSlide(next);
    setProgressKey((k) => k + 1);
  };

  const featuredVehicles = VEHICLES.filter((v) => v.featuredOnHome).slice(0, 6);

  return (
    <div className="overflow-x-hidden">
      {/* ===================================================================
          1. HERO — THE ENTRANCE
         =================================================================== */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative min-h-[94vh] flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#121417] text-[#F6F2E9]"
      >
        {/* Background Visual Layer with subtle scroll parallax */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: reducedMotion ? undefined : `translate3d(0, ${parallaxY}px, 0) scale(1.04)`,
          }}
        >
          {HERO_VIDEO_URL && !isTouchDevice && !reducedMotion ? (
            <video
              autoPlay
              muted
              loop
              playsInline
              poster={BRAND_IMAGES['hero-video-poster'].src || undefined}
              className="w-full h-full object-cover"
            >
              <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>
          ) : (
            <ExhibitionMedia
              record={BRAND_IMAGES['hero-car']}
              priority
              className="w-full h-full"
              imgClassName="w-full h-full object-cover object-center"
            />
          )}
        </div>

        {/* Interactive Soft Spotlight Follower (Desktop cursor / Touch drift) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-500 ${
            isTouchDevice && !reducedMotion ? 'spotlight-drift-auto' : ''
          }`}
          style={{
            background: `radial-gradient(circle 420px at ${spotlight.x}% ${spotlight.y}%, rgba(246, 242, 233, 0.19), rgba(200, 164, 100, 0.08) 38%, transparent 72%)`,
          }}
        />

        {/* Elegant Burgundy + Charcoal Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141619] via-[#2B0B15]/55 to-black/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#141619]/85 via-transparent to-[#141619]/40"
        />

        {/* Hero Typography & Actions */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10">
          <div className="max-w-3xl space-y-6">
            <p className="font-ui text-xs sm:text-sm tracking-[0.18em] uppercase text-[#C8A464]">
              {t.home.eyebrow}
            </p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-medium leading-[1.08] tracking-tight text-[#F6F2E9]">
              {t.home.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#D4CFC4] leading-relaxed max-w-2xl">
              {t.home.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/book"
                className="min-h-[52px] px-7 py-3.5 inline-flex items-center justify-center gap-2.5 text-sm font-ui font-semibold btn-luxury-primary"
              >
                <span>{t.home.ctaBook}</span>
                <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
              </Link>

              <Link
                to="/showroom"
                className="min-h-[52px] px-7 py-3.5 inline-flex items-center justify-center gap-2.5 text-sm font-ui font-medium rounded-[10px] border border-[#C8A464] text-[#F6F2E9] hover:bg-[#C8A464]/15 transition-colors"
              >
                <span>{t.home.ctaShowroom}</span>
              </Link>
            </div>

            <p className="text-xs text-[#D4CFC4]/75 pt-2">
              {lang === 'ar' ? BRAND_CONFIG.locationAr : BRAND_CONFIG.locationEn}
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================
          2. STATS STRIP (Illustrative Benchmarks)
         =================================================================== */}
      <section
        ref={statsRef}
        className="border-y border-[var(--border-hairline)] bg-[var(--surface-elevated)]"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[var(--border-hairline)]">
            {SHOWROOM_STATS.map((stat) => (
              <StatCounter
                key={stat.id}
                target={stat.target}
                suffix={stat.suffix}
                label={t.home.stats[stat.id]}
                active={statsVisible}
                lang={lang}
              />
            ))}
          </div>
          <p className="text-center text-[11px] text-[var(--text-muted)] pb-4">
            {t.home.statsDisclaimer}
          </p>
        </div>
      </section>

      {/* ===================================================================
          3. MOMENTS WORTH REMEMBERING — CINEMATIC CAROUSEL
         =================================================================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
              {t.home.moments.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {t.home.moments.title}
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              {t.home.moments.subtitle}
            </p>
          </div>

          {/* Prev / Next Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              aria-label={t.vehicleDetail.previousAngle}
              className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:border-[#C8A464] text-[var(--text-primary)] transition-colors"
            >
              {dir === 'rtl' ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              aria-label={t.vehicleDetail.nextAngle}
              className="w-12 h-12 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] hover:border-[#C8A464] text-[var(--text-primary)] transition-colors"
            >
              {dir === 'rtl' ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          className="relative rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[#141619]"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onTouchStart={(e) => {
            setCarouselPaused(true);
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current !== null) {
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 40) {
                const forward = dir === 'rtl' ? delta > 0 : delta < 0;
                goToSlide(activeSlide + (forward ? 1 : -1));
              }
            }
            touchStartX.current = null;
            setCarouselPaused(false);
          }}
        >
          <div className="relative aspect-[16/10] sm:aspect-[21/9]">
            {slides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              const imgRecord = BRAND_IMAGES[slide.slot] || BRAND_IMAGES['lounge'];
              return (
                <div
                  key={slide.slot}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <ExhibitionMedia
                    record={imgRecord}
                    title={slide.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
                  <div className="absolute bottom-6 sm:bottom-10 inset-x-6 sm:inset-x-10 max-w-2xl text-[#F6F2E9] space-y-2">
                    <span className="text-xs font-ui tracking-[0.16em] uppercase text-[#C8A464]">
                      0{idx + 1} / 0{slides.length}
                    </span>
                    <h3 className="font-display text-2xl sm:text-4xl font-medium">
                      {slide.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#D4CFC4]">
                      {slide.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Gold Progress Indicator & Navigation Dots */}
          <div className="bg-[#1B1D21] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C8A464]/20">
            <div className="flex items-center gap-2 overflow-x-auto">
              {slides.map((slide, idx) => {
                const active = idx === activeSlide;
                return (
                  <button
                    key={slide.slot}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    aria-label={slide.title}
                    className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-ui whitespace-nowrap transition-colors ${
                      active
                        ? 'text-[#C8A464] bg-[#4A1525]/60 border border-[#C8A464]/50'
                        : 'text-[#D4CFC4]/75 hover:text-[#F6F2E9]'
                    }`}
                  >
                    {slide.title}
                  </button>
                );
              })}
            </div>

            <div className="w-full sm:w-44 h-1 bg-white/10 rounded-full overflow-hidden shrink-0">
              <div
                key={progressKey}
                className="h-full bg-[#C8A464] origin-left"
                style={{
                  animation:
                    carouselPaused || reducedMotion
                      ? 'none'
                      : 'carousel-fill 4500ms linear forwards',
                  width: carouselPaused || reducedMotion ? `${((activeSlide + 1) / slides.length) * 100}%` : undefined,
                }}
              />
            </div>
          </div>
        </div>
        <style>{`
          @keyframes carousel-fill {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </section>

      {/* ===================================================================
          4. THIS SEASON'S EXHIBITS (6 Featured Vehicles)
         =================================================================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 bg-[var(--surface-subtle)] border-y border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
                {t.home.season.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
                {t.home.season.title}
              </h2>
              <p className="text-base text-[var(--text-secondary)]">
                {t.home.season.subtitle}
              </p>
            </div>

            <Link
              to="/showroom"
              className="min-h-[48px] px-6 py-3 inline-flex items-center gap-2.5 btn-luxury-secondary text-sm font-ui font-medium whitespace-nowrap self-start md:self-auto"
            >
              <span>{t.home.season.viewAll}</span>
              <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredVehicles.map((vehicle) => (
              <VehiclePlacardCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. THE NOKHBAT EXPERIENCE — THREE EDITORIAL SECTIONS
         =================================================================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="max-w-2xl space-y-3 mb-16">
          <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
            {t.home.experience.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
            {t.home.experience.title}
          </h2>
        </div>

        <div className="space-y-16 sm:space-y-24">
          {t.home.experience.items.map((item, idx) => {
            const reversed = idx % 2 === 1;
            const imgRecord = BRAND_IMAGES[item.slot];
            return (
              <div
                key={item.index}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="aspect-[3/2] rounded-xl overflow-hidden border border-[var(--border-hairline)]">
                    <ExhibitionMedia
                      record={imgRecord}
                      title={item.title}
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 space-y-4 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <span className="font-display text-4xl text-[#C8A464] block">
                    {item.index}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================
          6. EASY-DRIVE & SMART ASSIST — SPLIT EDITORIAL
         =================================================================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 bg-[var(--surface-elevated)] border-y border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
                {t.home.easyDrive.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
                {t.home.easyDrive.title}
              </h2>
              <p className="text-base text-[var(--text-secondary)] leading-relaxed">
                {t.home.easyDrive.description}
              </p>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {t.home.easyDrive.points.map((point) => (
                <div key={point.title} className="py-4 space-y-1">
                  <h3 className="font-ui text-base font-semibold text-[var(--text-primary)]">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <Link
                to="/book?type=test-drive"
                className="min-h-[50px] px-6 py-3 inline-flex items-center gap-2.5 btn-luxury-primary text-sm font-ui font-medium"
              >
                <span>{t.home.easyDrive.cta}</span>
                <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[340px]">
            <div className="h-full min-h-[360px] rounded-xl overflow-hidden border border-[var(--border-hairline)]">
              <ExhibitionMedia
                record={BRAND_IMAGES['easy-drive']}
                title={t.home.easyDrive.title}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          7. PACKAGES TEASER
         =================================================================== */}
      <section className="py-20 sm:py-28 px-6 sm:px-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
              {t.home.packagesTeaser.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {t.home.packagesTeaser.title}
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              {t.home.packagesTeaser.subtitle}
            </p>
          </div>

          <Link
            to="/packages"
            className="min-h-[48px] px-6 py-3 inline-flex items-center gap-2.5 btn-luxury-secondary text-sm font-ui font-medium whitespace-nowrap self-start md:self-auto"
          >
            <span>{t.home.packagesTeaser.cta}</span>
            <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.packages.cards.map((pkg) => (
            <div
              key={pkg.id}
              className="p-7 sm:p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <span className="text-xs font-ui tracking-[0.16em] uppercase text-[#C8A464]">
                  {pkg.tier}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                  {pkg.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pkg.subtitle}
                </p>
              </div>
              <ul className="space-y-2.5 pt-4 border-t border-[var(--border-hairline)] text-sm text-[var(--text-secondary)]">
                {pkg.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="text-[#C8A464] mt-1" aria-hidden="true">
                      ·
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================
          8. TESTIMONIALS (Sample Profiles)
         =================================================================== */}
      <section className="py-20 sm:py-24 px-6 sm:px-10 bg-[var(--surface-subtle)] border-t border-[var(--border-hairline)]">
        <div className="max-w-[1440px] mx-auto">
          <div className="space-y-2 mb-12 max-w-2xl">
            <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
              {t.home.testimonials.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
              {t.home.testimonials.title}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              {t.home.testimonials.disclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.home.testimonials.items.map((item) => (
              <blockquote
                key={item.author}
                className="p-8 sm:p-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-ui tracking-[0.14em] uppercase text-[#C8A464]">
                    {item.persona}
                  </p>
                  <p className="font-display text-xl sm:text-2xl leading-relaxed text-[var(--text-primary)]">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="pt-4 border-t border-[var(--border-hairline)]">
                  <p className="font-ui text-sm font-semibold text-[var(--text-primary)]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {item.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          9. FINAL BURGUNDY CTA
         =================================================================== */}
      <section className="relative bg-[#4A1525] text-[#F6F2E9] py-20 sm:py-28 px-6 sm:px-10 border-t border-[#C8A464]/45 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#2B0B15]/70 via-transparent to-[#2B0B15]/80"
        />
        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <p className="font-ui text-xs tracking-[0.2em] uppercase text-[#C8A464]">
            {t.home.finalCta.eyebrow}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
            {t.home.finalCta.title}
          </h2>
          <p className="text-base sm:text-lg text-[#F6F2E9]/85 max-w-2xl mx-auto leading-relaxed">
            {t.home.finalCta.subtitle}
          </p>
          <div className="pt-4">
            <Link
              to="/book"
              className="min-h-[54px] px-9 py-4 inline-flex items-center justify-center gap-3 rounded-[10px] bg-[#F6F2E9] text-[#4A1525] font-ui font-semibold text-sm hover:bg-[#C8A464] hover:text-[#1A1C20] transition-colors"
            >
              <span>{t.home.finalCta.button}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
