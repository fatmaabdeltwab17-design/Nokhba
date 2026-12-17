export const BRAND_CONFIG = {
  enName: 'NOKHBAT ALASEMA',
  arName: 'نخبة العاصمة',
  locationEn: 'New Administrative Capital, Cairo',
  locationAr: 'العاصمة الإدارية الجديدة، القاهرة',
  phoneDisplay: '+20 100 000 0000',
  phoneHref: 'tel:+201000000000',
  whatsappNumber: '201000000000',
  email: 'concierge@nokhbatalasema.example',
} as const;

export const WHATSAPP_URL = `https://wa.me/${BRAND_CONFIG.whatsappNumber}`;

export const HERO_VIDEO_URL: string = '';

export const N8N_WEBHOOK_URL: string =
  (import.meta.env.VITE_N8N_WEBHOOK_URL as string | undefined)?.trim() || '';

export const CONTACT_WEBHOOK_URL: string =
  (import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined)?.trim() || '';

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/nokhbatalasema.example',
  facebook: 'https://facebook.com/nokhbatalasema.example',
  tiktok: 'https://tiktok.com/@nokhbatalasema.example',
  youtube: 'https://youtube.com/@nokhbatalasema.example',
  whatsapp: WHATSAPP_URL,
} as const;

export const OPENING_HOURS = {
  satThu: {
    openHour: 11,
    closeHour: 23,
    labelEn: 'Saturday – Thursday: 11:00 AM – 11:00 PM',
    labelAr: 'السبت – الخميس: 11:00 صباحاً – 11:00 مساءً',
  },
  friday: {
    openHour: 14,
    closeHour: 23,
    labelEn: 'Friday: 2:00 PM – 11:00 PM',
    labelAr: 'الجمعة: 2:00 عصراً – 11:00 مساءً',
  },
} as const;

// Configurable illustrative showroom benchmarks (explicitly labeled as illustrative in UI)
export const SHOWROOM_STATS = [
  { id: 'experience', target: 15, suffix: '+', isPercentage: false },
  { id: 'delivered', target: 5000, suffix: '+', isPercentage: false },
  { id: 'satisfaction', target: 98, suffix: '%', isPercentage: true },
] as const;

// Configurable illustrative finance & package assumptions
export const FINANCE_CONFIG = {
  annualIndicativeRate: 0.165, // 16.5% illustrative reducing-balance rate for non-binding calculation
  minDownPaymentPct: 20,
  maxDownPaymentPct: 50,
  minMonths: 12,
  maxMonths: 84,
  defaultPriceEgp: 8500000,
  cashDiscountIndicativePct: 4,
  freeServiceKm: 10000,
} as const;
