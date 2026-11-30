import React, { useState, useEffect } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { PricingEstimator } from './components/PricingEstimator.tsx';
import { ComfortAmenities } from './components/ComfortAmenities.tsx';
import { PatientTestimonials } from './components/PatientTestimonials.tsx';
import { Footer } from './components/Footer.tsx';
import { SmileAssessmentModal } from './components/SmileAssessmentModal.tsx';
import { AppointmentBooking } from './components/AppointmentBooking.tsx';
import { ReceiverDashboard } from './components/ReceiverDashboard.tsx';
import { PortfolioDemoBadge } from './components/PortfolioDemoBadge.tsx';
import { SmileAssessmentResult } from './utils/smileAssessment.ts';

export default function App() {
  const [activePortal, setActivePortal] = useState<'customer' | 'receiver'>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname.includes('receiver') || window.location.search.includes('receiver') ? 'receiver' : 'customer';
    }
    return 'customer';
  });

  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [bookingNote, setBookingNote] = useState<string | undefined>();
  const [treatment, setTreatment] = useState<string | undefined>();

  // DevTools console attribution signature on app mount
  useEffect(() => {
    console.log('Apex Interactive — Live Portfolio Showcase by Josiah Hernandez');
  }, []);

  // Keep browser tab title synchronized with brand ownership attribution
  useEffect(() => {
    const baseTitle =
      activePortal === 'receiver'
        ? 'AuraSmile Studio | Operations Hub'
        : 'AuraSmile Studio | Official Portal';
    document.title = `${baseTitle} | Apex Interactive — Josiah Hernandez`;
  }, [activePortal]);

  // Sync state with browser URL navigation and back/forward buttons
  useEffect(() => {
    const handleLocationChange = () => {
      const isReceiver = window.location.pathname.includes('receiver') || window.location.search.includes('receiver');
      setActivePortal(isReceiver ? 'receiver' : 'customer');
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateToPortal = (portal: 'customer' | 'receiver') => {
    setActivePortal(portal);
    const targetUrl = portal === 'receiver' ? '/receiver' : '/';
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyToBooking = (result: SmileAssessmentResult) => {
    setTreatment(result.primaryTreatment.title);
    setBookingNote(`Interested in ${result.primaryTreatment.title} (Candidacy Score: ${result.score}/100). ${result.doctorNote}`);
    setTimeout(scrollToBooking, 100);
  };

  const handleBookWithEstimate = (treatmentName: string, estimatedMonthly: number) => {
    setTreatment(treatmentName);
    setBookingNote(`Interested in ${treatmentName} with estimated monthly financing of $${estimatedMonthly}/mo.`);
    setTimeout(scrollToBooking, 100);
  };

  // 1. Internal Business / Receiver Dashboard View (at /receiver)
  if (activePortal === 'receiver') {
    return (
      <>
        <ReceiverDashboard onNavigateHome={() => navigateToPortal('customer')} />
        <PortfolioDemoBadge variant="receiver" />
      </>
    );
  }

  // 2. Public Customer Portal (at root /)
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header
        onOpenAssessment={() => setIsAssessmentOpen(true)}
        onOpenBooking={scrollToBooking}
      />

      <main>
        <Hero
          onOpenAssessment={() => setIsAssessmentOpen(true)}
          onOpenBooking={scrollToBooking}
        />
        <ServicesSection onBookConsult={scrollToBooking} />
        <PricingEstimator onBookWithEstimate={handleBookWithEstimate} />
        <ComfortAmenities />
        <PatientTestimonials />
        <AppointmentBooking
          key={`${treatment || 'default'}-${bookingNote || 'none'}`}
          initialTreatment={treatment}
          initialNote={bookingNote}
        />
      </main>

      <Footer />

      <SmileAssessmentModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        onApplyToBooking={handleApplyToBooking}
      />

      <PortfolioDemoBadge variant="customer" />
    </div>
  );
}
