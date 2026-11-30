import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';
import { ScrollProgressBar, LUXURY_EASE } from './MotionPrimitives.tsx';

interface HeaderProps {
  onOpenAssessment: () => void;
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAssessment, onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <ScrollProgressBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-8">
          
          <a
            href="#"
            className="group flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 font-['Outfit',sans-serif] whitespace-nowrap shrink-0"
          >
            <motion.span
              whileHover={{ scale: 1.08, rotate: -6 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
              className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 text-white flex items-center justify-center shadow-sm shadow-sky-500/20"
            >
              <ToothIcon className="w-4 h-4" />
            </motion.span>
            <span>AuraSmile Studio</span>
          </a>

          {/* Zone 2: 5 single-line clean text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0">
              Treatments & FAQs
            </a>
            <button
              type="button"
              onClick={onOpenAssessment}
              className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-slate-600"
            >
              Smile Assessment
            </button>
            <a href="#pricing" className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0">
              Pricing Estimator
            </a>
            <a href="#amenities" className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0">
              Serenity Lounge
            </a>
            <a href="#booking" className="hover:text-sky-700 transition-colors whitespace-nowrap shrink-0">
              Patient Booking
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden sm:flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="aura-btn-sheen px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-sky-600 to-sky-500 rounded-lg hover:from-sky-700 hover:to-sky-600 shadow-sm shadow-sky-500/20 transition-all cursor-pointer whitespace-nowrap shrink-0 active:scale-98"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex sm:hidden items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="sm:hidden overflow-hidden border-b border-slate-200 bg-white/98 backdrop-blur-md shadow-lg"
          >
            <div className="px-6 py-5 space-y-4">
              <nav className="flex flex-col space-y-3 text-sm font-medium text-slate-700">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-sky-600"
                >
                  Treatments & FAQs
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAssessment();
                  }}
                  className="py-1 text-left hover:text-sky-600 flex items-center justify-between"
                >
                  <span>Smile Assessment Quiz</span>
                  <span className="text-xs text-sky-600 font-semibold">2 Min</span>
                </button>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-sky-600"
                >
                  Pricing Estimator
                </a>
                <a
                  href="#amenities"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-sky-600"
                >
                  Serenity Lounge
                </a>
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 hover:text-sky-600"
                >
                  Patient Booking
                </a>
              </nav>
              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-2.5 text-center text-sm font-semibold text-white bg-sky-600 rounded-lg shadow-sm"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
