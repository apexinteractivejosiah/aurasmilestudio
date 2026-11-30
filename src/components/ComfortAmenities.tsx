import React from 'react';
import { Headphones, SunMedium, Heart } from 'lucide-react';
import { KineticHeading, Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives.tsx';

export const ComfortAmenities: React.FC = () => {
  const amenities = [
    {
      icon: Headphones,
      img: '/images/step-scan.jpg',
      title: 'Acoustic Isolation & Bose Soundscapes',
      desc: 'Slip into Bose QuietComfort noise-canceling headphones with curated binaural beats, ambient soundscapes, or 4K ceiling cinema displays so you never hear clinical instrumentation.'
    },
    {
      icon: SunMedium,
      img: '/images/hero-lounge.jpg',
      title: 'Organic French Lavender Aromatherapy',
      desc: 'Steamed organic lavender-infused towels and weighted cashmere throws are prepared chairside before every visit, replacing clinical sterility with warm boutique tranquility.'
    },
    {
      icon: Heart,
      img: '/images/step-mockup.jpg',
      title: 'Computer-Guided Painless Comfort',
      desc: 'From The Wand® computer-regulated micro-anesthesia to gentle nitrous oxide relaxation, you remain in complete control of your pace at every moment.'
    }
  ];

  return (
    <section id="amenities" className="py-20 lg:py-24 bg-gradient-to-b from-sky-50/70 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <Reveal y={12}>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-sky-800 tracking-wider uppercase">
              <span>Boutique Sanctuary</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Zero Dental Anxiety</span>
            </div>
          </Reveal>
          <KineticHeading
            as="h2"
            text="Reimagined with Complete Serenity in Mind"
            accentPhrase="Complete Serenity"
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
          />
          <Reveal y={14} delay={0.14}>
            <p className="text-slate-600 text-base font-normal">
              We understand dental visits can provoke apprehension. Our studio replaces cold clinical sterility with natural daylight, acoustic isolation, and dedicated sensory comforts.
            </p>
          </Reveal>
        </div>

        {/* 3-Column Visual Bento Amenities */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {amenities.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <StaggerItem key={idx} className="h-full">
                <div className="group h-full bg-white rounded-3xl border border-sky-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-sky-300/80 transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    <img
                      src={item.img}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-sm text-sky-600 flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

      </div>
    </section>
  );
};
