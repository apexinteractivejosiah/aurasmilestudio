/**
 * Shared state store for patient appointments, smile assessment leads,
 * and internal clinic receiver operations. Persisted in localStorage.
 */

export interface AppointmentRecord {
  id: string;
  confirmationCode: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  consultationType: string;
  clinicianId: 'dr_vance' | 'dr_chen';
  clinicianName: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime: string;
  selectedComforts: string[];
  notes?: string;
  status: 'pending' | 'confirmed' | 'scan_scheduled' | 'in_fabrication' | 'ready_for_placement' | 'completed' | 'cancelled';
  createdAt: string;
  estimatedCaseValue: number;
  internalNotes?: string[];
  intakeSource: 'online_booking' | 'smile_assessment_transfer' | 'concierge_direct';
}

export interface SmileAssessmentLead {
  id: string;
  timestamp: string;
  primaryConcern: string;
  desiredShade: string;
  habits: string[];
  foundation: string;
  timeline: string;
  candidacyScore: number;
  recommendedTreatment: string;
  estimatedDuration: string;
  status: 'new_lead' | 'contacted' | 'consult_booked' | 'archived';
  contactInfo?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}

const STORAGE_KEY_APPOINTMENTS = 'aurasmile_appointments_v1';
const STORAGE_KEY_ASSESSMENTS = 'aurasmile_assessments_v1';

const INITIAL_SEED_APPOINTMENTS: AppointmentRecord[] = [
  {
    id: 'apt-101',
    confirmationCode: 'AS-8492',
    patientName: 'Victoria Sterling',
    patientEmail: 'v.sterling@presidiocap.com',
    patientPhone: '(415) 555-0149',
    consultationType: 'Complimentary 3D Digital Smile Scan & Consult',
    clinicianId: 'dr_vance',
    clinicianName: 'Dr. Elena Vance, DDS',
    scheduledDate: '2026-11-06',
    scheduledTime: '10:30 AM',
    selectedComforts: ['Bose Noise-Canceling Headphones', 'Warm Lavender Neck Wrap', 'Ceiling Streaming Display'],
    notes: 'Interested in 8–10 upper handcrafted E.max porcelain veneers. Attending sister wedding in 6 weeks.',
    status: 'scan_scheduled',
    createdAt: '2026-11-03T14:22:00Z',
    estimatedCaseValue: 14500,
    internalNotes: ['Patient requested natural incisal edge translucency (Shade BL2). Wax-up preliminary model approved by lab.'],
    intakeSource: 'smile_assessment_transfer'
  },
  {
    id: 'apt-102',
    confirmationCode: 'AS-7391',
    patientName: 'Harrison Chen, Esq.',
    patientEmail: 'harrison.chen@sflegal.org',
    patientPhone: '(415) 555-8201',
    consultationType: 'Comprehensive In-Studio Aesthetic Examination',
    clinicianId: 'dr_chen',
    clinicianName: 'Dr. Julian Chen, DMD',
    scheduledDate: '2026-11-05',
    scheduledTime: '01:45 PM',
    selectedComforts: ['Bose Noise-Canceling Headphones'],
    notes: 'Invisalign Diamond protocol evaluation for lower anterior crowding. Has orthodontic PPO benefits.',
    status: 'confirmed',
    createdAt: '2026-11-02T09:10:00Z',
    estimatedCaseValue: 5800,
    internalNotes: ['Delta Dental insurance verification pre-authorized up to $2,000 orthodontic allowance.'],
    intakeSource: 'online_booking'
  },
  {
    id: 'apt-103',
    confirmationCode: 'AS-6120',
    patientName: 'Maya Thorne',
    patientEmail: 'maya.thorne@designdistrict.io',
    patientPhone: '(415) 555-3914',
    consultationType: 'Virtual Smile Video Consultation',
    clinicianId: 'dr_vance',
    clinicianName: 'Dr. Elena Vance, DDS',
    scheduledDate: '2026-11-07',
    scheduledTime: '09:15 AM',
    selectedComforts: ['Virtual Consultation'],
    notes: 'Diastema closure inquiry and enamel micro-bonding consultation.',
    status: 'pending',
    createdAt: '2026-11-04T08:45:00Z',
    estimatedCaseValue: 2400,
    internalNotes: [],
    intakeSource: 'online_booking'
  },
  {
    id: 'apt-104',
    confirmationCode: 'AS-5932',
    patientName: 'Julian Rossi',
    patientEmail: 'jrossi@marinwinery.com',
    patientPhone: '(415) 555-7782',
    consultationType: 'Complimentary 3D Digital Smile Scan & Consult',
    clinicianId: 'dr_vance',
    clinicianName: 'Dr. Elena Vance, DDS',
    scheduledDate: '2026-11-04',
    scheduledTime: '03:15 PM',
    selectedComforts: ['Warm Lavender Neck Wrap', 'Mild Nitrous Relaxation'],
    notes: 'Full smile zone makeover candidate. 6 Feldspathic veneers currently in Swiss lab fabrication.',
    status: 'in_fabrication',
    createdAt: '2026-10-28T11:00:00Z',
    estimatedCaseValue: 12800,
    internalNotes: ['Master ceramist Christian Meier reports glazing is on schedule for delivery Nov 8.'],
    intakeSource: 'online_booking'
  },
  {
    id: 'apt-105',
    confirmationCode: 'AS-4890',
    patientName: 'Chloe Davenport',
    patientEmail: 'chloe.davenport@stanfordalumni.org',
    patientPhone: '(650) 555-9128',
    consultationType: 'Comprehensive In-Studio Aesthetic Examination',
    clinicianId: 'dr_vance',
    clinicianName: 'Dr. Elena Vance, DDS',
    scheduledDate: '2026-11-04',
    scheduledTime: '11:15 AM',
    selectedComforts: ['Bose Noise-Canceling Headphones', 'Warm Lavender Neck Wrap'],
    notes: 'Final try-in and cementation for 4 upper central & lateral veneers.',
    status: 'ready_for_placement',
    createdAt: '2026-10-21T16:30:00Z',
    estimatedCaseValue: 7200,
    internalNotes: ['Enamel etching and silane bonding protocol staged in Suite 3.'],
    intakeSource: 'online_booking'
  }
];

const INITIAL_SEED_ASSESSMENTS: SmileAssessmentLead[] = [
  {
    id: 'lead-201',
    timestamp: '2026-11-04T07:12:00Z',
    primaryConcern: 'Crooked or Crowded Teeth',
    desiredShade: 'Harmonious Natural White (OM3)',
    habits: ['Frequent Coffee / Red Wine'],
    foundation: 'Natural teeth, standard checkups',
    timeline: 'Next 1–3 months',
    candidacyScore: 96,
    recommendedTreatment: 'Invisalign® Clear Aligner Therapy',
    estimatedDuration: '8–12 Months',
    status: 'consult_booked',
    contactInfo: {
      name: 'Victoria Sterling',
      email: 'v.sterling@presidiocap.com'
    }
  },
  {
    id: 'lead-202',
    timestamp: '2026-11-03T18:40:00Z',
    primaryConcern: 'Stubborn Discoloration / Yellowing',
    desiredShade: 'Luminous Hollywood Bright (BL1)',
    habits: ['Frequent Coffee / Red Wine', 'Night Clenching / Bruxism'],
    foundation: 'Existing composite fillings',
    timeline: 'Ready within 30 days',
    candidacyScore: 92,
    recommendedTreatment: 'AuraGlow Medical Laser In-Office Whitening',
    estimatedDuration: 'Single 60-Minute Session',
    status: 'contacted'
  },
  {
    id: 'lead-203',
    timestamp: '2026-11-03T11:15:00Z',
    primaryConcern: 'Gaps, Uneven Spacing or Chipped Edges',
    desiredShade: 'Biomimetic Subtle Elegance (A1)',
    habits: ['Mild Dental Anxiety'],
    foundation: 'Chipped front incisal edge',
    timeline: 'Exploring options & gathering pricing',
    candidacyScore: 88,
    recommendedTreatment: 'Biomimetic Cosmetic Composite Bonding',
    estimatedDuration: 'Single 90-Minute Visit',
    status: 'new_lead'
  }
];

export function getStoredAppointments(): AppointmentRecord[] {
  if (typeof window === 'undefined') return INITIAL_SEED_APPOINTMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_APPOINTMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(INITIAL_SEED_APPOINTMENTS));
      return INITIAL_SEED_APPOINTMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SEED_APPOINTMENTS;
  }
}

export function saveAppointments(records: AppointmentRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_APPOINTMENTS, JSON.stringify(records));
    window.dispatchEvent(new Event('aurasmile_appointments_updated'));
  } catch (err) {
    console.error('Failed to save appointments:', err);
  }
}

export function addAppointmentRecord(record: Omit<AppointmentRecord, 'id' | 'createdAt'>): AppointmentRecord {
  const all = getStoredAppointments();
  const newRecord: AppointmentRecord = {
    ...record,
    id: `apt-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  const updated = [newRecord, ...all];
  saveAppointments(updated);
  return newRecord;
}

export function updateAppointmentStatus(id: string, newStatus: AppointmentRecord['status']): void {
  const all = getStoredAppointments();
  const updated = all.map(a => a.id === id ? { ...a, status: newStatus } : a);
  saveAppointments(updated);
}

export function addClinicalNoteToAppointment(id: string, note: string): void {
  const all = getStoredAppointments();
  const updated = all.map(a => {
    if (a.id === id) {
      const existing = a.internalNotes || [];
      return { ...a, internalNotes: [...existing, note] };
    }
    return a;
  });
  saveAppointments(updated);
}

export function getStoredAssessments(): SmileAssessmentLead[] {
  if (typeof window === 'undefined') return INITIAL_SEED_ASSESSMENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ASSESSMENTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_ASSESSMENTS, JSON.stringify(INITIAL_SEED_ASSESSMENTS));
      return INITIAL_SEED_ASSESSMENTS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SEED_ASSESSMENTS;
  }
}

export function saveAssessments(records: SmileAssessmentLead[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_ASSESSMENTS, JSON.stringify(records));
    window.dispatchEvent(new Event('aurasmile_assessments_updated'));
  } catch (err) {
    console.error('Failed to save assessments:', err);
  }
}

export function addAssessmentLead(lead: Omit<SmileAssessmentLead, 'id' | 'timestamp' | 'status'>): SmileAssessmentLead {
  const all = getStoredAssessments();
  const newLead: SmileAssessmentLead = {
    ...lead,
    id: `lead-${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: 'new_lead'
  };
  const updated = [newLead, ...all];
  saveAssessments(updated);
  return newLead;
}

export function updateAssessmentStatus(id: string, newStatus: SmileAssessmentLead['status']): void {
  const all = getStoredAssessments();
  const updated = all.map(l => l.id === id ? { ...l, status: newStatus } : l);
  saveAssessments(updated);
}
