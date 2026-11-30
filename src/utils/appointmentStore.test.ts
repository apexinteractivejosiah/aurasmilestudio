import test from 'node:test';
import assert from 'node:assert/strict';
import { 
  getStoredAppointments, 
  getStoredAssessments 
} from './appointmentStore.ts';

test('getStoredAppointments returns initial seed appointments in non-browser env', () => {
  const appointments = getStoredAppointments();
  assert.ok(Array.isArray(appointments));
  assert.ok(appointments.length >= 4);
  assert.equal(appointments[0].clinicianId, 'dr_vance');
  assert.ok(appointments[0].estimatedCaseValue > 0);
});

test('getStoredAssessments returns initial seed leads', () => {
  const leads = getStoredAssessments();
  assert.ok(Array.isArray(leads));
  assert.ok(leads.length >= 2);
  assert.ok(leads[0].candidacyScore >= 80);
});
