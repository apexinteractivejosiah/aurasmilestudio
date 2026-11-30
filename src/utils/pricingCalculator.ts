/**
 * Pure calculation logic for cosmetic dentistry pricing and financing.
 */

export interface PricingOptions {
  treatmentId: 'veneers' | 'invisalign' | 'whitening' | 'bonding' | 'makeover';
  units: number; // e.g. number of teeth for veneers (2 to 12), or arches for invisalign (1 or 2)
  materialTier: 'standard' | 'premium' | 'ultra-handcrafted';
  hasInsurance: boolean;
  insuranceCoverageType: 'none' | 'ortho_allowance' | 'restorative_copay';
  hasMembershipClub: boolean;
  financingMonths: 12 | 24 | 36 | 48;
  downPayment: number;
}

export interface PricingResult {
  basePricePerUnit: number;
  totalSubtotal: number;
  membershipDiscount: number;
  estimatedInsuranceCoverage: number;
  netPatientCost: number;
  amountFinanced: number;
  monthlyPayment: number;
  aprPercent: number;
  totalInterestPaid: number;
  includesFollowUps: boolean;
}

export const BASE_TREATMENT_PRICES: Record<string, { baseUnit: number; unitLabel: string; minUnits: number; maxUnits: number }> = {
  veneers: { baseUnit: 1450, unitLabel: 'teeth', minUnits: 2, maxUnits: 12 },
  invisalign: { baseUnit: 2800, unitLabel: 'arches', minUnits: 1, maxUnits: 2 },
  whitening: { baseUnit: 495, unitLabel: 'sessions', minUnits: 1, maxUnits: 3 },
  bonding: { baseUnit: 420, unitLabel: 'teeth', minUnits: 1, maxUnits: 8 },
  makeover: { baseUnit: 8400, unitLabel: 'smile zone', minUnits: 1, maxUnits: 2 }
};

export const MATERIAL_TIER_MULTIPLIERS: Record<string, number> = {
  standard: 1.0,           // High-grade Feldspathic / Standard Clear Aligners
  premium: 1.25,          // E.max Lithium Disilicate / Invisalign Comprehensive with Unlimited Refinements
  'ultra-handcrafted': 1.5 // Master Ceramist Hand-Layered Biomimetic Zirconia
};

export function calculateDentalEstimate(options: PricingOptions): PricingResult {
  const treatment = BASE_TREATMENT_PRICES[options.treatmentId] || BASE_TREATMENT_PRICES.veneers;
  const clampedUnits = Math.max(treatment.minUnits, Math.min(treatment.maxUnits, options.units));
  const tierMultiplier = MATERIAL_TIER_MULTIPLIERS[options.materialTier] || 1.0;

  const basePricePerUnit = Math.round(treatment.baseUnit * tierMultiplier);
  const totalSubtotal = basePricePerUnit * clampedUnits;

  // Membership Club provides flat 15% courtesy reduction on all cosmetic services
  let membershipDiscount = 0;
  if (options.hasMembershipClub) {
    membershipDiscount = Math.round(totalSubtotal * 0.15);
  }

  // Insurance calculation
  let estimatedInsuranceCoverage = 0;
  if (options.hasInsurance) {
    if (options.treatmentId === 'invisalign' && options.insuranceCoverageType === 'ortho_allowance') {
      estimatedInsuranceCoverage = Math.min(2000, Math.round(totalSubtotal * 0.4));
    } else if (options.insuranceCoverageType === 'restorative_copay' && (options.treatmentId === 'bonding' || options.treatmentId === 'veneers')) {
      estimatedInsuranceCoverage = Math.min(1200, Math.round(totalSubtotal * 0.25));
    }
  }

  const netPatientCost = Math.max(0, totalSubtotal - membershipDiscount - estimatedInsuranceCoverage);
  const sanitizedDownPayment = Math.min(netPatientCost, Math.max(0, options.downPayment));
  const amountFinanced = Math.max(0, netPatientCost - sanitizedDownPayment);

  let aprPercent = 0;
  if (options.financingMonths === 12) {
    aprPercent = 0;
  } else if (options.financingMonths === 24) {
    aprPercent = 5.9;
  } else if (options.financingMonths === 36) {
    aprPercent = 8.9;
  } else {
    aprPercent = 10.9;
  }

  let monthlyPayment = 0;
  let totalInterestPaid = 0;

  if (amountFinanced > 0) {
    if (aprPercent === 0) {
      monthlyPayment = Math.ceil(amountFinanced / options.financingMonths);
      totalInterestPaid = 0;
    } else {
      const monthlyRate = (aprPercent / 100) / 12;
      const n = options.financingMonths;
      const factor = Math.pow(1 + monthlyRate, n);
      monthlyPayment = Math.ceil((amountFinanced * (monthlyRate * factor)) / (factor - 1));
      totalInterestPaid = Math.max(0, (monthlyPayment * n) - amountFinanced);
    }
  }

  return {
    basePricePerUnit,
    totalSubtotal,
    membershipDiscount,
    estimatedInsuranceCoverage,
    netPatientCost,
    amountFinanced,
    monthlyPayment,
    aprPercent,
    totalInterestPaid,
    includesFollowUps: true
  };
}
