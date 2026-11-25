import type { ApplicationPresetId } from './journey';

export type RequirementStatus = 'Received' | 'Needed' | 'Staff review';

export interface ApplicationPreset {
  label: string;
  stage: string;
  summary: string;
  canContinue: boolean;
  nextAction: string;
  requirements: Array<{ id: string; label: string; status: RequirementStatus }>;
}

export const applicationPresets: Record<ApplicationPresetId, ApplicationPreset> = {
  ready: {
    label: 'Ready to start',
    stage: 'Offer accepted',
    summary: 'Your next steps are clear. Bring the details together and get ready for your first week.',
    canContinue: true,
    nextAction: 'Prepare for your first week.',
    requirements: [
      { id: 'identity', label: 'Identity information', status: 'Received' },
      { id: 'study-history', label: 'Study history', status: 'Received' },
      { id: 'programme', label: 'Programme choice', status: 'Received' },
    ],
  },
  missing: {
    label: 'One item is needed',
    stage: 'More information needed',
    summary: 'One requested item is not yet recorded. The next step is to provide it or ask a person for guidance.',
    canContinue: false,
    nextAction: 'Review the requested item with an adviser.',
    requirements: [
      { id: 'identity', label: 'Identity information', status: 'Received' },
      { id: 'study-history', label: 'Study history', status: 'Needed' },
      { id: 'programme', label: 'Programme choice', status: 'Received' },
    ],
  },
  review: {
    label: 'Staff review needed',
    stage: 'Staff review',
    summary: 'This application needs a person to review a question. No eligibility or offer decision has been made here.',
    canContinue: false,
    nextAction: 'A staff member reviews the question and explains the next step.',
    requirements: [
      { id: 'identity', label: 'Identity information', status: 'Received' },
      { id: 'study-history', label: 'Study history', status: 'Received' },
      { id: 'programme', label: 'Programme choice', status: 'Staff review' },
    ],
  },
};
