import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  PlaySquare,
  Video,
} from 'lucide-react';
import { BRAND_CONFIG, OPENING_HOURS, SOCIAL_LINKS } from '../config';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { lang, t } = useLanguage();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/showroom', label: t.nav.showroom },
    { to: '/concierge', label: t.nav.concierge },
    { to: '/marques', label: t.nav.marques },
    { to: '/packages', label: t.nav.packages },
    { to: '/services', label: t.nav.services },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
    { to: '/book', label: t.nav.bookVisit },
  ];

  const socialItems = [
    { href: SOCIAL_LINKS.instagram, label: 'Instagram', Icon: Instagram },
    { href: SOCIAL_LINKS.facebook, label: 'Facebook', Icon: Facebook },
    { href: SOCIAL_LINKS.tiktok, label: 'TikTok', Icon: Video },
    { href: SOCIAL_LINKS.youtube, label: 'YouTube', Icon: PlaySquare },
    { href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp', Icon: MessageCircle },
  ];

  return (
    <footer className="relative bg-[#2E3136] text-[#F6F2E9] border-t border-[#C8A464]/50 overflow-hidden">
      {/* Subtle architectural emblem monogram backdrop */}
      <div
        className="pointer-events-none absolute -bottom-10 inset-inline-end-8 opacity-[0.06]"
        aria-hidden="true"
      >
        <BrandLogo variant="monogram" className="w-80 h-60" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-[#C8A464]/20">
          {/* Brand & Statement */}
          <div className="space-y-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#D4CFC4] max-w-xs">
              {t.footer.statement}
            </p>
            <p className="text-xs text-[#C8A464] tracking-wide">
              {lang === 'ar' ? BRAND_CONFIG.locationAr : BRAND_CONFIG.locationEn}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-ui text-xs tracking-[0.16em] uppercase text-[#C8A464] mb-5">
              {t.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#D4CFC4] hover:text-[#C8A464] transition-colors inline-flex items-center min-h-[36px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Opening Hours */}
          <div className="space-y-5">
            <div>
              <h3 className="font-ui text-xs tracking-[0.16em] uppercase text-[#C8A464] mb-4">
                {t.footer.contactTitle}
              </h3>
              <div className="space-y-2.5 text-sm text-[#D4CFC4]">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 hover:text-[#C8A464] transition-colors min-h-[36px]"
                >
                  <Phone className="w-4 h-4 text-[#C8A464] shrink-0" />
                  <span dir="ltr" className="tabular-nums">
                    {BRAND_CONFIG.phoneDisplay}
                  </span>
                </a>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="flex items-center gap-2.5 hover:text-[#C8A464] transition-colors min-h-[36px]"
                >
                  <Mail className="w-4 h-4 text-[#C8A464] shrink-0" />
                  <span dir="ltr" className="truncate">
                    {BRAND_CONFIG.email}
                  </span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-ui text-xs tracking-[0.16em] uppercase text-[#C8A464] mb-2">
                {t.footer.hoursTitle}
              </h4>
              <p className="text-xs text-[#D4CFC4] leading-relaxed">
                {lang === 'ar' ? OPENING_HOURS.satThu.labelAr : OPENING_HOURS.satThu.labelEn}
              </p>
              <p className="text-xs text-[#D4CFC4] leading-relaxed mt-1">
                {lang === 'ar' ? OPENING_HOURS.friday.labelAr : OPENING_HOURS.friday.labelEn}
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-ui text-xs tracking-[0.16em] uppercase text-[#C8A464] mb-5">
              {t.footer.socialTitle}
            </h3>
            <div className="flex flex-wrap gap-3">
              {socialItems.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-[#C8A464]/35 text-[#F6F2E9] hover:border-[#C8A464] hover:text-[#C8A464] transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D4CFC4]/75">
          <p>{t.footer.rights}</p>
          <p className="tracking-wider uppercase text-[#C8A464]/80">
            NOKHBAT ALASEMA · نخبة العاصمة
          </p>
        </div>
      </div>
    </footer>
  );
}
