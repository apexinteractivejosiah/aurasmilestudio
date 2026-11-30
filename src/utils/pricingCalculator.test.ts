import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDentalEstimate } from './pricingCalculator.ts';

test('calculates 6 veneers standard pricing accurately', () => {
  const result = calculateDentalEstimate({
    treatmentId: 'veneers',
    units: 6,
    materialTier: 'standard',
    hasInsurance: false,
    insuranceCoverageType: 'none',
    hasMembershipClub: false,
    financingMonths: 12,
    downPayment: 0
  });

  // Base price per unit is 1450 * 1.0 = 1450. Total = 1450 * 6 = 8700
  assert.equal(result.basePricePerUnit, 1450);
  assert.equal(result.totalSubtotal, 8700);
  assert.equal(result.membershipDiscount, 0);
  assert.equal(result.netPatientCost, 8700);
  assert.equal(result.amountFinanced, 8700);
  assert.equal(result.aprPercent, 0);
  assert.equal(result.monthlyPayment, Math.ceil(8700 / 12));
});

test('applies 15% membership club discount and down payment correctly', () => {
  const result = calculateDentalEstimate({
    treatmentId: 'veneers',
    units: 4,
    materialTier: 'premium', // 1450 * 1.25 = 1813
    hasInsurance: false,
    insuranceCoverageType: 'none',
    hasMembershipClub: true,
    financingMonths: 24,
    downPayment: 2000
  });

  const expectedSubtotal = 1813 * 4; // 7252
  const expectedDiscount = Math.round(7252 * 0.15); // 1088
  const expectedNet = 7252 - expectedDiscount; // 6164
  const expectedFinanced = expectedNet - 2000; // 4164

  assert.equal(result.totalSubtotal, expectedSubtotal);
  assert.equal(result.membershipDiscount, expectedDiscount);
  assert.equal(result.netPatientCost, expectedNet);
  assert.equal(result.amountFinanced, expectedFinanced);
  assert.equal(result.aprPercent, 5.9);
  assert.ok(result.monthlyPayment > 0);
});

test('calculates invisalign with orthodontic insurance coverage allowance', () => {
  const result = calculateDentalEstimate({
    treatmentId: 'invisalign',
    units: 2,
    materialTier: 'standard',
    hasInsurance: true,
    insuranceCoverageType: 'ortho_allowance',
    hasMembershipClub: false,
    financingMonths: 12,
    downPayment: 0
  });

  // Subtotal = 2800 * 2 = 5600. Max ortho allowance is $2,000. Net = 3600.
  assert.equal(result.totalSubtotal, 5600);
  assert.equal(result.estimatedInsuranceCoverage, 2000);
  assert.equal(result.netPatientCost, 3600);
  assert.equal(result.monthlyPayment, 300); // 3600 / 12
});
