import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { lang, t, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { largeText, toggleLargeText } = useAccessibility();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/showroom', label: t.nav.showroom },
    { to: '/concierge', label: t.nav.concierge },
    { to: '/marques', label: t.nav.marques },
    { to: '/packages', label: t.nav.packages },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const transparentHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          transparentHero
            ? 'bg-gradient-to-b from-black/75 via-black/35 to-transparent text-[#F6F2E9] border-b border-transparent'
            : 'bg-[var(--surface-glass)] backdrop-blur-md text-[var(--text-primary)] border-b border-[#C8A464]/35'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Emblem & Wordmark */}
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8A464] rounded-md"
            aria-label={t.brand.name}
          >
            <BrandLogo />
          </Link>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-7"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-underline font-ui text-[14px] font-medium tracking-wide whitespace-nowrap shrink-0 py-1.5 transition-colors duration-300 ${
                    isActive
                      ? 'text-[#C8A464]'
                      : transparentHero
                      ? 'text-[#F6F2E9]/90 hover:text-[#F6F2E9]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span data-active={isActive} className="nav-underline">
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Controls & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* A+ Text Size Control */}
            <button
              type="button"
              onClick={toggleLargeText}
              aria-label={t.nav.toggleTextSize}
              aria-pressed={largeText}
              className={`hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] px-2.5 rounded-lg text-xs font-semibold tracking-wider border transition-colors whitespace-nowrap shrink-0 ${
                largeText
                  ? 'border-[#C8A464] text-[#C8A464] bg-[#C8A464]/10'
                  : 'border-transparent hover:border-[#C8A464]/45'
              }`}
            >
              A+
            </button>

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.nav.toggleTheme}
              className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-lg border border-transparent hover:border-[#C8A464]/45 transition-colors shrink-0"
            >
              {isDark ? <Sun className="w-5 h-5 text-[#C8A464]" /> : <Moon className="w-5 h-5 text-[#4A1525]" />}
            </button>

            {/* AR / EN Language Switch */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.toggleLanguage}
              className="hidden sm:inline-flex items-center justify-center min-w-[48px] min-h-[48px] px-3 rounded-lg text-xs font-ui font-semibold tracking-wider border border-[#C8A464]/35 hover:border-[#C8A464] transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            {/* Primary CTA */}
            <Link
              to="/book"
              className="hidden md:inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 text-sm font-ui font-medium btn-luxury-primary whitespace-nowrap shrink-0"
            >
              {t.nav.bookVisit}
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-lg border border-[#C8A464]/35 hover:border-[#C8A464] transition-colors shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Burgundy Mobile Navigation Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-[70] bg-[#4A1525] text-[#F6F2E9] flex flex-col justify-between p-6 sm:p-10 transition-all duration-500 ease-out ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#C8A464]/30 pb-5">
          <BrandLogo />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label={t.nav.menuClose}
            className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] rounded-lg border border-[#C8A464]/45 text-[#F6F2E9]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col gap-3 my-auto py-6 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl sm:text-4xl py-2 transition-colors ${
                  isActive ? 'text-[#C8A464]' : 'text-[#F6F2E9]/90 hover:text-[#C8A464]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#C8A464]/30 pt-5 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLanguage}
              className="flex-1 min-h-[48px] px-4 rounded-lg border border-[#C8A464]/50 text-sm font-medium text-[#F6F2E9]"
            >
              {lang === 'ar' ? 'English' : 'العربية'}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 min-h-[48px] px-4 rounded-lg border border-[#C8A464]/50 text-sm font-medium text-[#F6F2E9] inline-flex items-center justify-center gap-2"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#C8A464]" /> : <Moon className="w-4 h-4 text-[#C8A464]" />}
              <span>{isDark ? (lang === 'ar' ? 'الوضع النهاري' : 'Day Salon') : (lang === 'ar' ? 'الوضع الليلي' : 'Night Mode')}</span>
            </button>
            <button
              type="button"
              onClick={toggleLargeText}
              aria-pressed={largeText}
              className="min-w-[56px] min-h-[48px] px-3 rounded-lg border border-[#C8A464]/50 text-sm font-semibold text-[#C8A464]"
            >
              A+
            </button>
          </div>
          <Link
            to="/book"
            onClick={() => setMobileOpen(false)}
            className="w-full min-h-[52px] inline-flex items-center justify-center rounded-lg bg-[#C8A464] text-[#1A1C20] font-ui font-semibold text-base"
          >
            {t.nav.bookVisit}
          </Link>
        </div>
      </div>
    </>
  );
}
