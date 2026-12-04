import type { ProgrammeId } from '../data/demo/prospective-student-guide/catalogue.ts';

export type ApplicationPresetId = 'ready' | 'missing' | 'review';
export type OnboardingTaskId =
  | 'check-course-registration'
  | 'confirm-enrolment'
  | 'review-identity-status'
  | 'review-fees-funding'
  | 'review-timetable'
  | 'check-course-access'
  | 'plan-orientation'
  | 'find-support';
export type WalkthroughId = 'prospect-to-student' | 'student-learning' | 'academic-services' | 'research';

export const onboardingTasks: Array<{ id: OnboardingTaskId; label: string; detail: string }> = [
  { id: 'check-course-registration', label: 'Check your course registration', detail: 'See whether your selected courses have been approved and registered; choosing a course is not the same as registering in it.' },
  { id: 'confirm-enrolment', label: 'Confirm enrolment is complete', detail: 'Check that your enrolment agreement or declaration has been accepted and the university has confirmed your programme and study mode.' },
  { id: 'review-identity-status', label: 'Review identity-check status', detail: 'See whether your verification step is recorded; do not upload documents here.' },
  { id: 'review-fees-funding', label: 'Review fees and funding', detail: 'Check the prepared information and note any question for a staff member.' },
  { id: 'review-timetable', label: 'Review your timetable', detail: 'See when your first classes and study sessions begin.' },
  { id: 'check-course-access', label: 'Check course-space access', detail: 'Review prepared course information; no account is activated here.' },
  { id: 'plan-orientation', label: 'Choose an orientation activity', detail: 'Find a way to meet people and get to know your learning community.' },
  { id: 'find-support', label: 'Find your support options', detail: 'Know where to find learning, access, wellbeing and practical support.' },
];

export interface JourneyState {
  applicationPresetId: ApplicationPresetId;
  programmeId: ProgrammeId;
  completedTaskIds: OnboardingTaskId[];
  presenterMode: boolean;
  walkthroughId: WalkthroughId;
}

export type JourneyAction =
  | { type: 'set-application-preset'; presetId: ApplicationPresetId }
  | { type: 'set-programme'; programmeId: ProgrammeId }
  | { type: 'set-presenter-mode'; enabled: boolean }
  | { type: 'select-walkthrough'; walkthroughId: WalkthroughId }
  | {
    type: 'start-walkthrough';
    walkthroughId: WalkthroughId;
    programmeId: ProgrammeId;
    applicationPresetId: ApplicationPresetId;
    completedTaskIds: OnboardingTaskId[];
  }
  | { type: 'toggle-onboarding-task'; taskId: OnboardingTaskId }
  | { type: 'reset' };

export const initialJourneyState: JourneyState = {
  applicationPresetId: 'ready',
  programmeId: 'climate',
  completedTaskIds: ['check-course-registration', 'confirm-enrolment'],
  presenterMode: false,
  walkthroughId: 'prospect-to-student',
};

export function journeyReducer(state: JourneyState, action: JourneyAction): JourneyState {
  switch (action.type) {
    case 'set-application-preset':
      return { ...state, applicationPresetId: action.presetId };
    case 'set-programme':
      return { ...state, programmeId: action.programmeId };
    case 'set-presenter-mode':
      return { ...state, presenterMode: action.enabled };
    case 'select-walkthrough':
      return { ...state, walkthroughId: action.walkthroughId };
    case 'start-walkthrough':
      return {
        ...state,
        walkthroughId: action.walkthroughId,
        programmeId: action.programmeId,
        applicationPresetId: action.applicationPresetId,
        completedTaskIds: [...action.completedTaskIds],
        presenterMode: true,
      };
    case 'toggle-onboarding-task':
      return {
        ...state,
        completedTaskIds: state.completedTaskIds.includes(action.taskId)
          ? state.completedTaskIds.filter((taskId) => taskId !== action.taskId)
          : [...state.completedTaskIds, action.taskId],
      };
    case 'reset':
      return {
        ...initialJourneyState,
        presenterMode: state.presenterMode,
        walkthroughId: state.walkthroughId,
      };
  }
}
