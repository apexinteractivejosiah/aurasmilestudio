import React from 'react';
import { Calendar, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SmileSlider } from './SmileSlider.tsx';
import { ToothIcon } from './ToothIcon.tsx';
import {
  KineticHeading,
  Reveal,
  StaggerGroup,
  StaggerItem,
  MagneticButton,
  LUXURY_EASE,
} from './MotionPrimitives.tsx';

interface HeroProps {
  onOpenAssessment: () => void;
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAssessment, onOpenBooking }) => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/70">
      {/* 1. Light-and-Airy Luxury Dental Lounge Background Image with Soft Blur */}
      <div className="absolute inset-0 -z-20 overflow-hidden bg-sky-50">
        <img
          src="/images/hero-lounge.jpg"
          alt="AuraSmile luxury cosmetic dentistry lounge and treatment sanctuary"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-102 blur-[1.5px] opacity-65"
        />
        {/* Layered Light-and-Airy Powder Blue & Crisp White Scrims for WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/92 via-white/80 to-sky-50/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/90" />
        {/* Breathing Ambient Powder-Blue Light Orbs */}
        <div
          aria-hidden="true"
          className="aura-orb pointer-events-none absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-sky-300/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="aura-orb-delayed pointer-events-none absolute -bottom-28 right-8 w-[460px] h-[460px] rounded-full bg-cyan-200/30 blur-[120px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        
        {/* Main 2-Column Desktop Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Proposition & CTAs (col-span-6) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Unboxed clean metadata kicker */}
            <Reveal immediate y={12} delay={0.05}>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-800 tracking-wide uppercase">
                <span>Aesthetic Dental Sanctuary</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>San Francisco & Beverly Hills</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>Biomimetic Ceramics</span>
              </div>
            </Reveal>

            {/* Kinetic Word-Rise Headline with Luminous Shimmer Accent */}
            <KineticHeading
              as="h1"
              immediate
              delay={0.08}
              text="Artistry in porcelain. Precision in alignment. Designed for your life."
              accentPhrase="Designed for your life."
              className="text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
            />

            {/* Calming, empathetic body copy */}
            <Reveal immediate y={16} delay={0.34}>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl font-normal">
                Experience modern cosmetic dentistry in a serene, sun-drenched clinical sanctuary. We craft hand-layered E.max® porcelain veneers, Invisalign® clear aligner therapy, and 3D digital smile mockups calibrated to your natural facial proportions.
              </p>
            </Reveal>

            {/* Primary & Secondary Action CTAs */}
            <Reveal immediate y={16} delay={0.44}>
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <MagneticButton
                  onClick={onOpenAssessment}
                  className="aura-btn-sheen px-6 py-4 text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 rounded-xl shadow-lg shadow-sky-600/25 transition-colors flex items-center justify-center gap-2.5 cursor-pointer group whitespace-nowrap"
                >
                  <ToothIcon className="w-4 h-4 text-sky-100 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                  <span>Take 2-Min Smile Assessment</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenBooking}
                  strength={0.12}
                  className="px-6 py-4 text-sm font-semibold text-slate-800 bg-white/95 hover:bg-white border border-slate-300 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer hover:border-sky-400 whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4 text-sky-600" />
                  <span>Book In-Studio Consult</span>
                </MagneticButton>
              </div>
            </Reveal>

            {/* Lead Clinicians & Verified Trust Strip */}
            <Reveal immediate y={14} delay={0.54}>
              <div className="pt-5 border-t border-slate-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    <img
                      src="/images/dr-vance.jpg"
                      alt="Dr. Elena Vance, DDS"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform duration-300 hover:scale-110 hover:z-10"
                    />
                    <img
                      src="/images/dr-chen.jpg"
                      alt="Dr. Julian Chen, DMD"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform duration-300 hover:scale-110 hover:z-10"
                    />
                    <img
                      src="/images/lifestyle-3.jpg"
                      alt="Patient Concierge Director"
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-sm transition-transform duration-300 hover:scale-110 hover:z-10"
                    />
                  </div>
                  <div className="text-xs">
                    <div className="font-semibold text-slate-900">Led by Dr. Elena Vance & Dr. Julian Chen</div>
                    <div className="text-slate-600">AACD Accredited Fellow · Invisalign® Diamond Plus</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs">
                  <div className="flex text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                  </div>
                  <span className="font-bold text-slate-900 tabular-nums">4.98</span>
                  <span className="text-slate-500">(680+ patient reviews)</span>
                </div>
              </div>
            </Reveal>

          </div>

          {/* Right Column: Photorealistic Interactive Before/After Smile Preview (col-span-6) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.2, ease: LUXURY_EASE }}
            className="lg:col-span-6 flex flex-col items-center"
          >
            <div className="w-full bg-white/95 backdrop-blur-md p-5 sm:p-6 rounded-3xl border border-sky-200/80 shadow-2xl shadow-sky-950/10">
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                    Interactive Smile Preview
                  </h2>
                  <p className="text-xs text-slate-500">
                    Drag the divider to compare real pre-treatment enamel vs. hand-layered porcelain
                  </p>
                </div>
                <span className="text-xs font-semibold text-sky-700 shrink-0">
                  Macro Clinical View
                </span>
              </div>
              <SmileSlider />
            </div>
          </motion.div>

        </div>

        {/* Full-Width 4-Column Architectural Visual Highlights Strip */}
        <StaggerGroup immediate delay={0.35} stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {[
            {
              img: '/images/scanner-device.jpg',
              title: 'iTero Element™ 5D Scanning',
              sub: 'Zero messy putty impressions · 60-second optical 3D mapping'
            },
            {
              img: '/images/step-mockup.jpg',
              title: 'In-Mouth Trial Smile Preview',
              sub: 'Test-drive your new smile proportions before final bonding'
            },
            {
              img: '/images/smile-after.jpg',
              title: 'Master Ceramist E.max® Lab',
              sub: '0.3mm micro-thin veneers with biomimetic edge translucency'
            },
            {
              img: '/images/financing-portrait.jpg',
              title: '0% APR Concierge Financing',
              sub: 'Transparent monthly plans with instant soft-credit check'
            }
          ].map((card, idx) => (
            <StaggerItem key={idx}>
              <div className="group relative bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 p-3 flex items-center gap-3.5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-sky-300 transition-all duration-300">
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-100">
                  <img
                    src={card.img}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{card.title}</div>
                  <p className="text-[11px] text-slate-500 leading-snug line-clamp-2 mt-0.5">{card.sub}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

      </div>
    </section>
  );
};
