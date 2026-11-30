import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSmileAssessment } from './smileAssessment.ts';

test('recommends invisalign for alignment concern', () => {
  const result = evaluateSmileAssessment({
    primaryConcern: 'alignment',
    desiredShade: 'natural_white',
    dailyHabits: ['coffee_tea'],
    currentTeethCondition: 'healthy_natural',
    preferredTimeline: 'flexible_2_4_months'
  });

  assert.equal(result.primaryTreatment.id, 'invisalign');
  assert.ok(result.score >= 80);
  assert.ok(result.candidacyHighlights.length > 0);
  assert.ok(result.doctorNote.includes('natural white'));
});

test('recommends porcelain veneers for worn uneven teeth and celebrity shade', () => {
  const result = evaluateSmileAssessment({
    primaryConcern: 'worn_uneven',
    desiredShade: 'bright_celebrity',
    dailyHabits: ['teeth_grinding'],
    currentTeethCondition: 'some_fillings',
    preferredTimeline: 'urgent_1_month'
  });

  assert.equal(result.primaryTreatment.id, 'veneers');
  assert.ok(result.complementaryTreatments.some(t => t.toLowerCase().includes('nightguard')));
});

test('recommends laser whitening for discoloration concern', () => {
  const result = evaluateSmileAssessment({
    primaryConcern: 'discoloration',
    desiredShade: 'translucent_harmonious',
    dailyHabits: ['none'],
    currentTeethCondition: 'healthy_natural',
    preferredTimeline: 'urgent_1_month'
  });

  assert.equal(result.primaryTreatment.id, 'whitening');
  assert.equal(result.primaryTreatment.projectedDuration, 'Single 60-Minute Session');
});
