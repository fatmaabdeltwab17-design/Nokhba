import { VEHICLES } from '../data/cars';
import type { BodyType, LocalizedText, Vehicle } from '../types';
import { formatCurrencyEgp, formatNumber } from './format';

export type BudgetPreference = 'under-5m' | '5m-12.5m' | 'above-12.5m' | 'flexible';
export type BodyPreference = BodyType | 'any';
export type UsagePreference = 'family' | 'personal' | 'business';
export type PriorityPreference = 'luxury' | 'performance' | 'comfort' | 'technology' | 'value';

export interface ConciergePreferences {
  budget: BudgetPreference;
  bodyType: BodyPreference;
  usage: UsagePreference;
  priorities: PriorityPreference[];
}

export interface ConciergeRecommendation {
  vehicle: Vehicle;
  rank: 1 | 2 | 3;
  score: number;
  matchPercentage: number;
  exactMatch: boolean;
  reasons: {
    ar: string[];
    en: string[];
  };
}

export interface ConciergeResult {
  recommendations: ConciergeRecommendation[];
  hasExactMatch: boolean;
  exactMatchCount: number;
  notice: LocalizedText | null;
}

const BUDGET_BOUNDS: Record<Exclude<BudgetPreference, 'flexible'>, { min: number; max: number }> = {
  'under-5m': { min: 0, max: 5_000_000 },
  '5m-12.5m': { min: 5_000_001, max: 12_500_000 },
  'above-12.5m': { min: 12_500_001, max: Number.POSITIVE_INFINITY },
};

function matchesBudget(price: number, budget: BudgetPreference): boolean {
  if (budget === 'flexible') return true;
  const { min, max } = BUDGET_BOUNDS[budget];
  return price >= min && price <= max;
}

function getBudgetDistanceScore(price: number, budget: BudgetPreference): number {
  if (budget === 'flexible') return 26;
  const { min, max } = BUDGET_BOUNDS[budget];
  if (price >= min && price <= max) return 32;

  const target = max === Number.POSITIVE_INFINITY ? min : (min + max) / 2;
  const gap = price < min ? min - price : price - max;
  const ratio = Math.min(1, gap / Math.max(target, 4_000_000));
  return Math.max(2, Math.round(20 * (1 - ratio)));
}

function getUsageScore(vehicle: Vehicle, usage: UsagePreference): number {
  const isExecutiveSedan =
    vehicle.bodyType === 'Sedan' &&
    ['car-01', 'car-03', 'car-05', 'car-07', 'car-08'].includes(vehicle.id);
  const isFamilySuv = vehicle.bodyType === 'SUV';

  if (usage === 'family') {
    if (vehicle.id === 'car-11') return 24; // Exeed VX 7-Seat
    if (vehicle.id === 'car-02') return 23; // Range Rover LWB
    if (vehicle.id === 'car-12') return 21; // Jetour T2
    if (vehicle.id === 'car-01' || vehicle.id === 'car-05') return 18;
    if (isFamilySuv) return 20;
    if (vehicle.bodyType === 'Sedan') return 15;
    return 10;
  }

  if (usage === 'business') {
    if (vehicle.id === 'car-01' || vehicle.id === 'car-05' || vehicle.id === 'car-03') return 24;
    if (vehicle.id === 'car-07' || vehicle.id === 'car-08') return 22;
    if (vehicle.id === 'car-02') return 21;
    if (vehicle.bodyType === 'Coupe') return 16;
    if (isExecutiveSedan) return 22;
    return 11;
  }

  // personal
  if (vehicle.bodyType === 'Coupe' || vehicle.bodyType === 'Hatchback') return 23;
  if (vehicle.id === 'car-07' || vehicle.id === 'car-08' || vehicle.id === 'car-12') return 20;
  if (vehicle.id === 'car-06' || vehicle.id === 'car-02') return 18;
  return 17;
}

function getPriorityScore(vehicle: Vehicle, priority: PriorityPreference): number {
  switch (priority) {
    case 'luxury': {
      const luxuryIds = ['car-01', 'car-02', 'car-05', 'car-03', 'car-07', 'car-08', 'car-04'];
      if (['car-01', 'car-02', 'car-05'].includes(vehicle.id)) return 22;
      if (luxuryIds.includes(vehicle.id)) return 19;
      return 12;
    }
    case 'performance': {
      if (vehicle.specs.horsepower >= 500) return 22;
      if (vehicle.specs.horsepower >= 420) return 19;
      if (vehicle.specs.horsepower >= 350) return 15;
      return 9;
    }
    case 'comfort': {
      const comfortScore = vehicle.easyDriveFeatures.length * 4;
      const sereneIds = ['car-01', 'car-02', 'car-07', 'car-08', 'car-05', 'car-03', 'car-11'];
      return Math.min(22, comfortScore + (sereneIds.includes(vehicle.id) ? 10 : 5));
    }
    case 'technology': {
      let tech = 8;
      if (vehicle.specs.fuelType === 'Electric') tech += 8;
      else if (vehicle.specs.fuelType === 'Hybrid') tech += 6;
      else tech += 3;
      tech += vehicle.easyDriveFeatures.length * 2;
      if (['car-05', 'car-10', 'car-01', 'car-04'].includes(vehicle.id)) tech += 2;
      return Math.min(22, tech);
    }
    case 'value': {
      if (vehicle.priceEgp <= 4_500_000) return 22;
      if (vehicle.priceEgp <= 10_000_000) return 17;
      if (vehicle.priceEgp <= 12_500_000) return 12;
      return 6;
    }
  }
}

function buildReasons(
  vehicle: Vehicle,
  prefs: ConciergePreferences,
  exactBudget: boolean,
  exactBody: boolean
): { ar: string[]; en: string[] } {
  const enReasons: string[] = [];
  const arReasons: string[] = [];

  if (prefs.budget !== 'flexible') {
    if (exactBudget) {
      enReasons.push(
        `Positioned within your target budget at ${formatCurrencyEgp(vehicle.priceEgp, 'en')}.`
      );
      arReasons.push(
        `تقع ضمن نطاق ميزانيتك المحدد بسعر توضيحي ${formatCurrencyEgp(vehicle.priceEgp, 'ar')}`
      );
    } else {
      enReasons.push(
        `Closest value alternative in our showroom at ${formatCurrencyEgp(vehicle.priceEgp, 'en')}.`
      );
      arReasons.push(
        `أقرب خيار متاح في صالة العرض بسعر توضيحي ${formatCurrencyEgp(vehicle.priceEgp, 'ar')}`
      );
    }
  } else {
    enReasons.push(`Curated in the gallery at ${formatCurrencyEgp(vehicle.priceEgp, 'en')}.`);
    arReasons.push(`معروضة في الصالة بسعر توضيحي ${formatCurrencyEgp(vehicle.priceEgp, 'ar')}`);
  }

  if (prefs.bodyType !== 'any' && exactBody) {
    enReasons.push(`Matches your preferred ${vehicle.bodyType} silhouette in ${vehicle.specs.exteriorColor.en}.`);
    arReasons.push(`تطابق هيكل ${vehicle.bodyType === 'SUV' ? 'الدفع الرباعي' : vehicle.bodyType === 'Sedan' ? 'السيدان' : vehicle.bodyType === 'Coupe' ? 'الكوبيه' : 'الهاتشباك'} بطلاء ${vehicle.specs.exteriorColor.ar}.`);
  } else if (prefs.usage === 'family') {
    enReasons.push(
      vehicle.id === 'car-11'
        ? 'Offers three-row 7-seat versatility tailored for family journeys.'
        : 'Spacious cabin proportions with quiet ride isolation for family travel.'
    );
    arReasons.push(
      vehicle.id === 'car-11'
        ? 'توفر رحابة ثلاثة صفوف بـ 7 مقاعد مصممة لرحلات العائلة.'
        : 'مقصورة رحبة وعزل صوتي هادئ يناسب تنقلات العائلة.'
    );
  } else if (prefs.usage === 'business') {
    enReasons.push(`Executive presence crafted with ${vehicle.specs.interiorTrim.en}.`);
    arReasons.push(`حضور تنفيذي رفيع مع مقصورة ${vehicle.specs.interiorTrim.ar}.`);
  } else {
    enReasons.push(`Tailored for personal driving poise with ${vehicle.specs.transmission.en}.`);
    arReasons.push(`مهيأة لمتعة القيادة الشخصية مع ${vehicle.specs.transmission.ar}.`);
  }

  const primaryPriority = prefs.priorities[0] ?? 'luxury';
  if (primaryPriority === 'performance') {
    enReasons.push(
      `Delivers ${formatNumber(vehicle.specs.horsepower, 'en')} hp from its ${vehicle.specs.engine.en}.`
    );
    arReasons.push(
      `تمنحك قوة ${formatNumber(vehicle.specs.horsepower, 'ar')} حصاناً عبر ${vehicle.specs.engine.ar}.`
    );
  } else if (primaryPriority === 'technology') {
    enReasons.push(
      `${vehicle.specs.fuel.en} powertrain paired with ${vehicle.easyDriveFeatures.length} Smart-Assist & Easy-Drive systems.`
    );
    arReasons.push(
      `منظومة ${vehicle.specs.fuel.ar} مع ${formatNumber(vehicle.easyDriveFeatures.length, 'ar')} أنظمة ذكية للقيادة الميسرة.`
    );
  } else if (primaryPriority === 'comfort') {
    enReasons.push(
      `${vehicle.features.comfort.en[0]} and full Easy-Drive cockpit calibration.`
    );
    arReasons.push(
      `${vehicle.features.comfort.ar[0]} مع ضبط مخصص لراحة القيادة الميسرة.`
    );
  } else if (primaryPriority === 'value') {
    enReasons.push(
      `Strong balance of ${formatNumber(vehicle.specs.horsepower, 'en')} hp performance and ${vehicle.specs.fuel.en} efficiency.`
    );
    arReasons.push(
      `توازن مميز يجمع قوة ${formatNumber(vehicle.specs.horsepower, 'ar')} حصاناً وكفاءة ${vehicle.specs.fuel.ar}.`
    );
  } else {
    enReasons.push(`Finished with ${vehicle.specs.interiorTrim.en} and acoustic cabin glazing.`);
    arReasons.push(`مجهزة بمقصورة ${vehicle.specs.interiorTrim.ar} وعزل صوتي فائق.`);
  }

  return { ar: arReasons.slice(0, 3), en: enReasons.slice(0, 3) };
}

export function recommendVehicles(prefs: ConciergePreferences): ConciergeResult {
  const activePriorities = prefs.priorities.length > 0 ? prefs.priorities : (['luxury'] as PriorityPreference[]);

  const scored = VEHICLES.map((vehicle) => {
    const exactBudget = matchesBudget(vehicle.priceEgp, prefs.budget);
    const exactBody = prefs.bodyType === 'any' || vehicle.bodyType === prefs.bodyType;
    const isExact = exactBudget && exactBody;

    const budgetScore = getBudgetDistanceScore(vehicle.priceEgp, prefs.budget);
    const bodyScore =
      prefs.bodyType === 'any'
        ? 22
        : exactBody
        ? 28
        : prefs.usage === 'family' && vehicle.bodyType === 'SUV'
        ? 10
        : prefs.usage === 'business' && vehicle.bodyType === 'Sedan'
        ? 10
        : 4;
    const usageScore = getUsageScore(vehicle, prefs.usage);

    const priorityScores = activePriorities.map((p) => getPriorityScore(vehicle, p));
    const priorityScore =
      priorityScores.reduce((acc, v) => acc + v, 0) / priorityScores.length;

    // Slight preference for immediately available exhibits over Reserved when scores tie
    const statusBonus = vehicle.status === 'Reserved' ? 0 : 2;
    const totalScore = budgetScore + bodyScore + usageScore + priorityScore + statusBonus;
    const matchPercentage = Math.min(99, Math.max(64, Math.round((totalScore / 106) * 100)));

    return {
      vehicle,
      score: totalScore,
      matchPercentage,
      exactMatch: isExact,
      reasons: buildReasons(vehicle, prefs, exactBudget, exactBody),
    };
  });

  const sorted = [...scored].sort((a, b) => {
    if (a.exactMatch !== b.exactMatch) return a.exactMatch ? -1 : 1;
    if (Math.abs(b.score - a.score) > 0.5) return b.score - a.score;
    return b.vehicle.year - a.vehicle.year;
  });

  const exactMatchCount = scored.filter((item) => item.exactMatch).length;
  const hasExactMatch = exactMatchCount > 0;

  let notice: LocalizedText | null = null;
  if (!hasExactMatch) {
    notice = {
      en: 'No single vehicle in our current 12-car showroom matches both that exact budget and body silhouette simultaneously. Below are the three closest curated vehicles available.',
      ar: 'لا تتوفر سيارة واحدة ضمن مجموعة المعرض الحالية تجمع هذا النطاق السعري ونوع الهيكل معاً بدقة. نعرض لك أدناه أقرب ثلاثة خيارات متاحة ومناسبة لتفضيلاتك.',
    };
  } else if (exactMatchCount < 3) {
    notice = {
      en: `Our collection currently includes ${exactMatchCount} exact match${exactMatchCount === 1 ? '' : 'es'} for your criteria, paired below with the closest showroom alternatives.`,
      ar: `تضم مجموعتنا الحالية ${exactMatchCount === 1 ? 'سيارة واحدة مطابقة تماماً' : 'سيارتين مطابقتين تماماً'} لاختياراتك، ونرفق معها أقرب البدائل المناسبة في المعرض.`,
    };
  }

  const recommendations: ConciergeRecommendation[] = sorted.slice(0, 3).map((item, idx) => ({
    vehicle: item.vehicle,
    rank: (idx + 1) as 1 | 2 | 3,
    score: item.score,
    matchPercentage: item.matchPercentage,
    exactMatch: item.exactMatch,
    reasons: item.reasons,
  }));

  return {
    recommendations,
    hasExactMatch,
    exactMatchCount,
    notice,
  };
}
