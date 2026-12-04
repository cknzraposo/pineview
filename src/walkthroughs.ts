import type { ApplicationPresetId, OnboardingTaskId, WalkthroughId } from './journey';
import type { PageId } from './content/types';
import type { ProgrammeId } from '../data/demo/prospective-student-guide/catalogue.ts';

export interface Walkthrough {
  label: string;
  persona: string;
  outcome: string;
  programmeId: ProgrammeId;
  applicationPresetId: ApplicationPresetId;
  completedTaskIds: OnboardingTaskId[];
  startPage: PageId;
  stages: PageId[];
}

export const walkthroughs: Record<WalkthroughId, Walkthrough> = {
  'prospect-to-student': {
    label: 'Prospect to student',
    persona: 'Prospective learner',
    outcome: 'Follow a study choice into application, preparation and learning.',
    programmeId: 'climate',
    applicationPresetId: 'ready',
    completedTaskIds: ['check-course-registration', 'confirm-enrolment'],
    startPage: 'demo',
    stages: ['demo', 'climate', 'application', 'onboarding', 'student'],
  },
  'student-learning': {
    label: 'Student learning and support',
    persona: 'Current student',
    outcome: 'Explore a day of study and find a useful next step.',
    programmeId: 'health',
    applicationPresetId: 'ready',
    completedTaskIds: [
      'check-course-registration',
      'confirm-enrolment',
      'review-identity-status',
      'review-fees-funding',
      'review-timetable',
      'check-course-access',
      'plan-orientation',
      'find-support',
    ],
    startPage: 'student',
    stages: ['student', 'support'],
  },
  'academic-services': {
    label: 'Academic and student services',
    persona: 'Academic and registry colleague',
    outcome: 'Review how course context and student service work can connect.',
    programmeId: 'technology',
    applicationPresetId: 'review',
    completedTaskIds: ['check-course-registration', 'confirm-enrolment'],
    startPage: 'teaching',
    stages: ['teaching', 'registry'],
  },
  research: {
    label: 'Research',
    persona: 'Researcher',
    outcome: 'Explore project sources, example analysis and review responsibilities.',
    programmeId: 'climate',
    applicationPresetId: 'ready',
    completedTaskIds: ['check-course-registration', 'confirm-enrolment'],
    startPage: 'research-workspace',
    stages: ['research-workspace'],
  },
};
