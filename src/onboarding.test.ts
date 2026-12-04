import { deepStrictEqual, strictEqual } from 'node:assert';
import { test } from 'node:test';
import { intakeExamples, readinessExamples } from '../data/demo/student-onboarding/examples.ts';
import { assessReadiness, compareModelledOptions, type ReadinessSnapshot } from './onboarding.ts';

test('only fully confirmed steps produce readiness, and unresolved registration or enrolment blocks dependent steps', () => {
  const expected = [
    { ready: true, statuses: ['confirmed', 'confirmed', 'confirmed', 'confirmed', 'confirmed'] },
    { ready: false, statuses: ['pending', 'blocked', 'blocked', 'blocked', 'confirmed'] },
    { ready: false, statuses: ['confirmed', 'pending', 'blocked', 'blocked', 'confirmed'] },
    { ready: false, statuses: ['confirmed', 'confirmed', 'unknown', 'confirmed', 'confirmed'] },
    { ready: false, statuses: ['confirmed', 'confirmed', 'confirmed', 'unknown', 'confirmed'] },
    { ready: false, statuses: ['confirmed', 'confirmed', 'confirmed', 'confirmed', 'unknown'] },
  ];
  strictEqual(readinessExamples.filter(({ allowed }) => allowed).length, expected.length);
  for (const [index, example] of readinessExamples.filter(({ allowed }) => allowed).entries()) {
    const result = assessReadiness(example.allowed, example.snapshots);
    if (result.access !== 'allowed') throw new Error(`Unexpected denial: ${example.label}`);
    deepStrictEqual({ ready: result.ready, statuses: result.steps.map(({ status }) => status) }, expected[index], example.label);
  }
  const registrationPending = assessReadiness(true, readinessExamples[1].snapshots);
  if (registrationPending.access !== 'allowed') throw new Error('Unexpected denial');
  strictEqual(registrationPending.steps[1].reason, 'Course registration must be confirmed before this step.');
});

test('denied record access emits neither a readiness flag nor any record detail', () => {
  const denied = readinessExamples.find(({ allowed }) => !allowed);
  if (!denied) throw new Error('Missing denied-access case');
  deepStrictEqual(assessReadiness(denied.allowed, denied.snapshots), { access: 'denied' });
});

test('status is current at exactly 24 hours but not after 24 hours or with an invalid timestamp', () => {
  const cohortCase = readinessExamples[0];
  for (const [ageHours, expected] of [[24, true], [24.01, false], [-1, false], [NaN, false]] as const) {
    const snapshots: ReadinessSnapshot[] = cohortCase.snapshots.map((record) =>
      record.step === 'confirm-enrolment' ? { ...record, ageHours } : record);
    const result = assessReadiness(true, snapshots);
    if (result.access !== 'allowed') throw new Error('Unexpected denial');
    strictEqual(result.ready, expected, `Age: ${ageHours}`);
  }
});

test('illustrative readiness favours the static checklist without a cost estimate', () => {
  const { rates, candidate } = compareModelledOptions(intakeExamples);
  deepStrictEqual(rates, { current: 66, checklist: 77, readOnly: 80 });
  strictEqual(candidate, 'checklist');
});

test('allows exact readiness gains and leaves the decision undecided without a baseline', () => {
  const { current, checklist, readOnly } = intakeExamples;
  const atThreshold = {
    current: { ...current, students: 50, ready: 29 },
    checklist: { ...checklist, ready: 136 },
    readOnly: { ...readOnly, ready: 146 },
  };
  strictEqual(compareModelledOptions(atThreshold).candidate, 'read-only');
  strictEqual(compareModelledOptions({ ...atThreshold, readOnly: { ...atThreshold.readOnly, ready: 145 } }).candidate, 'checklist');
  const noBaseline = compareModelledOptions({ ...atThreshold, current: { ...current, students: 0, ready: 0 } });
  strictEqual(noBaseline.rates.current, null);
  strictEqual(noBaseline.candidate, null);
  strictEqual(compareModelledOptions({ ...atThreshold, checklist: { ...checklist, ready: 135 }, readOnly: { ...readOnly, ready: 135 } }).candidate, null);
});
