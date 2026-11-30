import React from 'react';
import { Star, Check } from 'lucide-react';
import { KineticHeading, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives.tsx';

interface Testimonial {
  name: string;
  location: string;
  treatment: string;
  quote: string;
  timeframe: string;
  dentist: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Julianne Vance-Mercer',
    location: 'San Francisco, CA',
    treatment: '8 Upper Handcrafted E.max Veneers',
    quote: 'I had hidden my smile in photos for nearly a decade due to chipped edges and discoloration. Dr. Vance was remarkably gentle, and the trial smile mockup gave me complete peace of mind before anything was bonded. The results look so breathtakingly natural that even my closest friends just thought I came back from vacation glowing.',
    timeframe: 'Completed in 2 weeks',
    dentist: 'Dr. Elena Vance',
    avatar: '/images/lifestyle-1.jpg'
  },
  {
    name: 'Marcus Sterling',
    location: 'Palo Alto, CA',
    treatment: 'Invisalign Comprehensive + Laser Whitening',
    quote: 'As an executive, I could not wear traditional braces. Dr. Chen mapped my entire 9-month journey with 3D ClinCheck. Being able to do virtual check-ins with DentalMonitoring meant I only had to visit the studio 4 times total. The noise-canceling headphones made appointments feel like a quiet break in my day.',
    timeframe: '9 months total therapy',
    dentist: 'Dr. Julian Chen',
    avatar: '/images/lifestyle-2.jpg'
  },
  {
    name: 'Serena Lin, MD',
    location: 'Marin County, CA',
    treatment: 'Cosmetic Composite Bonding & Gum Contouring',
    quote: 'Being a physician, I pay immense attention to sterility and biomimetic preservation. AuraSmile is without question the most sophisticated dental practice I have experienced. In a single 90-minute visit, Dr. Vance closed my front diastema without any drilling. It has elevated my confidence profoundly.',
    timeframe: 'Single 90-minute visit',
    dentist: 'Dr. Elena Vance',
    avatar: '/images/lifestyle-3.jpg'
  }
];

export const PatientTestimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <Reveal y={12}>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-sky-800 tracking-wider uppercase">
              <span>Verified Transformations</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Real Patient Experiences</span>
            </div>
          </Reveal>
          <KineticHeading
            as="h2"
            text="Trusted by Hundreds of Radiant Smiles"
            accentPhrase="Radiant Smiles"
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
          />
          <Reveal y={14} delay={0.14}>
            <p className="text-slate-600 text-base font-normal">
              Read firsthand stories from patients who transformed their confidence in our serene boutique sanctuary.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Reviews with Patient Portraits */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <StaggerItem key={i} className="h-full">
              <div className="h-full bg-slate-50/80 p-7 rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-sky-200 transition-all duration-300 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Rating stars & verified label */}
                  <div className="flex items-center justify-between">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-semibold text-sky-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-sky-600" />
                      <span>Verified Patient</span>
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>

                {/* Attribution with Portrait */}
                <div className="pt-4 border-t border-slate-200/70 flex items-center gap-3.5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
                  />
                  <div>
                    <div className="font-bold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-sky-700 font-medium">{t.treatment}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {t.location} · {t.timeframe}
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

      </div>
    </section>
  );
};
