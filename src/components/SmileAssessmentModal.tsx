import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, RotateCcw, Calendar, Check, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';
import { LUXURY_EASE } from './MotionPrimitives.tsx';
import { evaluateSmileAssessment, QuizAnswers, SmileAssessmentResult } from '../utils/smileAssessment.ts';
import { addAssessmentLead } from '../utils/appointmentStore.ts';

interface SmileAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyToBooking: (result: SmileAssessmentResult) => void;
}

export const SmileAssessmentModal: React.FC<SmileAssessmentModalProps> = ({
  isOpen,
  onClose,
  onApplyToBooking
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [answers, setAnswers] = useState<QuizAnswers>({
    primaryConcern: 'alignment',
    desiredShade: 'natural_white',
    dailyHabits: [],
    currentTeethCondition: 'healthy_natural',
    preferredTimeline: 'flexible_2_4_months'
  });
  const [result, setResult] = useState<SmileAssessmentResult | null>(null);

  const handleHabitToggle = (habit: string) => {
    setAnswers(prev => {
      const exists = prev.dailyHabits.includes(habit);
      return {
        ...prev,
        dailyHabits: exists ? prev.dailyHabits.filter(h => h !== habit) : [...prev.dailyHabits, habit]
      };
    });
  };

  const handleCalculate = () => {
    const calculated = evaluateSmileAssessment(answers);
    setResult(calculated);
    try {
      addAssessmentLead({
        primaryConcern: answers.primaryConcern.replace('_', ' '),
        desiredShade: answers.desiredShade.replace('_', ' '),
        habits: answers.dailyHabits,
        foundation: answers.currentTeethCondition.replace('_', ' '),
        timeline: answers.preferredTimeline.replace('_', ' '),
        candidacyScore: calculated.score,
        recommendedTreatment: calculated.primaryTreatment.title,
        estimatedDuration: calculated.primaryTreatment.projectedDuration
      });
    } catch (err) {
      console.warn('Lead store write warning:', err);
    }
    setCurrentStep(5); // Results step
  };

  const resetQuiz = () => {
    setCurrentStep(1);
    setResult(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-sky-100 overflow-hidden text-slate-900"
          >
            
            {/* Header Bar */}
            <div className="px-6 py-5 bg-gradient-to-r from-sky-50 via-white to-sky-50/50 border-b border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-600 flex items-center justify-center">
                  <ToothIcon className="w-4 h-4" />
                </div>
            <div>
              <h2 id="quiz-modal-title" className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                AuraSmile Assessment™
              </h2>
              <p className="text-xs text-slate-500">Personalized Cosmetic Dental Evaluation</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="Close smile assessment quiz"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar (Visible during steps 1-4) */}
        {currentStep <= 4 && (
          <div className="px-6 pt-4 pb-2">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
              <span>Step {currentStep} of 4</span>
              <span>{Math.round((currentStep / 4) * 100)}% Complete</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-sky-500 to-sky-400 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Body content */}
        <div className="p-6 sm:p-8 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.24, ease: LUXURY_EASE }}
            >
          {/* STEP 1: Primary Concern */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  What is your primary smile enhancement goal?
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Select the focal area you would most love to transform.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'alignment', label: 'Crooked or Crowded Teeth', desc: 'Desire seamless straightening without metal brackets' },
                  { id: 'discoloration', label: 'Stubborn Discoloration / Yellowing', desc: 'Deep stains from coffee, aging, or genetics' },
                  { id: 'gaps_chips', label: 'Gaps, Uneven Spacing or Chipped Edges', desc: 'Small fractures, notches, or center spaces' },
                  { id: 'worn_uneven', label: 'Short, Worn Down or Asymmetric Teeth', desc: 'Desire youthful length and proportional harmony' },
                  { id: 'gummy_smile', label: 'Excessive Gum Display / Asymmetry', desc: 'Uneven gumline showing when smiling broadly' },
                  { id: 'complete_makeover', label: 'Complete Smile Rejuvenation', desc: 'Full aesthetic overhaul combining shape & shade' }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswers({ ...answers, primaryConcern: opt.id as any })}
                    className={`p-4 text-left rounded-2xl border transition-all cursor-pointer ${
                      answers.primaryConcern === opt.id
                        ? 'bg-sky-50/80 border-sky-400 ring-1 ring-sky-300 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-semibold text-sm text-slate-900">{opt.label}</span>
                      {answers.primaryConcern === opt.id && (
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Desired Shade & Appearance */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  What aesthetic finish and shade do you envision?
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Our lab custom-crafts translucency levels to blend with your skin undertones.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    id: 'natural_white',
                    title: 'Harmonious Natural White (Shade OM3 / BL3)',
                    desc: 'Noticeably bright and pristine, but matches natural enamel with subtle edge translucency.',
                    tag: 'Most Popular'
                  },
                  {
                    id: 'bright_celebrity',
                    title: 'Luminous Hollywood Bright (Shade BL1 / BL2)',
                    desc: 'Dazzling, high-impact radiant white favored for photography and camera-ready presence.',
                    tag: 'High Impact'
                  },
                  {
                    id: 'translucent_harmonious',
                    title: 'Biomimetic Subtle Elegance (Shade A1)',
                    desc: 'Understated, organic rejuvenation that looks entirely indistinguishable from untouched enamel.',
                    tag: 'Subtle & Refined'
                  }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswers({ ...answers, desiredShade: opt.id as any })}
                    className={`w-full p-4 text-left rounded-2xl border transition-all cursor-pointer ${
                      answers.desiredShade === opt.id
                        ? 'bg-sky-50/80 border-sky-400 ring-1 ring-sky-300 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900">{opt.title}</span>
                        <span className="text-[11px] font-medium text-sky-700 bg-sky-100/60 px-2 py-0.5 rounded-full">
                          {opt.tag}
                        </span>
                      </div>
                      {answers.desiredShade === opt.id && (
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Current Teeth Condition & Habits */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Current foundation & habits
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Helps our doctors ensure long-term structural durability.
                </p>
              </div>

              {/* Foundation selection */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Dental Background:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { id: 'healthy_natural', label: 'Natural teeth, standard checkups' },
                    { id: 'some_fillings', label: 'Existing composite fillings or bonding' },
                    { id: 'previous_ortho', label: 'Had braces in past (teeth shifted)' },
                    { id: 'missing_or_damaged', label: 'Chipped, fractured, or missing tooth' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers({ ...answers, currentTeethCondition: opt.id as any })}
                      className={`p-3 text-left rounded-xl border text-xs font-medium transition-all ${
                        answers.currentTeethCondition === opt.id
                          ? 'bg-sky-50 border-sky-400 text-sky-900 ring-1 ring-sky-300'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Multi-select habits */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Daily Factors (Select all that apply):
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'coffee_tea', label: 'Frequent Coffee / Red Wine' },
                    { id: 'teeth_grinding', label: 'Night Clenching / Bruxism' },
                    { id: 'high_stress', label: 'Jaw Tension / TMJ Soreness' },
                    { id: 'dental_anxiety', label: 'Mild Dental Anxiety' }
                  ].map(habit => {
                    const active = answers.dailyHabits.includes(habit.id);
                    return (
                      <button
                        key={habit.id}
                        type="button"
                        onClick={() => handleHabitToggle(habit.id)}
                        className={`p-2.5 text-left rounded-xl border text-xs transition-all flex items-center justify-between ${
                          active
                            ? 'bg-sky-50 border-sky-400 text-sky-900'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>{habit.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-sky-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Preferred Timeline */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  What is your ideal transformation timeline?
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  We schedule priority appointments for upcoming weddings, media appearances, or life milestones.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    id: 'urgent_1_month',
                    label: 'Ready within 30 days (Upcoming event or wedding)',
                    desc: 'Fast-track priority digital smile lab fabrication and consultation.'
                  },
                  {
                    id: 'flexible_2_4_months',
                    label: 'Next 1–3 months',
                    desc: 'Ideal for custom porcelain mockups or starting clear aligner therapy.'
                  },
                  {
                    id: 'exploring_options',
                    label: 'Exploring options & gathering pricing',
                    desc: 'No rush; looking for expert clinical guidance and transparent estimates.'
                  }
                ].map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAnswers({ ...answers, preferredTimeline: opt.id as any })}
                    className={`w-full p-4 text-left rounded-2xl border transition-all cursor-pointer ${
                      answers.preferredTimeline === opt.id
                        ? 'bg-sky-50/80 border-sky-400 ring-1 ring-sky-300 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-900">{opt.label}</span>
                      {answers.preferredTimeline === opt.id && (
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: RESULTS SCREEN */}
          {currentStep === 5 && result && (
            <div className="space-y-6 animate-in fade-in duration-300">
              
              {/* Score & Primary Recommendation Card */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-sky-50 via-white to-slate-50 border border-sky-200/80 shadow-md space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sky-100">
                  <div>
                    <span className="text-[11px] font-bold text-sky-700 tracking-wider uppercase">
                      Assessment Result
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                      {result.primaryTreatment.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-sky-100 shadow-sm">
                    <div className="text-right">
                      <div className="text-xs text-slate-500">Candidacy Score</div>
                      <div className="text-lg font-bold text-sky-600 font-mono tabular-nums">{result.score}/100</div>
                    </div>
                    <Award className="w-7 h-7 text-sky-500" />
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {result.primaryTreatment.description}
                </p>

                {/* Treatment Metrics */}
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Estimated Duration</span>
                    <span className="font-semibold text-slate-800">{result.primaryTreatment.projectedDuration}</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-100">
                    <span className="text-slate-400 block mb-0.5">Primary Outcome</span>
                    <span className="font-semibold text-slate-800">{result.primaryTreatment.keyBenefit}</span>
                  </div>
                </div>
              </div>

              {/* Complementary Treatments & Clinical Highlights */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Recommended Treatment Plan & Inclusions
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {result.candidacyHighlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 bg-slate-50 rounded-xl text-slate-700">
                      <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                  {result.complementaryTreatments.map((comp, i) => (
                    <div key={i} className="flex items-start gap-2 p-2.5 bg-sky-50/50 rounded-xl text-sky-900 border border-sky-100/60">
                      <ToothIcon className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Doctor's Note */}
              <div className="p-4 bg-slate-50/80 rounded-2xl border border-slate-200/70 text-xs text-slate-600 leading-relaxed italic">
                "{result.doctorNote}"
              </div>

              {/* Action Buttons on Result */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onApplyToBooking(result);
                    onClose();
                  }}
                  className="w-full sm:w-auto flex-1 py-3.5 px-6 text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 rounded-xl shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Transfer Results into Appointment Booking</span>
                </button>

                <button
                  type="button"
                  onClick={resetQuiz}
                  className="py-3 px-4 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>

            </div>
          )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Modal Navigation Footer (Steps 1 to 4) */}
        {currentStep <= 4 && (
          <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-200/80 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            ) : <div />}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCalculate}
                className="px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 rounded-lg flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <ToothIcon className="w-3.5 h-3.5 text-sky-100" />
                <span>Generate My Smile Profile</span>
              </button>
            )}
          </div>
        )}

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
