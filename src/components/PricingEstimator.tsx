import React, { useState, useMemo } from 'react';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { calculateDentalEstimate, PricingOptions, BASE_TREATMENT_PRICES } from '../utils/pricingCalculator.ts';
import { KineticHeading, Reveal, AnimatedNumber, MagneticButton } from './MotionPrimitives.tsx';

interface PricingEstimatorProps {
  onBookWithEstimate: (treatmentName: string, estimatedMonthly: number) => void;
}

export const PricingEstimator: React.FC<PricingEstimatorProps> = ({ onBookWithEstimate }) => {
  const [treatmentId, setTreatmentId] = useState<PricingOptions['treatmentId']>('veneers');
  const [units, setUnits] = useState<number>(6);
  const [materialTier, setMaterialTier] = useState<PricingOptions['materialTier']>('premium');
  const [hasInsurance, setHasInsurance] = useState<boolean>(false);
  const [insuranceType, setInsuranceType] = useState<PricingOptions['insuranceCoverageType']>('none');
  const [hasMembershipClub, setHasMembershipClub] = useState<boolean>(false);
  const [financingMonths, setFinancingMonths] = useState<PricingOptions['financingMonths']>(24);
  const [downPayment, setDownPayment] = useState<number>(1000);

  // Sync unit constraints when switching treatments
  const handleTreatmentChange = (newTreatment: PricingOptions['treatmentId']) => {
    setTreatmentId(newTreatment);
    const meta = BASE_TREATMENT_PRICES[newTreatment];
    if (meta) {
      if (newTreatment === 'invisalign') {
        setUnits(2);
        setInsuranceType('ortho_allowance');
      } else if (newTreatment === 'whitening') {
        setUnits(1);
        setInsuranceType('none');
      } else if (newTreatment === 'makeover') {
        setUnits(1);
        setInsuranceType('none');
      } else {
        setUnits(6);
        setInsuranceType('none');
      }
    }
  };

  const estimate = useMemo(() => {
    return calculateDentalEstimate({
      treatmentId,
      units,
      materialTier,
      hasInsurance,
      insuranceCoverageType: hasInsurance ? insuranceType : 'none',
      hasMembershipClub,
      financingMonths,
      downPayment
    });
  }, [treatmentId, units, materialTier, hasInsurance, insuranceType, hasMembershipClub, financingMonths, downPayment]);

  const currentMeta = BASE_TREATMENT_PRICES[treatmentId];

  return (
    <section id="pricing" className="relative py-20 lg:py-28 bg-slate-900 text-white overflow-hidden border-t border-slate-800">
      {/* Subtle Ambient Background Portrait & Soft Scrim for Warmth and Depth */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <img
          src="/images/financing-portrait.jpg"
          alt="Relaxed smiling AuraSmile patient"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center blur-xs scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-sky-950/90" />
        <div
          aria-hidden="true"
          className="aura-orb pointer-events-none absolute -top-24 right-12 w-[420px] h-[420px] rounded-full bg-sky-400/20 blur-[130px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Split Showcase Banner: High-Resolution Patient Portrait + Financial Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white/[0.04] backdrop-blur-md rounded-3xl border border-white/10 p-5 sm:p-7 shadow-2xl">
          
          {/* Left: Gorgeous High-Resolution Portrait of a Relaxed, Smiling Patient */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[320px] rounded-2xl overflow-hidden border border-white/15">
            <img
              src="/images/financing-portrait.jpg"
              alt="Relaxed smiling patient reviewing transparent cosmetic dental financing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300 uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Concierge Financial Assurance</span>
              </div>
              <p className="text-xs sm:text-sm text-white font-medium leading-snug">
                “Knowing the exact monthly investment upfront—with zero hidden lab fees—made my veneer journey completely stress-free.”
              </p>
              <p className="text-[11px] text-slate-300">
                — Clara V., 6 Upper E.max® Veneers ($218/mo on 24-Month Plan)
              </p>
            </div>
          </div>

          {/* Right: Editorial Heading & Transparency Commitments */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5 lg:pl-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-300 tracking-wider uppercase">
              <span>Radical Transparency</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Zero Surprise Invoicing</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>0% Promotional APR</span>
            </div>

            <KineticHeading
              as="h2"
              text="Interactive Treatment & Financing Estimator"
              accentPhrase="Financing Estimator"
              accentClassName="aura-text-shimmer-light"
              className="text-3xl sm:text-4xl font-bold text-white tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
            />

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We believe investing in your confidence should feel empowering, clear, and predictable. Customize your treatment parameters below to view real-time ceramic fees, PPO orthodontic benefits, and monthly payment options.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-sky-300">All-Inclusive Fee</div>
                <p className="text-[11px] text-slate-300 mt-0.5">Includes 3D scans, wax-up mockups, temporaries & nightguard</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-sky-300">0% APR for 12 Mos</div>
                <p className="text-[11px] text-slate-300 mt-0.5">Interest-free promotional plans via CareCredit & Cherry</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-xs font-bold text-sky-300">Soft Credit Check</div>
                <p className="text-[11px] text-slate-300 mt-0.5">Pre-qualify in 60 seconds with zero impact to your credit score</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Split Calculator Layout: Light Interactive Controls + Dark Transparent Cost Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (col-span-7) */}
          <div className="lg:col-span-7 bg-white text-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl space-y-7">
            
            {/* 1. Treatment Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                1. Select Cosmetic Procedure
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'veneers', label: 'Porcelain Veneers' },
                  { id: 'invisalign', label: 'Invisalign Aligners' },
                  { id: 'whitening', label: 'Laser Whitening' },
                  { id: 'bonding', label: 'Composite Bonding' },
                  { id: 'makeover', label: 'Full Smile Zone' }
                ].map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTreatmentChange(item.id as any)}
                    className={`py-2.5 px-3 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer whitespace-nowrap ${
                      treatmentId === item.id
                        ? 'bg-sky-50 border-sky-500 text-sky-950 ring-1 ring-sky-400 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Units Slider */}
            {currentMeta && currentMeta.maxUnits > 1 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="units-slider" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    2. Number of {currentMeta.unitLabel}
                  </label>
                  <span className="text-sm font-bold text-sky-700 font-mono tabular-nums">
                    {units} {units === 1 ? currentMeta.unitLabel.replace(/s$/, '') : currentMeta.unitLabel}
                  </span>
                </div>
                <input
                  id="units-slider"
                  type="range"
                  min={currentMeta.minUnits}
                  max={currentMeta.maxUnits}
                  step={1}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono tabular-nums">
                  <span>{currentMeta.minUnits} {currentMeta.unitLabel}</span>
                  <span>{currentMeta.maxUnits} {currentMeta.unitLabel}</span>
                </div>
              </div>
            )}

            {/* 3. Ceramic / Material Tier Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                3. Ceramic Engineering & Artistry Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', label: 'Classic Feldspathic', sub: 'Natural optical beauty' },
                  { id: 'premium', label: 'E.max Lithium Disilicate', sub: 'High tensile strength & clarity' },
                  { id: 'ultra-handcrafted', label: 'Master Ceramist Layered', sub: 'Bespoke hand-crafted enamel depth' }
                ].map(tier => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setMaterialTier(tier.id as any)}
                    className={`p-3.5 text-left rounded-xl border text-xs transition-all cursor-pointer ${
                      materialTier === tier.id
                        ? 'bg-sky-50 border-sky-500 text-sky-950 ring-1 ring-sky-400'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-semibold text-slate-900">{tier.label}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{tier.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Dental Insurance & VIP Club Discounts */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                4. Courtesy Benefits & Dental Insurance
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Insurance toggle */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  hasInsurance ? 'bg-sky-50/60 border-sky-300' : 'bg-slate-50/70 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="apply-insurance-checkbox" className="text-xs font-semibold text-slate-800 cursor-pointer">
                      Apply Dental Insurance
                    </label>
                    <input
                      id="apply-insurance-checkbox"
                      type="checkbox"
                      checked={hasInsurance}
                      onChange={(e) => setHasInsurance(e.target.checked)}
                      className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 accent-sky-600 cursor-pointer"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    Estimated lifetime orthodontic or restorative allowance applied to your copay.
                  </p>

                  {hasInsurance && (
                    <select
                      aria-label="Insurance coverage type"
                      value={insuranceType}
                      onChange={(e) => setInsuranceType(e.target.value as any)}
                      className="mt-2.5 w-full text-xs bg-white border border-slate-300 rounded-lg p-1.5 text-slate-700"
                    >
                      <option value="ortho_allowance">Orthodontic Lifetime Benefit (up to $2,000)</option>
                      <option value="restorative_copay">Restorative Repair Copay (up to $1,200)</option>
                    </select>
                  )}
                </div>

                {/* VIP Membership Club toggle */}
                <div className={`p-4 rounded-2xl border transition-all ${
                  hasMembershipClub ? 'bg-sky-50/60 border-sky-300' : 'bg-slate-50/70 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="vip-club-checkbox" className="text-xs font-semibold text-slate-800 cursor-pointer">
                      AuraSmile VIP Club (15% Off)
                    </label>
                    <input
                      id="vip-club-checkbox"
                      type="checkbox"
                      checked={hasMembershipClub}
                      onChange={(e) => setHasMembershipClub(e.target.checked)}
                      className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 accent-sky-600 cursor-pointer"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500 leading-tight">
                    In-house patient savings membership saving a direct 15% courtesy reduction on cosmetic care.
                  </p>
                </div>
              </div>
            </div>

            {/* 5. Financing & Down Payment */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                5. Monthly Payment Term & Down Payment
              </label>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { months: 12, apr: '0% APR' },
                  { months: 24, apr: '5.9% APR' },
                  { months: 36, apr: '8.9% APR' },
                  { months: 48, apr: '10.9% APR' }
                ].map(term => (
                  <button
                    key={term.months}
                    type="button"
                    onClick={() => setFinancingMonths(term.months as any)}
                    className={`py-2.5 px-1 text-center rounded-xl border text-xs transition-all cursor-pointer ${
                      financingMonths === term.months
                        ? 'bg-sky-50 border-sky-500 text-sky-950 ring-1 ring-sky-400 font-bold'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div>{term.months} Mo</div>
                    <div className="text-[10px] text-sky-700">{term.apr}</div>
                  </button>
                ))}
              </div>

              {/* Down payment control */}
              <div className="pt-2 flex items-center justify-between">
                <label htmlFor="down-payment-input" className="text-xs text-slate-600">
                  Initial Down Payment:
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono">$</span>
                  <input
                    id="down-payment-input"
                    type="number"
                    min={0}
                    max={estimate.netPatientCost}
                    step={250}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Math.max(0, Number(e.target.value)))}
                    className="w-28 text-xs font-mono tabular-nums p-2 border border-slate-300 rounded-lg text-slate-800"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Real-time Calculation Summary Card (col-span-5) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 text-white p-7 sm:p-8 rounded-3xl shadow-2xl border border-sky-400/30 space-y-6">
            
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">
                  Estimate Breakdown
                </span>
                <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                  {treatmentId.toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl font-bold font-['Outfit',sans-serif] mt-1">
                Transparent Cost Profile
              </h3>
            </div>

            {/* Line items with smooth rolling tabular numbers */}
            <div className="space-y-3 text-xs pt-3 border-t border-slate-800">
              <div className="flex justify-between text-slate-300">
                <span>Base fee per {currentMeta?.unitLabel.replace(/s$/, '') || 'unit'}:</span>
                <AnimatedNumber value={estimate.basePricePerUnit} prefix="$" className="font-mono tabular-nums" />
              </div>
              
              <div className="flex justify-between text-slate-300">
                <span>Treatment Subtotal ({units} {units === 1 ? currentMeta?.unitLabel.replace(/s$/, '') : currentMeta?.unitLabel}):</span>
                <AnimatedNumber value={estimate.totalSubtotal} prefix="$" className="font-mono tabular-nums" />
              </div>

              {estimate.membershipDiscount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>VIP Club Discount (15%):</span>
                  <AnimatedNumber value={estimate.membershipDiscount} prefix="-$" className="font-mono tabular-nums" />
                </div>
              )}

              {estimate.estimatedInsuranceCoverage > 0 && (
                <div className="flex justify-between text-sky-300">
                  <span>Estimated Insurance Benefit:</span>
                  <AnimatedNumber value={estimate.estimatedInsuranceCoverage} prefix="-$" className="font-mono tabular-nums" />
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex justify-between text-sm font-bold text-white">
                <span>Net Patient Responsibility:</span>
                <AnimatedNumber value={estimate.netPatientCost} prefix="$" className="font-mono tabular-nums text-lg text-sky-200" />
              </div>
            </div>

            {/* Prominent Monthly Payment Hero Display */}
            <div className="p-5 rounded-2xl bg-sky-500/10 border border-sky-400/25 space-y-1">
              <div className="text-[11px] text-sky-200 uppercase tracking-wider font-semibold">
                Estimated Monthly Investment ({financingMonths} Months @ {estimate.aprPercent}% APR)
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums">
                <AnimatedNumber value={estimate.monthlyPayment} prefix="$" />
                <span className="text-sm font-normal text-slate-300"> /mo</span>
              </div>
              <p className="text-[11px] text-slate-300 mt-1">
                After ${Math.min(downPayment, estimate.netPatientCost).toLocaleString()} initial deposit · Zero hard credit pull
              </p>
            </div>

            {/* Booking Action */}
            <div className="pt-1">
              <MagneticButton
                onClick={() => onBookWithEstimate(treatmentId, estimate.monthlyPayment)}
                className="aura-btn-sheen w-full py-4 px-6 text-sm font-semibold text-slate-950 bg-gradient-to-r from-sky-200 via-white to-sky-100 hover:from-white hover:to-sky-200 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer font-['Outfit',sans-serif] group"
              >
                <span>Lock In Estimate with Consultation</span>
                <ArrowRight className="w-4 h-4 text-sky-900 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
            </div>

            {/* Trust disclaimer */}
            <div className="text-[11px] text-slate-400 leading-relaxed">
              *Includes complimentary 3D iTero scan, diagnostic wax-up, gentle local anesthesia, post-op adjustments, and custom nightguard.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
