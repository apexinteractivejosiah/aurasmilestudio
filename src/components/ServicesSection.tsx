import React, { useState } from 'react';
import { ChevronDown, Check, Clock, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';
import {
  KineticHeading,
  Reveal,
  StaggerGroup,
  StaggerItem,
  MagneticButton,
  LUXURY_EASE,
} from './MotionPrimitives.tsx';

interface FAQItem {
  q: string;
  a: string;
}

interface ProcedureStep {
  step: string;
  title: string;
  desc: string;
  image: string;
  caption: string;
}

interface ServiceData {
  id: 'veneers' | 'invisalign' | 'whitening' | 'bonding';
  name: string;
  kicker: string;
  tagline: string;
  description: string;
  heroImage: string;
  heroCaption: string;
  candidateCriteria: string[];
  procedureSteps: ProcedureStep[];
  faqs: FAQItem[];
  turnaroundTime: string;
  longevity: string;
  anesthesiaLevel: string;
}

const SERVICES_CATALOG: ServiceData[] = [
  {
    id: 'veneers',
    name: 'Handcrafted Porcelain Veneers',
    kicker: 'Permanent Ceramic Artistry',
    tagline: 'Custom-sculpted E.max® & feldspathic micro-facings engineered to harmonize with your facial architecture.',
    description: 'Our bespoke porcelain veneers are masterfully layered by world-renowned dental ceramists using ultra-durable lithium disilicate. We practice minimal-prep biomimetic techniques that preserve up to 90% of your healthy natural enamel while permanently perfecting tooth proportion, symmetry, and optical translucency.',
    heroImage: '/images/smile-after.jpg',
    heroCaption: '10 Upper Hand-Layered E.max® Veneers · Natural Incisal Translucency',
    turnaroundTime: '2 to 3 appointments (14 days)',
    longevity: '15 to 20+ years with routine care',
    anesthesiaLevel: 'Gentle localized comfort / optional relaxation',
    candidateCriteria: [
      'Gaps, diastemas, or uneven tooth spacing',
      'Worn down, short, or chipped incisal edges',
      'Intrinsic discoloration resistant to laser bleaching',
      'Desire for permanent, camera-ready smile symmetry'
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Digital Smile Design & 3D Scan',
        desc: 'We capture high-definition iTero 5D optical scans and studio facial portraits to architect your ideal tooth proportions before touching a single tooth.',
        image: '/images/scanner-device.jpg',
        caption: 'Optical 3D Intraoral Mapping'
      },
      {
        step: '02',
        title: 'Trial Smile Mockup in Mouth',
        desc: 'You "test drive" a temporary composite replica of your new smile directly in your mouth to verify speech, lip support, and shade in natural daylight.',
        image: '/images/step-mockup.jpg',
        caption: 'In-Studio Aesthetic Fitting'
      },
      {
        step: '03',
        title: 'Master Ceramic Bonding',
        desc: 'Your custom hand-layered porcelain veneers are permanently bonded under high-magnification loupes for a seamless, lifelike enamel finish.',
        image: '/images/smile-after.jpg',
        caption: 'Final Glazed E.max® Porcelain'
      }
    ],
    faqs: [
      {
        q: 'Do veneers ruin your natural teeth?',
        a: 'No. At AuraSmile, we practice conservative biomimetic dentistry. In most cases, we perform ultra-conservative "minimal-prep" or "no-prep" smoothing of less than 0.3mm to 0.5mm of enamel—roughly the thickness of a contact lens—ensuring the vast majority of your healthy natural tooth remains completely intact.'
      },
      {
        q: 'How long do porcelain veneers last?',
        a: 'Clinical studies show that high-grade E.max lithium disilicate veneers have a 95%+ success rate past 15 to 20 years. Because medical-grade porcelain is glazed at over 1,600°F, it is completely non-porous and will never stain from coffee, red wine, or berries.'
      },
      {
        q: 'Does the veneer procedure hurt?',
        a: 'The procedure is completely pain-free. We use computer-assisted painless numbing and offer relaxation amenities including warm lavender neck wraps and Bose noise-canceling headphones.'
      },
      {
        q: 'Can veneers pop off while eating?',
        a: 'When chemically bonded to enamel with modern silane coupling agents, the bond strength exceeds that of natural enamel-to-dentin junctions. You can enjoy crisp apples, crusty artisan bread, and everyday dining with total confidence.'
      }
    ]
  },
  {
    id: 'invisalign',
    name: 'Invisalign® Clear Aligner Therapy',
    kicker: 'Discreet Biomechanical Orthodontics',
    tagline: 'Straighten teeth seamlessly with virtually invisible, custom-milled SmartTrack® aligners.',
    description: 'As a Diamond Plus Invisalign Provider—the top 1% of practices nationwide—Dr. Julian Chen uses 3D ClinCheck® biomechanical algorithms to move roots gently and predictably in up to 40% less time than traditional orthodontics.',
    heroImage: '/images/invisalign-feature.jpg',
    heroCaption: 'Invisalign® SmartTrack Clear Aligner · Laser-Trimmed to Your Gumline',
    turnaroundTime: '6 to 12 months (Accelerated protocol)',
    longevity: 'Permanent with 4 sets of Vivera® retainers',
    anesthesiaLevel: 'Zero anesthesia or needles required',
    candidateCriteria: [
      'Mild to complex crowding, overlapping, or crossbites',
      'Unwanted spacing or midline asymmetry',
      'Orthodontic relapse after childhood braces',
      'Executives and brides seeking invisible correction'
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Digital Smile Design & 3D Scan',
        desc: 'Zero goopy putty impressions. In 60 seconds, our optical laser wand captures 6,000 frames per second to render a 3D digital twin of your bite.',
        image: '/images/scanner-device.jpg',
        caption: '60-Second iTero 5D Scan'
      },
      {
        step: '02',
        title: 'Trial Smile Mockup in Mouth',
        desc: 'Watch a week-by-week 3D animation of how each tooth will move into alignment and preview your projected outcome on our studio display.',
        image: '/images/invisalign-feature.jpg',
        caption: 'ClinCheck® 3D Simulation'
      },
      {
        step: '03',
        title: 'Master Ceramic Bonding',
        desc: 'Upon completing your aligner series, we perform complimentary enameloplasty edge smoothing and in-studio whitening for a flawless finish.',
        image: '/images/lifestyle-1.jpg',
        caption: 'Completed Aligner + Whitening Finish'
      }
    ],
    faqs: [
      {
        q: 'How many hours per day do I have to wear Invisalign aligners?',
        a: 'For optimal movement and on-time results, aligners should be worn 20 to 22 hours per day. You remove them freely whenever dining, enjoying hot beverages, or brushing and flossing.'
      },
      {
        q: 'Will Invisalign affect my speech or cause a lisp?',
        a: 'Most patients notice a subtle adjustment for the first 24 to 48 hours as the tongue adapts to the ultra-thin 0.75mm SmartTrack material. Within two days, speech is completely natural during meetings and presentations.'
      },
      {
        q: 'How often do I need to visit the studio?',
        a: 'Because we integrate DentalMonitoring™ smartphone AI scans, you only visit our studio once every 8 to 10 weeks for a 20-minute progress check.'
      },
      {
        q: 'Does dental insurance cover Invisalign?',
        a: 'Yes! Most PPO dental plans include an adult orthodontic benefit covering $1,500 to $2,500 of Invisalign treatment. Our concierge verifies your exact coverage upfront.'
      }
    ]
  },
  {
    id: 'whitening',
    name: 'AuraGlow Medical Laser Whitening',
    kicker: 'Zero-Sensitivity Radiance',
    tagline: 'Lift deep intrinsic enamel stains up to 8 shades lighter in a single 60-minute sanctuary session.',
    description: 'Unlike over-the-counter strips that dehydrate teeth, our cold-diode blue laser whitening activates a pH-balanced hydrogen peroxide gel infused with amorphous calcium phosphate (ACP) and nano-hydroxyapatite, remineralizing enamel while lifting decades of staining.',
    heroImage: '/images/lifestyle-1.jpg',
    heroCaption: 'Immediate 8-Shade Enamel Brightening · Infused with Nano-Hydroxyapatite',
    turnaroundTime: 'Single 60-minute lounge visit',
    longevity: '1 to 3 years with custom touch-up trays',
    anesthesiaLevel: 'Zero anesthesia needed · Desensitizing gel included',
    candidateCriteria: [
      'Staining from espresso, matcha, red wine, or aging',
      'Upcoming wedding, gala, or portrait session',
      'Pre-veneer or post-Invisalign shade optimization'
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Digital Smile Design & 3D Scan',
        desc: 'We record your baseline Vita 3D-Master shade with a digital spectrophotometer and scan your arches for custom take-home maintenance trays.',
        image: '/images/step-scan.jpg',
        caption: 'Digital Spectrophotometer Shade Match'
      },
      {
        step: '02',
        title: 'Trial Smile Mockup in Mouth',
        desc: 'A soothing vitamin-E liquid gingival barrier isolates delicate gums before applying our pH-neutral whitening matrix.',
        image: '/images/step-bonding.jpg',
        caption: 'Cold-Laser Photo Activation'
      },
      {
        step: '03',
        title: 'Master Ceramic Bonding',
        desc: 'After three 15-minute light cycles, we polish the enamel with nano-hydroxyapatite serum to seal micro-tubules and lock in mirror-like gloss.',
        image: '/images/smile-after.jpg',
        caption: 'Remineralized High-Gloss Enamel'
      }
    ],
    faqs: [
      {
        q: 'Will my teeth feel sensitive after laser whitening?',
        a: 'Our AuraGlow protocol integrates potassium nitrate and nano-hydroxyapatite directly into the gel, sealing microscopic dentinal tubules immediately so 96% of patients report zero post-visit zingers.'
      },
      {
        q: 'How soon after whitening can I drink coffee?',
        a: 'Because we seal the enamel with a remineralizing mineral glaze at the end of your appointment, you only need to avoid dark pigments for 24 hours rather than the traditional 72 hours.'
      }
    ]
  },
  {
    id: 'bonding',
    name: 'Biomimetic Composite Bonding',
    kicker: 'Single-Visit Micro-Sculpting',
    tagline: 'Close gaps, lengthen worn edges, and repair chips in 90 minutes without any drilling.',
    description: 'Cosmetic composite bonding is pure freehand dental sculpture. Using Italian nano-hybrid ceramic-reinforced resins, Dr. Vance layers multiple opacities and tints directly onto untouched enamel, polishing the surface to an optical gloss indistinguishable from natural teeth.',
    heroImage: '/images/step-mockup.jpg',
    heroCaption: 'Zero-Drill Freehand Enamel Sculpting · Completed in 90 Minutes',
    turnaroundTime: 'Single 90-minute visit',
    longevity: '6 to 10 years with routine polishing',
    anesthesiaLevel: '100% painless · No injections or drilling',
    candidateCriteria: [
      'Chipped or jagged front incisor edges',
      'Small gaps (diastemas) between front teeth',
      'Undersized "peg" lateral incisors'
    ],
    procedureSteps: [
      {
        step: '01',
        title: 'Digital Smile Design & 3D Scan',
        desc: 'We map your ideal incisal edge curvature under polarized studio photography to match your natural dentin and enamel halo.',
        image: '/images/scanner-device.jpg',
        caption: 'Polarized Shade & Halo Analysis'
      },
      {
        step: '02',
        title: 'Trial Smile Mockup in Mouth',
        desc: 'Dr. Vance previews the proposed composite addition directly on your un-etched tooth so you can approve the exact length and contour.',
        image: '/images/step-mockup.jpg',
        caption: 'Reversible On-Tooth Preview'
      },
      {
        step: '03',
        title: 'Master Ceramic Bonding',
        desc: 'Multiple micro-layers of nano-ceramic resin are sculpted under 5x magnification and polished with diamond paste to a glass-like luster.',
        image: '/images/step-bonding.jpg',
        caption: 'Multi-Layer Diamond Polish'
      }
    ],
    faqs: [
      {
        q: 'Is cosmetic composite bonding completely reversible?',
        a: 'Yes. Because additive bonding requires zero removal of healthy tooth enamel, it is 100% conservative and can be effortlessly upgraded to porcelain veneers in the future.'
      },
      {
        q: 'How do I keep composite bonding looking bright?',
        a: 'During your routine 6-month hygiene visits at AuraSmile, our hygienists use specialized aluminum-oxide polishing pastes that restore the original high-luster shine in minutes.'
      }
    ]
  }
];

const LIFESTYLE_GALLERY = [
  {
    img: '/images/lifestyle-1.jpg',
    patient: 'Elena R., 32 · Creative Director',
    treatment: '8 Upper E.max® Porcelain Veneers',
    quote: '“For the first time in my adult life, I laugh with my whole heart without covering my mouth.”',
    span: 'lg:col-span-5'
  },
  {
    img: '/images/lifestyle-2.jpg',
    patient: 'Marcus T., 38 · Venture Partner',
    treatment: 'Invisalign® Diamond Protocol + Whitening',
    quote: '“Completely invisible during board meetings and finished 3 months ahead of schedule.”',
    span: 'lg:col-span-3'
  },
  {
    img: '/images/lifestyle-3.jpg',
    patient: 'Amara K., 29 · Architect',
    treatment: 'Biomimetic Edge Bonding & Laser Glow',
    quote: '“Zero drilling, zero pain, and done in a single lunch break.”',
    span: 'lg:col-span-4'
  },
  {
    img: '/images/lifestyle-4.jpg',
    patient: 'David & Claire S. · Napa Valley Wedding',
    treatment: 'Couples Pre-Wedding Smile Design',
    quote: '“Our wedding photographer kept asking who designed our smiles.”',
    span: 'lg:col-span-6'
  },
  {
    img: '/images/financing-portrait.jpg',
    patient: 'Sophia M., 41 · Pediatrician',
    treatment: '10 Minimal-Prep Feldspathic Veneers',
    quote: '“The translucency at the edges looks 100% like natural virgin enamel.”',
    span: 'lg:col-span-6'
  }
];

export const ServicesSection: React.FC<{ onBookConsult: () => void }> = ({ onBookConsult }) => {
  const [activeTab, setActiveTab] = useState<'veneers' | 'invisalign' | 'whitening' | 'bonding'>('veneers');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const currentService = SERVICES_CATALOG.find(s => s.id === activeTab) || SERVICES_CATALOG[0];

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <Reveal y={12}>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-sky-800 tracking-wider uppercase">
              <span>Clinical Excellence</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Precision Aesthetic Procedures</span>
            </div>
          </Reveal>
          <KineticHeading
            as="h2"
            text="Precision Treatments Crafted for Natural Perfection"
            accentPhrase="Natural Perfection"
            className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
          />
          <Reveal y={14} delay={0.14}>
            <p className="text-slate-600 text-base font-normal">
              Every procedure at AuraSmile is performed with conservative biomimetic principles, honoring your natural biology while delivering breathtaking aesthetic harmony.
            </p>
          </Reveal>
        </div>

        {/* Functional Interactive Service Switcher */}
        <div className="flex items-center justify-center">
          <div className="inline-flex p-1.5 bg-slate-100 rounded-2xl border border-slate-200/90 max-w-full overflow-x-auto shadow-inner">
            {SERVICES_CATALOG.map(service => {
              const isActive = activeTab === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(service.id);
                    setOpenFaqIndex(0);
                  }}
                  className={`relative px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-slate-900'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-service-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-xl shadow-sm border border-slate-200/70"
                    />
                  )}
                  <span className="relative z-10">
                    {service.name.split(' ')[0]} {service.name.includes('Porcelain') ? 'Veneers' : ''}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Service Showcase Container */}
        <div className="bg-gradient-to-b from-sky-50/50 via-white to-slate-50/70 rounded-3xl border border-sky-100 p-6 sm:p-10 shadow-lg shadow-slate-900/5 space-y-16">
          
          {/* Top Split: Service Details + High-Res Clinical Feature Photo & Fast Facts */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentService.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: LUXURY_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
            >
              
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                    {currentService.kicker}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                    {currentService.name}
                  </h3>
                  <p className="text-base font-medium text-slate-800 leading-snug">
                    {currentService.tagline}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {currentService.description}
                  </p>

                  {/* Candidate Criteria */}
                  <div className="pt-3">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
                      Ideal Candidate Profile:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                      {currentService.candidateCriteria.map((c, i) => (
                        <div key={i} className="flex items-start gap-2.5 bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs hover:border-sky-200 transition-colors">
                          <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    onClick={onBookConsult}
                    className="aura-btn-sheen px-6 py-3.5 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 rounded-xl shadow-md shadow-sky-600/20 transition-colors cursor-pointer flex items-center gap-2 whitespace-nowrap group"
                  >
                    <span>Schedule {currentService.name.split(' ')[0]} Consultation</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </MagneticButton>
                  <span className="text-xs text-slate-500">
                    Includes complimentary 3D digital outcome simulation
                  </span>
                </div>
              </div>

            {/* Right Side: High-Res Visual Showcase Card + Clinical Fast Facts */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-md overflow-hidden flex flex-col justify-between">
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                <img
                  src={currentService.heroImage}
                  alt={currentService.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white">
                  <div className="text-[11px] font-semibold text-sky-300 uppercase tracking-wider">
                    Verified AuraSmile Clinical Result
                  </div>
                  <div className="text-xs font-medium text-slate-100 mt-0.5">
                    {currentService.heroCaption}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider pb-2.5 border-b border-slate-100">
                  Clinical Fast Facts
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-slate-400 block">Treatment Timeline</span>
                      <span className="font-semibold text-slate-800">{currentService.turnaroundTime}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-slate-400 block">Expected Longevity</span>
                      <span className="font-semibold text-slate-800">{currentService.longevity}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                      <HeartHandshake className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-slate-400 block">Comfort Protocol</span>
                      <span className="font-semibold text-slate-800">{currentService.anesthesiaLevel}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            </motion.div>
          </AnimatePresence>

          {/* 2. UPGRADED 3-COLUMN PHOTOGRAPHIC PROCEDURE CARDS */}
          <div className="space-y-6 pt-4 border-t border-slate-200/70">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                  Clinical Precision Workflow
                </span>
                <h4 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit',sans-serif] mt-0.5">
                  The AuraSmile 3-Step Transformation Journey
                </h4>
              </div>
              <span className="text-xs text-slate-500">
                Every stage verified digitally and approved by you in-mouth
              </span>
            </div>

            <StaggerGroup key={`steps-${currentService.id}`} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {currentService.procedureSteps.map((s, idx) => (
                <StaggerItem key={idx} className="h-full">
                  <div className="group h-full bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-sky-300/80 transition-all duration-300 overflow-hidden flex flex-col">
                    {/* Realistic Photographic Header */}
                    <div className="relative h-52 w-full overflow-hidden bg-slate-900">
                      <img
                        src={s.image}
                        alt={s.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                      
                      {/* Editorial Step Number & Photo Caption */}
                      <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-slate-900 font-mono text-xs font-bold px-3 py-1 rounded-lg shadow-sm">
                        Step {s.step}
                      </div>
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-[11px] font-medium text-sky-200">
                        {s.caption}
                      </div>
                    </div>

                    {/* Card Text Body */}
                    <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h5 className="font-bold text-base text-slate-900 font-['Outfit',sans-serif]">
                          {s.step}. {s.title}
                        </h5>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* 3. "LIFESTYLE & CONFIDENCE" 5-IMAGE EDITORIAL MASONRY BREAK */}
          <div className="pt-8 border-t border-slate-200/80 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-700 uppercase tracking-wider">
                  <ToothIcon className="w-3.5 h-3.5 text-sky-600" />
                  <span>Lifestyle & Confidence Gallery</span>
                </div>
                <KineticHeading
                  as="h4"
                  text="Smiles Designed for Unscripted, Everyday Joy"
                  accentPhrase="Everyday Joy"
                  className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Outfit',sans-serif]"
                />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md">
                True cosmetic dentistry never looks artificial. Our patients leave with radiant, organic smiles built for natural sunlight, candid laughter, and lifelong confidence.
              </p>
            </div>

            {/* Asymmetric Bento / Masonry Photographic Grid */}
            <StaggerGroup stagger={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
              {LIFESTYLE_GALLERY.map((item, idx) => (
                <StaggerItem
                  key={idx}
                  className={`${item.span} group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 border border-slate-200/80 bg-slate-900`}
                >
                  <img
                    src={item.img}
                    alt={item.patient}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Measured Contrast Scrim for WCAG AA Readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-5 text-white space-y-1.5">
                    <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug italic">
                      {item.quote}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-sky-200">
                      <span className="font-semibold text-white">{item.patient}</span>
                      <span>{item.treatment}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* 4. EXPANDING ACCORDION MENUS FOR FAQS */}
          <div className="pt-8 border-t border-slate-200/80 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Frequently Asked Questions: {currentService.name}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transparent clinical answers from Dr. Elena Vance & Dr. Julian Chen.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {currentService.faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="border border-slate-200/90 rounded-2xl overflow-hidden bg-white shadow-2xs transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/80 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm font-semibold text-slate-900">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-sky-600 shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: LUXURY_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-sky-50/25">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
