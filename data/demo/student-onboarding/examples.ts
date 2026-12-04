import type { IntakeExample, ReadinessSnapshot } from '../../../src/onboarding.ts';

interface ReadinessExample {
  label: string;
  allowed: boolean;
  snapshots: readonly ReadinessSnapshot[];
}

const confirmed = [
  { step: 'check-course-registration', status: 'confirmed', ageHours: 2 },
  { step: 'confirm-enrolment', status: 'confirmed', ageHours: 2 },
  { step: 'review-timetable', status: 'confirmed', ageHours: 4 },
  { step: 'check-course-access', status: 'confirmed', ageHours: 3 },
  { step: 'plan-orientation', status: 'confirmed', ageHours: 6 },
] as const satisfies readonly ReadinessSnapshot[];

const withStatus = (step: ReadinessSnapshot['step'], status: ReadinessSnapshot['status']) =>
  confirmed.map((snapshot) => snapshot.step === step ? { ...snapshot, status } : snapshot);

export const readinessExamples: readonly ReadinessExample[] = [
  { label: 'All steps confirmed', allowed: true, snapshots: confirmed },
  {
    label: 'Course approval needs changes', allowed: true,
    snapshots: withStatus('check-course-registration', 'pending'),
  },
  {
    label: 'Courses registered, enrolment not yet confirmed', allowed: true,
    snapshots: withStatus('confirm-enrolment', 'pending'),
  },
  {
    label: 'Timetable status is stale', allowed: true,
    snapshots: confirmed.map((snapshot) => snapshot.step === 'review-timetable' ? { ...snapshot, ageHours: 36 } : snapshot),
  },
  {
    label: 'Course access unavailable', allowed: true,
    snapshots: confirmed.filter(({ step }) => step !== 'check-course-access'),
  },
  {
    label: 'Conflicting orientation statuses', allowed: true,
    snapshots: [...confirmed, { step: 'plan-orientation', status: 'pending', ageHours: 4 }],
  },
  { label: 'Record access denied', allowed: false, snapshots: confirmed },
];

export const intakeExamples = {
  current: { label: 'Current instructions', students: 200, ready: 132, supportHours: 26 },
  checklist: { label: 'Improved static checklist', students: 200, ready: 154, supportHours: 16 },
  readOnly: { label: 'Read-only readiness view', students: 200, ready: 160, supportHours: 14 },
} satisfies Record<'current' | 'checklist' | 'readOnly', IntakeExample>;
