import React, { useState } from 'react';
import { 
  ShieldCheck, CheckCircle2, Download, ChevronLeft, ChevronRight, Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';
import { KineticHeading, Reveal, MagneticButton, LUXURY_EASE } from './MotionPrimitives.tsx';
import { addAppointmentRecord } from '../utils/appointmentStore.ts';

interface AppointmentBookingProps {
  initialTreatment?: string;
  initialNote?: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

const PROVIDERS = [
  {
    id: 'dr_vance',
    name: 'Dr. Elena Vance, DDS',
    title: 'Lead Cosmetic Dentist',
    credentials: 'AACD Accredited Fellow · 15+ Yrs Artistry',
    specialty: 'Handcrafted Porcelain Veneers & Smile Makeovers',
    photo: '/images/dr-vance.jpg'
  },
  {
    id: 'dr_chen',
    name: 'Dr. Julian Chen, DMD',
    title: 'Director of Orthodontics',
    credentials: 'Harvard Dental · Invisalign Diamond Plus Provider',
    specialty: 'Biomechanical Clear Aligners & Accelerated Orthodontics',
    photo: '/images/dr-chen.jpg'
  }
];

const CONSULTATION_TYPES = [
  {
    id: 'complimentary_scan',
    title: 'Complimentary 3D Digital Smile Scan & Consult',
    duration: '45 Minutes',
    fee: 'Complimentary ($0)',
    desc: 'iTero 3D optical laser scan, facial aesthetic evaluation, and preliminary treatment simulation.'
  },
  {
    id: 'comprehensive_exam',
    title: 'Comprehensive In-Studio Aesthetic Examination',
    duration: '60 Minutes',
    fee: '$180 (Applied to treatment)',
    desc: 'Full diagnostic intraoral imaging, periodontal health clearance, aesthetic wax-up preview, and Dr. Vance consultation.'
  },
  {
    id: 'virtual_consult',
    title: 'Virtual Smile Video Consultation',
    duration: '30 Minutes',
    fee: 'Complimentary ($0)',
    desc: 'Convenient telehealth video assessment from home to review goals, timelines, and candidate suitability.'
  }
];

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({
  initialTreatment,
  initialNote
}) => {
  const [selectedType, setSelectedType] = useState<string>('complimentary_scan');
  const [selectedProvider, setSelectedProvider] = useState<string>('dr_vance');
  
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    return d;
  });
  const [currentMonthDate, setCurrentMonthDate] = useState<Date>(new Date());
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:30 AM');

  const [selectedComforts, setSelectedComforts] = useState<string[]>([
    'headphones',
    'lavender_wrap'
  ]);

  const [patientName, setPatientName] = useState<string>('');
  const [patientEmail, setPatientEmail] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [patientNotes, setPatientNotes] = useState<string>(initialNote || (initialTreatment ? `Interested in ${initialTreatment}` : ''));
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [confirmationCode, setConfirmationCode] = useState<string>('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const toggleComfort = (id: string) => {
    setSelectedComforts(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setCurrentMonthDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(year, month + 1, 1));
  };

  const morningSlots: TimeSlot[] = [
    { time: '08:30 AM', available: true },
    { time: '09:15 AM', available: true },
    { time: '10:00 AM', available: false },
    { time: '10:30 AM', available: true },
    { time: '11:15 AM', available: true }
  ];

  const afternoonSlots: TimeSlot[] = [
    { time: '01:00 PM', available: true },
    { time: '01:45 PM', available: true },
    { time: '02:30 PM', available: false },
    { time: '03:15 PM', available: true },
    { time: '04:00 PM', available: true },
    { time: '04:45 PM', available: true }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!patientName.trim()) {
      errors.name = 'Please provide your full legal name';
    }
    if (!patientEmail.trim() || !patientEmail.includes('@')) {
      errors.email = 'Please provide a valid email address';
    }
    if (!patientPhone.trim() || patientPhone.length < 7) {
      errors.phone = 'Please provide a valid contact telephone';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    const randomCode = `AS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmationCode(randomCode);

    try {
      addAppointmentRecord({
        confirmationCode: randomCode,
        patientName,
        patientEmail,
        patientPhone,
        consultationType: CONSULTATION_TYPES.find(c => c.id === selectedType)?.title || 'Aesthetic Consultation',
        clinicianId: selectedProvider as 'dr_vance' | 'dr_chen',
        clinicianName: PROVIDERS.find(p => p.id === selectedProvider)?.name || 'Dr. Elena Vance, DDS',
        scheduledDate: selectedDate.toISOString().split('T')[0],
        scheduledTime: selectedTimeSlot,
        selectedComforts: selectedComforts.map(id => {
          if (id === 'headphones') return 'Bose Noise-Canceling Headphones';
          if (id === 'lavender_wrap') return 'Warm Lavender Neck Wrap';
          if (id === 'ceiling_tv') return 'Ceiling Streaming Display';
          if (id === 'mild_sedation') return 'Mild Sedation Consult';
          return id;
        }),
        notes: patientNotes,
        status: 'confirmed',
        estimatedCaseValue: selectedType === 'complimentary_scan' ? 8400 : 9200,
        internalNotes: ['Patient reserved appointment online via customer booking scheduler.'],
        intakeSource: patientNotes?.toLowerCase().includes('assessment') ? 'smile_assessment_transfer' : 'online_booking'
      });
    } catch (err) {
      console.warn('Store write warning:', err);
    }

    setIsConfirmed(true);
  };

  const handleDownloadCalendar = () => {
    const formattedDate = selectedDate.toISOString().replace(/-|:|\.\d+/g, '').substring(0, 8);
    const icsData = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//AuraSmile Studio//Appointment//EN
BEGIN:VEVENT
UID:${confirmationCode || 'AS-1001'}@aurasmile.studio
DTSTAMP:${new Date().toISOString().replace(/-|:|\.\d+/g, '').substring(0, 15)}Z
DTSTART:${formattedDate}T103000
DTEND:${formattedDate}T111500
SUMMARY:AuraSmile Studio Cosmetic Dental Consultation
DESCRIPTION:Your aesthetic dental appointment with ${selectedProvider === 'dr_vance' ? 'Dr. Elena Vance' : 'Dr. Julian Chen'}. Reference: ${confirmationCode || 'AS-1001'}
LOCATION:AuraSmile Studio, 450 Sutter St Suite 1800, San Francisco, CA
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AuraSmile-Appointment-${confirmationCode || 'Confirmed'}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <Reveal y={12}>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-sky-800 tracking-wider uppercase">
              <span>Seamless Concierge Care</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>New Patient Appointments</span>
            </div>
          </Reveal>
          <KineticHeading
            as="h2"
            text="Reserve Your Private Aesthetic Consultation"
            accentPhrase="Aesthetic Consultation"
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-['Outfit',sans-serif] [text-wrap:balance]"
          />
          <Reveal y={14} delay={0.14}>
            <p className="text-slate-600 text-base font-normal">
              Every appointment is reserved exclusively for you in a calm, private suite. Zero waiting rooms, zero rushed exams, and personalized anxiety-free comfort.
            </p>
          </Reveal>
        </div>

        {isConfirmed ? (
          /* Confirmation Success State */
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="max-w-2xl mx-auto bg-gradient-to-b from-sky-50 via-white to-slate-50 border border-sky-200 rounded-3xl p-8 sm:p-10 shadow-lg text-slate-900 text-center space-y-6"
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.1 }}
              className="w-16 h-16 bg-sky-500 text-white rounded-2xl flex items-center justify-center mx-auto shadow-md shadow-sky-500/30"
            >
              <CheckCircle2 className="w-9 h-9" />
            </motion.div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
                Appointment Confirmed · Reference {confirmationCode}
              </span>
              <h3 className="text-2xl font-bold text-slate-900 font-['Outfit',sans-serif]">
                We Look Forward to Welcoming You, {patientName.split(' ')[0]}
              </h3>
              <p className="text-xs text-slate-500">
                A calendar invitation and pre-visit preparation guide have been dispatched to {patientEmail}.
              </p>
            </div>

            {/* Appointment Summary Card */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 text-left space-y-3 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Service:</span>
                <span className="font-semibold text-slate-900">
                  {CONSULTATION_TYPES.find(c => c.id === selectedType)?.title}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Doctor:</span>
                <span className="font-semibold text-slate-900">
                  {PROVIDERS.find(p => p.id === selectedProvider)?.name}
                </span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-slate-500">Scheduled Date & Time:</span>
                <span className="font-semibold text-sky-700 font-mono">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })} at {selectedTimeSlot}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold text-slate-800">
                  AuraSmile Studio, 450 Sutter St Suite 1800, San Francisco
                </span>
              </div>
            </div>

            {/* Calming Pre-Appointment Instructions */}
            <div className="text-left bg-sky-50/70 p-4 rounded-xl border border-sky-100 text-xs text-slate-600 space-y-1.5">
              <div className="font-semibold text-sky-900 flex items-center gap-1.5">
                <ToothIcon className="w-3.5 h-3.5 text-sky-600" />
                <span>What to expect on your arrival:</span>
              </div>
              <p>
                • Complimentary valet parking is available at the front concourse.
              </p>
              <p>
                • Your personal comfort amenities (warm lavender aromatherapy and noise-canceling headphones) will be prepared prior to your arrival.
              </p>
            </div>

            {/* Action buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleDownloadCalendar}
                className="w-full sm:w-auto px-6 py-3 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Add to Apple / Google Calendar (.ics)</span>
              </button>

              <button
                type="button"
                onClick={() => setIsConfirmed(false)}
                className="w-full sm:w-auto px-5 py-3 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Modify Reservation
              </button>
            </div>

          </motion.div>
        ) : (
          /* Multi-Step Interactive Booking System */
          <form onSubmit={handleSubmit} noValidate className="bg-slate-50/70 rounded-3xl border border-slate-200/90 p-6 sm:p-10 shadow-sm space-y-10">
            
            {/* Step 1: Consultation Type */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">1</span>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Select Consultation Type
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {CONSULTATION_TYPES.map(type => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 text-left rounded-2xl border transition-all cursor-pointer ${
                      selectedType === type.id
                        ? 'bg-white border-sky-400 ring-2 ring-sky-300 shadow-sm'
                        : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-sky-700">{type.duration}</span>
                      <span className="text-xs font-bold text-slate-800">{type.fee}</span>
                    </div>
                    <div className="font-semibold text-sm text-slate-900 mb-1">{type.title}</div>
                    <p className="text-xs text-slate-500 leading-normal">{type.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Preferred Clinician with Real Doctor Portraits */}
            <div className="space-y-4 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">2</span>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Select Clinician
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PROVIDERS.map(doc => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedProvider(doc.id)}
                    className={`p-4 text-left rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      selectedProvider === doc.id
                        ? 'bg-white border-sky-400 ring-2 ring-sky-300 shadow-sm'
                        : 'bg-white border-slate-200/80 hover:border-slate-300'
                    }`}
                  >
                    <img
                      src={doc.photo}
                      alt={doc.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-2xl object-cover border border-slate-200 shadow-xs shrink-0"
                    />
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm text-slate-900">{doc.name}</div>
                      <div className="text-xs text-sky-700 font-medium">{doc.title}</div>
                      <div className="text-[11px] text-slate-500">{doc.credentials}</div>
                      <div className="text-[11px] text-slate-500 italic pt-1">{doc.specialty}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Interactive Calendar & Time Slots */}
            <div className="space-y-4 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">3</span>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Select Date & Time Slot
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Interactive Month Grid (lg:col-span-7) */}
                <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                  
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 font-['Outfit',sans-serif]">
                      {monthNames[month]} {year}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
                        aria-label="Next month"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-400 uppercase">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                      <div key={d} className="py-1">{d}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                      <div key={`blank-${i}`} className="p-2" />
                    ))}

                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const dayNumber = i + 1;
                      const dayDate = new Date(year, month, dayNumber);
                      const isSunday = dayDate.getDay() === 0;
                      const isSelected = 
                        selectedDate.getFullYear() === year &&
                        selectedDate.getMonth() === month &&
                        selectedDate.getDate() === dayNumber;
                      const isPast = dayDate < new Date(new Date().setHours(0,0,0,0));

                      const isDisabled = isSunday || isPast;

                      return (
                        <button
                          key={dayNumber}
                          type="button"
                          disabled={isDisabled}
                          onClick={() => setSelectedDate(dayDate)}
                          className={`p-2.5 rounded-xl font-medium transition-all tabular-nums ${
                            isSelected
                              ? 'bg-sky-600 text-white font-bold shadow-xs'
                              : isDisabled
                              ? 'text-slate-300 cursor-not-allowed'
                              : 'text-slate-700 hover:bg-sky-50 hover:text-sky-700 cursor-pointer'
                          }`}
                        >
                          {dayNumber}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
                    <span>*Studio open Mon–Sat 8:00 AM – 6:00 PM</span>
                    <span className="text-sky-600 font-medium">Selected: {selectedDate.toLocaleDateString()}</span>
                  </div>
                </div>

                {/* Real-time Time Slots (lg:col-span-5) */}
                <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Available Time Slots
                    </span>
                    <span className="text-xs text-sky-600 font-medium">Real-Time Sync</span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-semibold text-slate-400 block">Morning</span>
                    <div className="grid grid-cols-2 gap-2">
                      {morningSlots.map(slot => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTimeSlot(slot.time)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono tabular-nums transition-all ${
                            selectedTimeSlot === slot.time
                              ? 'bg-sky-600 text-white font-bold'
                              : slot.available
                              ? 'bg-slate-50 border border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50 cursor-pointer'
                              : 'bg-slate-100 text-slate-300 line-through cursor-not-allowed'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <span className="text-[11px] font-semibold text-slate-400 block">Afternoon</span>
                    <div className="grid grid-cols-2 gap-2">
                      {afternoonSlots.map(slot => (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTimeSlot(slot.time)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-mono tabular-nums transition-all ${
                            selectedTimeSlot === slot.time
                              ? 'bg-sky-600 text-white font-bold'
                              : slot.available
                              ? 'bg-slate-50 border border-slate-200 text-slate-700 hover:border-sky-300 hover:bg-sky-50 cursor-pointer'
                              : 'bg-slate-100 text-slate-300 line-through cursor-not-allowed'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Step 4: Anxiety-Relief Comfort Amenities */}
            <div className="space-y-3 pt-6 border-t border-slate-200/80">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">4</span>
                  <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                    Personalized Calm & Comfort Menu
                  </h3>
                </div>
                <span className="text-xs text-sky-700 font-medium">Complimentary</span>
              </div>
              <p className="text-xs text-slate-500">
                Select the complimentary amenities you would like prepared for your chairside arrival:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-1">
                {[
                  { id: 'headphones', title: 'Bose Noise-Canceling', desc: 'Curated calming playlists' },
                  { id: 'lavender_wrap', title: 'Warm Lavender Neck Wrap', desc: 'Gentle muscle relaxation' },
                  { id: 'ceiling_tv', title: 'Ceiling Streaming Display', desc: 'Netflix & nature streams' },
                  { id: 'mild_sedation', title: 'Mild Sedation Consult', desc: 'Gentle nitrous relaxation' }
                ].map(item => {
                  const active = selectedComforts.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleComfort(item.id)}
                      className={`p-3 text-left rounded-xl border text-xs transition-all flex items-start justify-between cursor-pointer ${
                        active
                          ? 'bg-sky-50 border-sky-400 text-sky-900 ring-1 ring-sky-300'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <div className="font-semibold text-slate-900">{item.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                      </div>
                      {active && <Check className="w-4 h-4 text-sky-600 shrink-0 mt-0.5 ml-1" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 5: Patient Contact Details */}
            <div className="space-y-4 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">5</span>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit',sans-serif]">
                  Patient Information & Confirmation
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="patient-full-name" className="text-xs font-semibold text-slate-700 block mb-1">
                    Full Name *
                  </label>
                  <input
                    id="patient-full-name"
                    type="text"
                    required
                    placeholder="e.g. Clara Montgomery"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl border bg-white ${
                      formErrors.name ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300 focus:border-sky-500'
                    }`}
                  />
                  {formErrors.name && (
                    <span className="text-[11px] text-red-500 mt-1 block">{formErrors.name}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="patient-email" className="text-xs font-semibold text-slate-700 block mb-1">
                    Email Address *
                  </label>
                  <input
                    id="patient-email"
                    type="email"
                    required
                    placeholder="clara@example.com"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl border bg-white ${
                      formErrors.email ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300 focus:border-sky-500'
                    }`}
                  />
                  {formErrors.email && (
                    <span className="text-[11px] text-red-500 mt-1 block">{formErrors.email}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="patient-phone" className="text-xs font-semibold text-slate-700 block mb-1">
                    Mobile Phone *
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    required
                    placeholder="(415) 555-0192"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    className={`w-full text-xs p-3 rounded-xl border bg-white ${
                      formErrors.phone ? 'border-red-400 ring-1 ring-red-300' : 'border-slate-300 focus:border-sky-500'
                    }`}
                  />
                  {formErrors.phone && (
                    <span className="text-[11px] text-red-500 mt-1 block">{formErrors.phone}</span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="patient-notes" className="text-xs font-semibold text-slate-700 block mb-1">
                  Primary Smile Concern or Notes for Doctor (Optional)
                </label>
                <textarea
                  id="patient-notes"
                  rows={2}
                  placeholder="Tell us about what you would like to achieve or any previous dental experiences..."
                  value={patientNotes}
                  onChange={(e) => setPatientNotes(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-300 bg-white focus:border-sky-500"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  <span>HIPAA Compliant · Zero Spam · Instant Email Confirmation</span>
                </div>

                <MagneticButton
                  type="submit"
                  className="aura-btn-sheen w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 rounded-xl shadow-md shadow-sky-500/20 transition-colors cursor-pointer font-['Outfit',sans-serif]"
                >
                  Confirm Appointment Reservation
                </MagneticButton>
              </div>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};
