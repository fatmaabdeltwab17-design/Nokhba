import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { ExhibitionMedia } from '../components/ExhibitionMedia';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_IMAGES } from '../data/images';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  usePageMeta(
    lang === 'ar' ? 'عن نخبة العاصمة | القصة والرؤية' : 'About — The Story | NOKHBAT ALASEMA',
    lang === 'ar'
      ? 'تعرف على قصة نخبة العاصمة ورؤيتها ورسالتها وقيم المكانة والثقة والضيافة.'
      : 'Where Egyptian elegance meets effortless modern mobility in Cairo’s New Administrative Capital.'
  );

  return (
    <div className="pt-28 pb-24">
      {/* Oversized Editorial Hero */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pb-16 border-b border-[var(--border-hairline)] space-y-6">
        <p className="font-ui text-xs tracking-[0.18em] uppercase text-[#C8A464]">
          {t.about.eyebrow}
        </p>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium leading-[1.08] text-[var(--text-primary)] max-w-5xl">
          {t.about.title}
        </h1>
        <p className="text-lg sm:text-2xl font-display text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {t.about.lead}
        </p>
      </section>

      {/* Story, Vision, Mission */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[var(--border-hairline)]">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
            {t.about.storyTitle}
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            {t.about.storyBody}
          </p>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="p-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <h3 className="font-display text-2xl text-[#C8A464]">{t.about.visionTitle}</h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {t.about.visionBody}
            </p>
          </div>
          <div className="p-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3">
            <h3 className="font-display text-2xl text-[#C8A464]">{t.about.missionTitle}</h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {t.about.missionBody}
            </p>
          </div>
        </div>
      </section>

      {/* Three Distinct Driver Profiles */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto py-16 sm:py-24 border-b border-[var(--border-hairline)] space-y-10">
        <h2 className="font-display text-3xl sm:text-5xl text-[var(--text-primary)]">
          {t.about.audiencesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {t.about.audiences.map((aud) => (
            <div
              key={aud.title}
              className="p-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] space-y-3"
            >
              <h3 className="font-display text-2xl sm:text-3xl text-[var(--text-primary)]">
                {aud.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {aud.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Core Values */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto py-16 sm:py-24 border-b border-[var(--border-hairline)] space-y-10">
        <h2 className="font-display text-3xl sm:text-5xl text-[var(--text-primary)]">
          {t.about.valuesTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.about.values.map((val) => (
            <div key={val.number} className="space-y-3 pt-4 border-t border-[#C8A464]/50">
              <span className="font-display text-3xl text-[#C8A464]">{val.number}</span>
              <h3 className="font-display text-3xl text-[var(--text-primary)]">{val.title}</h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Advisory Placeholders (No invented real employee identities) */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto py-16 sm:py-24 space-y-10">
        <div className="space-y-2 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
            {t.about.teamTitle}
          </h2>
          <p className="text-xs text-[var(--text-muted)]">{t.about.teamDisclaimer}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.about.teamMembers.map((member) => (
            <div
              key={member.code}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] overflow-hidden"
            >
              {/* Architectural Role Placeholder Card */}
              <div className="aspect-[4/3] bg-gradient-to-b from-[#23262B] to-[#15171A] flex flex-col justify-between p-6 border-b border-[#C8A464]/20">
                <span className="text-[11px] font-ui tracking-[0.16em] uppercase text-[#C8A464]">
                  {member.code}
                </span>
                <p className="font-display text-2xl text-[#F6F2E9]/90 leading-snug">
                  {member.role}
                </p>
              </div>
              <div className="p-5 space-y-1">
                <h3 className="font-display text-xl text-[var(--text-primary)]">{member.role}</h3>
                <p className="text-xs text-[var(--text-muted)]">{member.department}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Showroom Gallery with Lightbox */}
      <section className="px-6 sm:px-10 max-w-[1440px] mx-auto pt-4 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-4xl text-[var(--text-primary)]">
            {t.about.galleryTitle}
          </h2>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="min-h-[44px] px-4 py-2 btn-luxury-secondary text-xs font-ui inline-flex items-center gap-2"
          >
            <Maximize2 className="w-4 h-4 text-[#C8A464]" />
            <span>{t.about.openLightbox}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="block w-full text-start aspect-[21/9] rounded-xl overflow-hidden border border-[#C8A464]/35 group"
        >
          <ExhibitionMedia
            record={BRAND_IMAGES['about-team']}
            title={t.about.galleryTitle}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </button>
      </section>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.about.galleryTitle}
          className="fixed inset-0 z-[80] bg-black/95 text-[#F6F2E9] flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-ui text-[#C8A464]">{t.about.galleryTitle}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={t.nav.menuClose}
              className="w-12 h-12 rounded-lg border border-[#C8A464]/45 inline-flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center my-4">
            <div className="w-full max-w-6xl aspect-[3/2] rounded-xl overflow-hidden border border-[#C8A464]/40">
              <ExhibitionMedia
                record={BRAND_IMAGES['about-team']}
                title={t.about.galleryTitle}
                className="w-full h-full"
              />
            </div>
          </div>
          <p className="text-center text-xs text-[#D4CFC4]">
            {BRAND_IMAGES['about-team'].alt[lang]}
          </p>
        </div>
      )}
    </div>
  );
}
