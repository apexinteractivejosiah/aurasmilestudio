import React from 'react';
import { MapPin, Phone, Mail, Award, ShieldCheck } from 'lucide-react';
import { ToothIcon } from './ToothIcon.tsx';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top 4-Column Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-sky-500 text-white flex items-center justify-center shadow-sm">
                <ToothIcon className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white font-['Outfit',sans-serif]">
                AuraSmile <span className="font-light text-sky-400">Studio</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Boutique cosmetic dentistry uniting biometric precision with hand-sculpted ceramic artistry. Dedicated to serene, anxiety-free patient transformations.
            </p>
            <div className="flex items-center gap-2 text-xs text-sky-300">
              <Award className="w-4 h-4" />
              <span>AACD Accredited Fellow Practice</span>
            </div>
          </div>

          {/* Studio Locations */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Studio Location
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>450 Sutter Street, Suite 1800<br />San Francisco, CA 94108</span>
              </div>
              <div className="flex items-center gap-2 pt-1 text-slate-300">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>(415) 555-SMILE (7645)</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>concierge@aurasmile.studio</span>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Concierge Hours
            </h4>
            <div className="space-y-1.5 text-xs text-slate-400 font-mono">
              <div className="flex justify-between">
                <span>Monday – Thursday:</span>
                <span className="text-slate-200">8:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday:</span>
                <span className="text-slate-200">8:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-slate-200">9:00 AM – 2:00 PM (VIP Only)</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Sunday:</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          {/* Accreditations & Badges */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Clinical Affiliations
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Invisalign® Diamond Plus Network</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>American Academy of Cosmetic Dentistry</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>California Dental Association</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 text-xs text-slate-500 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>© {new Date().getFullYear()} AuraSmile Studio, Inc. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">HIPAA Notice</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Accessibility</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Financing Disclosures</a>
            </div>
          </div>
          <p className="text-[11px] tracking-[0.04em] text-slate-400/80 text-center sm:text-left">
            Showcase Concept &amp; Design by Josiah Hernandez | Apex Interactive
          </p>
        </div>

      </div>
    </footer>
  );
};
