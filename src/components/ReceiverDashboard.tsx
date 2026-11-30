import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, Calendar, Clock, DollarSign, Search, 
  Filter, CheckCircle2, AlertCircle, FileText, Download, 
  ExternalLink, Phone, Mail, MessageSquare, Plus, Check, RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';
import { ToothIcon } from './ToothIcon.tsx';
import { AnimatedNumber, LUXURY_EASE } from './MotionPrimitives.tsx';
import { 
  getStoredAppointments, 
  getStoredAssessments, 
  updateAppointmentStatus, 
  addClinicalNoteToAppointment, 
  updateAssessmentStatus,
  AppointmentRecord,
  SmileAssessmentLead
} from '../utils/appointmentStore.ts';

interface ReceiverDashboardProps {
  onNavigateHome: () => void;
}

export const ReceiverDashboard: React.FC<ReceiverDashboardProps> = ({ onNavigateHome }) => {
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => getStoredAppointments());
  const [assessments, setAssessments] = useState<SmileAssessmentLead[]>(() => getStoredAssessments());
  const [activeTab, setActiveTab] = useState<'appointments' | 'leads' | 'lab'>('appointments');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [clinicianFilter, setClinicianFilter] = useState<string>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentRecord | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  const loadData = () => {
    setAppointments(getStoredAppointments());
    setAssessments(getStoredAssessments());
  };

  useEffect(() => {
    loadData();
    const handleAppointmentsUpdate = () => loadData();
    const handleAssessmentsUpdate = () => loadData();

    window.addEventListener('aurasmile_appointments_updated', handleAppointmentsUpdate);
    window.addEventListener('aurasmile_assessments_updated', handleAssessmentsUpdate);

    return () => {
      window.removeEventListener('aurasmile_appointments_updated', handleAppointmentsUpdate);
      window.removeEventListener('aurasmile_assessments_updated', handleAssessmentsUpdate);
    };
  }, []);

  const showNotification = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(null), 3500);
  };

  const handleStatusChange = (id: string, newStatus: AppointmentRecord['status']) => {
    updateAppointmentStatus(id, newStatus);
    loadData();
    showNotification(`Status updated to "${newStatus.replace('_', ' ').toUpperCase()}"`);
  };

  const handleLeadStatusChange = (id: string, newStatus: SmileAssessmentLead['status']) => {
    updateAssessmentStatus(id, newStatus);
    loadData();
    showNotification(`Lead marked as "${newStatus.replace('_', ' ').toUpperCase()}"`);
  };

  const handleAddNote = (id: string) => {
    if (!newNoteText.trim()) return;
    addClinicalNoteToAppointment(id, newNoteText.trim());
    setNewNoteText('');
    loadData();
    showNotification('Internal clinical note attached to patient file.');
  };

  // KPIs
  const totalPipelineValue = useMemo(() => {
    return appointments
      .filter(a => a.status !== 'cancelled')
      .reduce((sum, a) => sum + (a.estimatedCaseValue || 0), 0);
  }, [appointments]);

  const activeCasesCount = useMemo(() => {
    return appointments.filter(a => a.status !== 'completed' && a.status !== 'cancelled').length;
  }, [appointments]);

  const labCasesCount = useMemo(() => {
    return appointments.filter(a => a.status === 'in_fabrication' || a.status === 'ready_for_placement').length;
  }, [appointments]);

  const averageCandidacy = useMemo(() => {
    if (!assessments.length) return 92;
    const total = assessments.reduce((acc, lead) => acc + (lead.candidacyScore || 85), 0);
    return Math.round(total / assessments.length);
  }, [assessments]);

  // Filtered Appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter(a => {
      const matchesSearch = 
        a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.confirmationCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.patientPhone.includes(searchQuery) ||
        a.consultationType.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
      const matchesClinician = clinicianFilter === 'all' || a.clinicianId === clinicianFilter;

      return matchesSearch && matchesStatus && matchesClinician;
    });
  }, [appointments, searchQuery, statusFilter, clinicianFilter]);

  // CSV Export
  const exportRosterCSV = () => {
    const headers = ['Confirmation Code', 'Patient Name', 'Phone', 'Email', 'Consultation Type', 'Doctor', 'Date', 'Time', 'Status', 'Estimated Value ($)'];
    const rows = appointments.map(a => [
      `"${a.confirmationCode}"`,
      `"${a.patientName}"`,
      `"${a.patientPhone}"`,
      `"${a.patientEmail}"`,
      `"${a.consultationType}"`,
      `"${a.clinicianName}"`,
      `"${a.scheduledDate}"`,
      `"${a.scheduledTime}"`,
      `"${a.status}"`,
      a.estimatedCaseValue
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AuraSmile-Patient-Dispatches-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotification('Operational roster CSV downloaded.');
  };

  const getStatusBadge = (status: AppointmentRecord['status']) => {
    switch (status) {
      case 'confirmed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">Confirmed</span>;
      case 'scan_scheduled':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200">3D Scan Scheduled</span>;
      case 'in_fabrication':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Lab In-Fabrication</span>;
      case 'ready_for_placement':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700 border border-purple-200">Ready for Placement</span>;
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">Completed</span>;
      case 'pending':
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-yellow-50 text-yellow-800 border border-yellow-200">Pending Review</span>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      
      {/* Top Receiver Operations Bar */}
      <header className="bg-slate-950/90 backdrop-blur-md border-b border-slate-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Studio Identity */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
                <ToothIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold tracking-tight text-white font-['Outfit',sans-serif]">
                    AuraSmile <span className="text-sky-400 font-light">Operations Hub</span>
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-950 text-sky-400 border border-sky-800 uppercase tracking-wider">
                    Internal Dashboard
                  </span>
                </div>
                <p className="text-xs text-slate-400">San Francisco Flagship & Beverly Hills Clinical Suites</p>
              </div>
            </div>

            {/* Actions & Public Portal Link */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={exportRosterCSV}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-sky-400" />
                <span>Export Roster (.csv)</span>
              </button>

              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-sky-950 bg-gradient-to-r from-sky-300 to-white hover:from-white hover:to-sky-200 rounded-lg transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Public Site</span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Main Receiver Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Notification Toast */}
        {actionSuccessMsg && (
          <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
            <CheckCircle2 className="w-4 h-4" />
            <span>{actionSuccessMsg}</span>
          </div>
        )}

        {/* Operational KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0, ease: LUXURY_EASE }}
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/90 hover:border-sky-500/40 transition-colors shadow-sm space-y-1"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Active Pipeline Value</span>
              <DollarSign className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">
              <AnimatedNumber value={totalPipelineValue} prefix="$" />
            </div>
            <div className="text-[11px] text-emerald-400 font-medium">
              +{appointments.length} active cosmetic cases staged
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05, ease: LUXURY_EASE }}
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/90 hover:border-sky-500/40 transition-colors shadow-sm space-y-1"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Chairside Dispatches</span>
              <Calendar className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">
              <AnimatedNumber value={activeCasesCount} suffix=" Cases" />
            </div>
            <div className="text-[11px] text-slate-400">
              Consultations, 3D scans &amp; fittings
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1, ease: LUXURY_EASE }}
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/90 hover:border-sky-500/40 transition-colors shadow-sm space-y-1"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Lab Turnaround Queue</span>
              <ToothIcon className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">
              <AnimatedNumber value={labCasesCount} suffix=" Ceramic Units" />
            </div>
            <div className="text-[11px] text-sky-300 font-medium">
              Swiss &amp; E.max® lab milling in progress
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15, ease: LUXURY_EASE }}
            className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800/90 hover:border-sky-500/40 transition-colors shadow-sm space-y-1"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Smile Assessment Leads</span>
              <Users className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-2xl font-bold font-mono text-white tabular-nums">
              <AnimatedNumber value={assessments.length} suffix=" Leads" />
            </div>
            <div className="text-[11px] text-sky-300">
              Avg Candidacy Score: {averageCandidacy}/100
            </div>
          </motion.div>
        </div>

        {/* Dashboard Tabs & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          
          {/* Segmented Tab Controls */}
          <div className="inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setActiveTab('appointments')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === 'appointments'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Patient Appointment Roster ({appointments.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === 'leads'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Smile Assessment Pipeline ({assessments.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('lab')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === 'lab'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Ceramic Lab Dispatch Status
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadData}
              className="p-2 text-slate-400 hover:text-white bg-slate-950 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors"
              title="Refresh live operational data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* TAB 1: APPOINTMENTS QUEUE */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            
            {/* Search and Filters Bar */}
            <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by patient name, confirmation code, phone, or treatment..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                >
                  <option value="all">All Case Statuses</option>
                  <option value="pending">Pending Review</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="scan_scheduled">3D Scan Scheduled</option>
                  <option value="in_fabrication">In Lab Fabrication</option>
                  <option value="ready_for_placement">Ready for Placement</option>
                  <option value="completed">Completed</option>
                </select>

                <select
                  value={clinicianFilter}
                  onChange={(e) => setClinicianFilter(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
                >
                  <option value="all">All Clinicians</option>
                  <option value="dr_vance">Dr. Elena Vance, DDS</option>
                  <option value="dr_chen">Dr. Julian Chen, DMD</option>
                </select>
              </div>
            </div>

            {/* Roster Cards List */}
            <div className="space-y-3">
              {filteredAppointments.length === 0 ? (
                <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-12 text-center text-slate-400 space-y-2">
                  <p className="text-sm">No appointment records match the current search or filter parameters.</p>
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setStatusFilter('all'); setClinicianFilter('all'); }}
                    className="text-xs text-sky-400 hover:underline"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                filteredAppointments.map(item => (
                  <div
                    key={item.id}
                    className="bg-slate-950/70 rounded-2xl border border-slate-800/90 p-5 hover:border-slate-700 transition-all space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      
                      {/* Patient & Booking Details */}
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-sky-400 bg-sky-950 px-2.5 py-0.5 rounded border border-sky-800">
                            {item.confirmationCode}
                          </span>
                          <h4 className="text-base font-bold text-white font-['Outfit',sans-serif]">
                            {item.patientName}
                          </h4>
                          {getStatusBadge(item.status)}
                          <span className="text-[11px] text-slate-400">
                            Source: {item.intakeSource.replace('_', ' ')}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-sky-400" />
                            <span className="font-semibold text-white">{item.scheduledDate}</span>
                            <span className="text-slate-400">at {item.scheduledTime}</span>
                          </div>
                          <span className="text-slate-600">·</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-slate-400">Doctor:</span>
                            <span className="text-slate-200">{item.clinicianName}</span>
                          </div>
                          <span className="text-slate-600">·</span>
                          <div className="text-sky-300 font-medium">
                            {item.consultationType}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 pt-0.5">
                          <a href={`tel:${item.patientPhone}`} className="hover:text-white flex items-center gap-1">
                            <Phone className="w-3 h-3 text-sky-500" />
                            <span>{item.patientPhone}</span>
                          </a>
                          <span>·</span>
                          <a href={`mailto:${item.patientEmail}`} className="hover:text-white flex items-center gap-1">
                            <Mail className="w-3 h-3 text-sky-500" />
                            <span>{item.patientEmail}</span>
                          </a>
                        </div>
                      </div>

                      {/* Financial Value & Quick Dispatch Actions */}
                      <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                        <div className="text-right pr-2">
                          <div className="text-[11px] text-slate-400 uppercase tracking-wider">Est. Value</div>
                          <div className="text-base font-bold font-mono text-emerald-400 tabular-nums">
                            ${item.estimatedCaseValue.toLocaleString()}
                          </div>
                        </div>

                        {/* Status Select dropdown */}
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value as any)}
                          className="bg-slate-900 border border-slate-700 text-xs rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500 cursor-pointer"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="scan_scheduled">3D Scan Scheduled</option>
                          <option value="in_fabrication">In Fabrication</option>
                          <option value="ready_for_placement">Ready for Placement</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => setSelectedAppointment(selectedAppointment?.id === item.id ? null : item)}
                          className="px-3 py-2 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition-colors cursor-pointer"
                        >
                          {selectedAppointment?.id === item.id ? 'Close Details' : 'Clinical Details'}
                        </button>
                      </div>

                    </div>

                    {/* Expandable Clinical Details & Notes */}
                    {selectedAppointment?.id === item.id && (
                      <div className="pt-4 border-t border-slate-800 space-y-4 text-xs animate-in fade-in duration-150">
                        
                        {/* Prepared Sensory Comforts */}
                        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800/80 space-y-2">
                          <span className="font-semibold text-sky-300 block">
                            Patient Comfort & Sensory Amenities Requested:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {item.selectedComforts.map((c, i) => (
                              <span key={i} className="inline-flex items-center gap-1 bg-slate-800 px-2.5 py-1 rounded-lg text-slate-200 border border-slate-700">
                                <Check className="w-3 h-3 text-sky-400" />
                                <span>{c}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Patient Notes */}
                        {item.notes && (
                          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800/80">
                            <span className="text-slate-400 block mb-1 font-semibold">Patient Note:</span>
                            <p className="text-slate-200 italic">"{item.notes}"</p>
                          </div>
                        )}

                        {/* Internal Clinical Logs & Note Addition */}
                        <div className="space-y-2">
                          <span className="font-semibold text-slate-300 block">
                            Internal Clinical History & Lab Communication:
                          </span>
                          <div className="space-y-1.5">
                            {item.internalNotes?.map((note, idx) => (
                              <div key={idx} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 text-slate-300 flex items-start gap-2">
                                <FileText className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                                <span>{note}</span>
                              </div>
                            ))}
                          </div>

                          {/* Add Note Input */}
                          <div className="flex items-center gap-2 pt-2">
                            <input
                              type="text"
                              placeholder="Add internal laboratory or clinical note..."
                              value={newNoteText}
                              onChange={(e) => setNewNoteText(e.target.value)}
                              onKeyDown={(e) => e.key === 'Enter' && handleAddNote(item.id)}
                              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddNote(item.id)}
                              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                            >
                              Add Note
                            </button>
                          </div>
                        </div>

                      </div>
                    )}

                  </div>
                ))
              )}
            </div>

          </div>
        )}

        {/* TAB 2: SMILE ASSESSMENT LEADS PIPELINE */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white font-['Outfit',sans-serif]">
                  Interactive Smile Assessment Quiz Inbound Leads
                </h3>
                <p className="text-xs text-slate-400">
                  Prospective candidates who generated their personalized smile candidacy profile.
                </p>
              </div>
              <span className="text-xs text-sky-400 font-semibold">
                {assessments.length} Total Submissions
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {assessments.map(lead => (
                <div
                  key={lead.id}
                  className="bg-slate-950/70 rounded-2xl border border-slate-800/90 p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    
                    {/* Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500 uppercase">
                          {new Date(lead.timestamp).toLocaleDateString()}
                        </span>
                        <div className="text-sm font-bold text-white">
                          {lead.contactInfo?.name || 'Anonymous Candidate'}
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">Candidacy</span>
                        <span className="text-sm font-bold text-sky-400 font-mono tabular-nums">
                          {lead.candidacyScore}/100
                        </span>
                      </div>
                    </div>

                    {/* Recommendation Details */}
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Recommended Care:</span>
                        <span className="font-semibold text-white">{lead.recommendedTreatment}</span>
                      </div>

                      <div>
                        <span className="text-slate-400 block text-[11px]">Primary Concern:</span>
                        <span className="text-slate-300">{lead.primaryConcern}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                        <div className="bg-slate-900 p-2 rounded-lg border border-slate-800/70">
                          <span className="text-slate-500 block">Desired Shade</span>
                          <span className="font-medium text-slate-200">{lead.desiredShade}</span>
                        </div>
                        <div className="bg-slate-900 p-2 rounded-lg border border-slate-800/70">
                          <span className="text-slate-500 block">Target Timeline</span>
                          <span className="font-medium text-slate-200">{lead.timeline}</span>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-sky-400 uppercase">
                      Status: {lead.status.replace('_', ' ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleLeadStatusChange(lead.id, lead.status === 'consult_booked' ? 'contacted' : 'consult_booked')}
                      className="px-3 py-1.5 text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition-colors cursor-pointer"
                    >
                      {lead.status === 'consult_booked' ? 'Mark Contacted' : 'Mark Booked'}
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* TAB 3: CERAMIC LAB DISPATCH STATUS */}
        {activeTab === 'lab' && (
          <div className="space-y-4">
            <div className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-2">
              <h3 className="text-base font-bold text-white font-['Outfit',sans-serif]">
                Ceramic Laboratory & Aligners Logistics
              </h3>
              <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
                Direct integration with Zurich Dental Lab (Switzerland) and Align Technology Aligners Facility.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="font-bold text-sm text-white">Zurich Master Ceramist Studio</div>
                  <span className="text-xs text-emerald-400 font-semibold">Live Courier Sync</span>
                </div>
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex justify-between p-2.5 bg-slate-900 rounded-lg">
                    <span>Batch #CH-994 (Julian Rossi - 6 Feldspathic)</span>
                    <span className="text-amber-400 font-medium">Glazing & Shade Polish</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-slate-900 rounded-lg">
                    <span>Batch #CH-991 (Victoria Sterling - 8 E.max)</span>
                    <span className="text-sky-400 font-medium">3D Wax-Up Die Cast</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-slate-900 rounded-lg">
                    <span>Batch #CH-987 (Chloe Davenport - 4 Veneers)</span>
                    <span className="text-emerald-400 font-medium">Delivered to Suite 3</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-950/70 p-5 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="font-bold text-sm text-white">Align Technology Biomechanical Depot</div>
                  <span className="text-xs text-sky-400 font-semibold">SmartTrack® Milled</span>
                </div>
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex justify-between p-2.5 bg-slate-900 rounded-lg">
                    <span>ClinCheck #AL-4482 (Harrison Chen - 28 Aligners)</span>
                    <span className="text-emerald-400 font-medium">Batch Dispatched via FedEx</span>
                  </div>
                  <div className="flex justify-between p-2.5 bg-slate-900 rounded-lg">
                    <span>ClinCheck #AL-4490 (Marcus Sterling - Refinement Trays)</span>
                    <span className="text-sky-400 font-medium">ClinCheck Algorithm Clear</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Internal Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>AuraSmile Studio Internal Receiver &amp; Clinic Management Engine</span>
          <span className="text-[11px] text-slate-400/80">
            Showcase Concept &amp; Design by Josiah Hernandez | Apex Interactive
          </span>
          <span className="font-mono">HIPAA Encrypted · Station ID: SF-SUTTER-1800</span>
        </div>
      </footer>

    </div>
  );
};
