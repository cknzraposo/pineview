import { onboardingTasks, type OnboardingTaskId } from './journey.ts';
import { readFreshEvidence } from './status-evidence.ts';

type EssentialStep = Extract<OnboardingTaskId,
  'check-course-registration' | 'confirm-enrolment' | 'review-timetable' | 'check-course-access' | 'plan-orientation'>;

const essentials = [
  { id: 'check-course-registration', owner: 'Registry', prerequisite: null },
  { id: 'confirm-enrolment', owner: 'Registry', prerequisite: 'check-course-registration' },
  { id: 'review-timetable', owner: 'Timetable team', prerequisite: 'confirm-enrolment' },
  { id: 'check-course-access', owner: 'Account access team', prerequisite: 'confirm-enrolment' },
  { id: 'plan-orientation', owner: 'Orientation team', prerequisite: null },
] as const satisfies readonly { id: EssentialStep; owner: string; prerequisite: EssentialStep | null }[];

const blockedReasons = {
  'check-course-registration': 'Course registration must be confirmed before this step.',
  'confirm-enrolment': 'Confirm enrolment before relying on this step.',
} as const satisfies Partial<Record<EssentialStep, string>>;

export const onboardingSteps = essentials.map((step) => {
  const task = onboardingTasks.find(({ id }) => id === step.id);
  if (!task) throw new Error(`Unknown essential onboarding step: ${step.id}`);
  return { ...step, label: task.label };
});

export interface ReadinessSnapshot {
  step: EssentialStep;
  status: 'confirmed' | 'pending';
  ageHours: number;
}

export const maxStatusAgeHours = 24;

type StepResult = {
  step: (typeof onboardingSteps)[number];
  status: 'confirmed' | 'pending' | 'unknown' | 'blocked';
  reason: string;
};

type Readiness =
  | { access: 'denied' }
  | { access: 'allowed'; ready: boolean; steps: StepResult[] };

export function assessReadiness(allowed: boolean, snapshots: readonly ReadinessSnapshot[]): Readiness {
  if (!allowed) return { access: 'denied' };

  const steps: StepResult[] = [];
  for (const step of onboardingSteps) {
    if (step.prerequisite && !steps.some(({ step: previous, status }) => previous.id === step.prerequisite && status === 'confirmed')) {
      steps.push({ step, status: 'blocked', reason: blockedReasons[step.prerequisite] });
      continue;
    }
    const evidence = readFreshEvidence(snapshots.filter((snapshot) => snapshot.step === step.id), maxStatusAgeHours);
    switch (evidence.kind) {
      case 'conflicting':
        steps.push({ step, status: 'unknown', reason: 'More than one status was reported. Ask the owning team to check.' });
        break;
      case 'missing':
        steps.push({ step, status: 'unknown', reason: 'No status is available.' });
        break;
      case 'stale':
        steps.push({ step, status: 'unknown', reason: 'The available status is out of date or has no reliable timestamp.' });
        break;
      case 'current':
        steps.push({ step, status: evidence.record.status, reason: `Example status checked ${evidence.record.ageHours} hours ago.` });
        break;
    }
  }
  return { access: 'allowed', ready: steps.every(({ status }) => status === 'confirmed'), steps };
}

export const onboardingCriteria = {
  gainOverCurrentPoints: 10,
  gainOverChecklistPoints: 5,
};

export interface IntakeExample {
  label: string;
  students: number;
  ready: number;
  supportHours: number;
}

export function compareModelledOptions(intakes: { current: IntakeExample; checklist: IntakeExample; readOnly: IntakeExample }) {
  const rate = (intake: IntakeExample) => intake.students ? intake.ready / intake.students * 100 : null;
  const improvesBy = (option: IntakeExample, baseline: IntakeExample, points: number) =>
    option.students > 0 && baseline.students > 0 &&
    100 * (option.ready * baseline.students - baseline.ready * option.students) >= points * option.students * baseline.students;
  const meetsBar = (input: IntakeExample) => improvesBy(input, intakes.current, onboardingCriteria.gainOverCurrentPoints);
  const candidate = meetsBar(intakes.readOnly) &&
    improvesBy(intakes.readOnly, intakes.checklist, onboardingCriteria.gainOverChecklistPoints)
    ? 'read-only'
    : meetsBar(intakes.checklist) ? 'checklist' : null;
  return {
    rates: { current: rate(intakes.current), checklist: rate(intakes.checklist), readOnly: rate(intakes.readOnly) },
    candidate,
  };
}
