import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getVehicleMainImage } from '../data/images';
import type { Vehicle } from '../types';
import { formatCurrencyEgp, formatNumber } from '../utils/format';
import { ExhibitionMedia } from './ExhibitionMedia';

interface VehiclePlacardCardProps {
  vehicle: Vehicle;
  className?: string;
}

export function VehiclePlacardCard({ vehicle, className = '' }: VehiclePlacardCardProps) {
  const { lang, dir, t } = useLanguage();
  const mainImage = getVehicleMainImage(vehicle.id);
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <article
      className={`group relative flex flex-col bg-[var(--surface-card)] border border-[var(--border-hairline)] hover:border-[#C8A464]/65 rounded-xl overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1 ${className}`}
      style={{ boxShadow: 'var(--shadow-architectural)' }}
    >
      {/* Main Studio Visual */}
      <Link
        to={`/showroom/${vehicle.id}`}
        className="block relative aspect-[16/10] overflow-hidden bg-[#141619]"
        aria-label={vehicle.model[lang]}
      >
        <ExhibitionMedia
          record={mainImage}
          bodyType={vehicle.bodyType}
          paintHex={vehicle.specs.exteriorColorHex}
          title={vehicle.model[lang]}
          className="w-full h-full"
          imgClassName="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {/* Subtle bottom architectural gradient */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
          aria-hidden="true"
        />
      </Link>

      {/* Museum Exhibit Placard Details */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 gap-5">
        <div className="space-y-3">
          {/* Unboxed Metadata Line (Zero-Pill Rule) */}
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-wider uppercase text-[var(--text-muted)]">
            <span className="text-[#C8A464] font-medium">{vehicle.marque}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{formatNumber(vehicle.year, lang)}</span>
            <span aria-hidden="true">·</span>
            <span
              className={
                vehicle.status === 'Reserved'
                  ? 'text-[#C8A464]'
                  : 'text-[var(--text-secondary)]'
              }
            >
              {t.showroom.badges[vehicle.status]}
            </span>
          </div>

          {/* Model Title */}
          <h3 className="font-display text-2xl sm:text-[26px] font-medium leading-snug text-[var(--text-primary)]">
            <Link
              to={`/showroom/${vehicle.id}`}
              className="hover:text-[#C8A464] transition-colors"
            >
              {vehicle.model[lang]}
            </Link>
          </h3>

          {/* Three Clean Specifications */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)] tabular-nums pt-1">
            <span>
              {formatNumber(vehicle.specs.horsepower, lang)} {t.showroom.card.horsepowerUnit}
            </span>
            <span aria-hidden="true" className="text-[#C8A464]/70">
              ·
            </span>
            <span>{vehicle.specs.fuel[lang]}</span>
            <span aria-hidden="true" className="text-[#C8A464]/70">
              ·
            </span>
            <span>{t.showroom.transmissionTypes[vehicle.specs.transmissionType]}</span>
          </div>
        </div>

        {/* Price & Action Hairline Footer */}
        <div className="pt-4 border-t border-[var(--border-hairline)] flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.showroom.card.illustrativeLabel}
            </p>
            <p className="font-ui text-lg font-semibold text-[var(--text-primary)] tabular-nums mt-0.5">
              {formatCurrencyEgp(vehicle.priceEgp, lang)}
            </p>
          </div>

          <Link
            to={`/showroom/${vehicle.id}`}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-[10px] border border-[#C8A464]/45 text-xs font-ui font-medium text-[var(--text-primary)] hover:bg-[#4A1525] hover:text-[#F6F2E9] hover:border-[#C8A464] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.showroom.card.viewDetails}</span>
            <ArrowIcon className="w-4 h-4 text-[#C8A464]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
