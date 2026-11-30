/**
 * Smile Assessment Quiz pure evaluation logic and clinical recommendations.
 */

export interface QuizAnswers {
  primaryConcern: 'alignment' | 'discoloration' | 'gaps_chips' | 'worn_uneven' | 'gummy_smile' | 'complete_makeover';
  desiredShade: 'natural_white' | 'bright_celebrity' | 'translucent_harmonious';
  dailyHabits: string[]; // e.g. ['coffee_tea', 'teeth_grinding', 'smoking', 'none']
  currentTeethCondition: 'healthy_natural' | 'some_fillings' | 'previous_ortho' | 'missing_or_damaged';
  preferredTimeline: 'urgent_1_month' | 'flexible_2_4_months' | 'exploring_options';
}

export interface SmileAssessmentResult {
  score: number; // 0 to 100 candidacy readiness score
  primaryTreatment: {
    id: 'veneers' | 'invisalign' | 'whitening' | 'bonding' | 'makeover';
    title: string;
    description: string;
    projectedDuration: string;
    keyBenefit: string;
  };
  complementaryTreatments: string[];
  candidacyHighlights: string[];
  doctorNote: string;
}

export function evaluateSmileAssessment(answers: QuizAnswers): SmileAssessmentResult {
  let score = 88;
  let primaryTreatment: SmileAssessmentResult['primaryTreatment'];
  const complementary: string[] = [];
  const highlights: string[] = [];

  // Determine primary treatment recommendation
  if (answers.primaryConcern === 'alignment') {
    primaryTreatment = {
      id: 'invisalign',
      title: 'Invisalign® Clear Aligner Therapy',
      description: 'Virtually invisible, custom-milled medical SmartTrack aligners engineered to correct crowding and spacing gently.',
      projectedDuration: answers.preferredTimeline === 'urgent_1_month' ? '6–9 Months (Accelerated)' : '8–12 Months',
      keyBenefit: 'Straightens teeth with zero metal brackets and 100% removable convenience.'
    };
    complementary.push('In-Studio Laser Whitening upon aligner completion', '3D iTero Digital Outcome Simulation');
    highlights.push('Ideal candidate for clear orthodontic movement', 'Preserves 100% of natural tooth enamel');
  } else if (answers.primaryConcern === 'gaps_chips' || answers.primaryConcern === 'worn_uneven') {
    if (answers.primaryConcern === 'worn_uneven' || answers.desiredShade === 'bright_celebrity') {
      primaryTreatment = {
        id: 'veneers',
        title: 'Bespoke Porcelain Veneers (E.max / Feldspathic)',
        description: 'Micro-thin, hand-crafted ceramic facings tailored to correct proportions, symmetry, chipped edges, and shade permanently.',
        projectedDuration: '2 to 3 Visits (approx. 2 weeks total)',
        keyBenefit: 'Permanent stain resistance and customized optical translucency matching your facial aesthetics.'
      };
      complementary.push('Digital Smile Design 3D Wax-Up Mockup', 'Custom Nightguard to protect investment');
      highlights.push('Permanent shade lock with zero discoloration over decades', 'Instant correction of tooth shape, width, and length');
    } else {
      primaryTreatment = {
        id: 'bonding',
        title: 'Biomimetic Cosmetic Composite Bonding',
        description: 'Artfully sculpted composite resin applied in a single painless visit to seamlessly close gaps and repair chipped enamel.',
        projectedDuration: 'Single 90-Minute Visit',
        keyBenefit: 'Completely conservative non-invasive procedure with zero drilling needed.'
      };
      complementary.push('Enamel micro-polishing', 'Professional shade blending');
      highlights.push('Same-day transformation', 'Budget-friendly aesthetic enhancement');
    }
  } else if (answers.primaryConcern === 'discoloration') {
    primaryTreatment = {
      id: 'whitening',
      title: 'AuraGlow Medical Laser In-Office Whitening',
      description: 'Medical-grade cold laser light activation lifting deep enamel stains up to 8 shades lighter without causing acute nerve sensitivity.',
      projectedDuration: 'Single 60-Minute Session',
      keyBenefit: 'Instant brightening with specialized desensitizing mineral varnish.'
    };
    complementary.push('Custom at-home maintenance trays and touch-up gel');
    highlights.push('Immediate 6-8 shade improvement in 1 hour', 'Enamel-safe pH-neutral formula');
  } else {
    // complete makeover or gummy smile
    primaryTreatment = {
      id: 'makeover',
      title: 'Full Architectural Smile Makeover',
      description: 'A harmonious combination of cosmetic porcelain artistry, precision contouring, and shade symmetry tailored to your smile line.',
      projectedDuration: '3 to 4 Weeks',
      keyBenefit: 'Comprehensive full-mouth aesthetic rejuvenation calibrated to your facial structure.'
    };
    complementary.push('Gentle Laser Gum Symmetry Re-contouring', 'Trial Smile "Drive Test" before final bonding');
    highlights.push('Full aesthetic facial symmetry', 'Hand-crafted by master ceramist lab');
  }

  // Adjust score based on dental health indicators
  if (answers.currentTeethCondition === 'healthy_natural') {
    score += 8;
    highlights.push('Excellent natural tooth foundation for cosmetic enhancement');
  } else if (answers.currentTeethCondition === 'missing_or_damaged') {
    score = Math.max(78, score - 5);
    highlights.push('Doctor will perform comprehensive foundation assessment first');
  }

  if (answers.dailyHabits.includes('teeth_grinding')) {
    complementary.push('Precision custom protective occlusal nightguard');
  }

  const doctorNote = `Based on your preference for ${answers.desiredShade.replace('_', ' ')} aesthetics and concern regarding ${answers.primaryConcern.replace('_', ' ')}, Dr. Vance and Dr. Chen can provide a complimentary 3D iTero digital scan to preview this exact outcome in our studio.`;

  return {
    score: Math.min(99, score),
    primaryTreatment,
    complementaryTreatments: complementary,
    candidacyHighlights: highlights,
    doctorNote
  };
}
