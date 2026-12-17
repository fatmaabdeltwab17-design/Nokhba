import { FINANCE_CONFIG } from '../config';

export interface InstallmentCalculation {
  vehiclePrice: number;
  downPaymentAmount: number;
  downPaymentPct: number;
  principal: number;
  months: number;
  monthlyInstallment: number;
}

export function calculateMonthlyInstallment(
  vehiclePrice: number,
  downPaymentPct: number,
  months: number,
  annualRate: number = FINANCE_CONFIG.annualIndicativeRate
): InstallmentCalculation {
  const clampedPct = Math.max(
    FINANCE_CONFIG.minDownPaymentPct,
    Math.min(FINANCE_CONFIG.maxDownPaymentPct, downPaymentPct)
  );
  const clampedMonths = Math.max(
    FINANCE_CONFIG.minMonths,
    Math.min(FINANCE_CONFIG.maxMonths, months)
  );

  const downPaymentAmount = Math.round(vehiclePrice * (clampedPct / 100));
  const principal = Math.max(0, vehiclePrice - downPaymentAmount);
  const monthlyRate = annualRate / 12;

  let monthlyInstallment = 0;
  if (principal > 0) {
    if (monthlyRate === 0) {
      monthlyInstallment = principal / clampedMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, clampedMonths);
      monthlyInstallment = (principal * (monthlyRate * factor)) / (factor - 1);
    }
  }

  return {
    vehiclePrice,
    downPaymentAmount,
    downPaymentPct: clampedPct,
    principal,
    months: clampedMonths,
    monthlyInstallment: Math.round(monthlyInstallment),
  };
}
