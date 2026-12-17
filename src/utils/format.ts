import type { Language } from '../types';

export function formatCurrencyEgp(amount: number, lang: Language): string {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return lang === 'ar' ? `${formatted} ج.م.` : `EGP ${formatted}`;
}

export function formatNumber(value: number, lang: Language): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', {
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatMileage(km: number, lang: Language): string {
  const num = formatNumber(km, lang);
  return lang === 'ar' ? `${num} كم` : `${num} km`;
}
