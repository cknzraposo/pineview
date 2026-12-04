import { test } from 'node:test';
import { deepStrictEqual, strictEqual } from 'node:assert';
import { findProgrammes, programmeRoutes } from './guide.ts';
import { pageFromHash } from './routes.ts';
import { initialJourneyState, journeyReducer } from './journey.ts';
import { walkthroughs } from './walkthroughs.ts';
import { pageIds, pageRoutes } from './content/types.ts';

test('finds programmes matching both interest and study mode', () => {
  deepStrictEqual(findProgrammes('environment', 'online').map((programme) => programme.id), ['climate']);
  deepStrictEqual(findProgrammes('technology', 'campus').map((programme) => programme.id), ['technology']);
});

test('returns no invented matches when a mode is unavailable', () => {
  deepStrictEqual(findProgrammes('health', 'online'), []);
});

test('each result has a source to inspect', () => {
  const result = findProgrammes('health', 'campus')[0];
  strictEqual(result.source.includes('Pine View programme catalogue'), true);
});

test('every guide result links to its matching programme detail page', () => {
  const expectedPages = {
    climate: 'climate',
    health: 'community-health',
    technology: 'digital-futures',
  } as const;
  for (const programmeId of ['climate', 'health', 'technology'] as const) {
    strictEqual(pageFromHash(programmeRoutes[programmeId]), expectedPages[programmeId]);
  }
});

test('journey choices update independently and reset to the opening scenario', () => {
  const changedProgramme = journeyReducer(initialJourneyState, { type: 'set-programme', programmeId: 'technology' });
  const changedPreset = journeyReducer(changedProgramme, { type: 'set-application-preset', presetId: 'missing' });
  strictEqual(changedPreset.programmeId, 'technology');
  strictEqual(changedPreset.applicationPresetId, 'missing');
  const withTask = journeyReducer(changedPreset, { type: 'toggle-onboarding-task', taskId: 'review-timetable' });
  strictEqual(withTask.completedTaskIds.includes('review-timetable'), true);
  const withoutTask = journeyReducer(withTask, { type: 'toggle-onboarding-task', taskId: 'review-timetable' });
  strictEqual(withoutTask.completedTaskIds.includes('review-timetable'), false);
  deepStrictEqual(journeyReducer(withoutTask, { type: 'reset' }), initialJourneyState);
});

test('presenter walkthroughs use registered routes and restore prepared journey context', () => {
  for (const walkthrough of Object.values(walkthroughs)) {
    strictEqual(pageIds.includes(walkthrough.startPage), true);
    for (const stage of walkthrough.stages) {
      strictEqual(pageIds.includes(stage), true);
      strictEqual(pageFromHash(stage === 'home' ? '#/' : `#/${pageRoutes[stage]}`), stage);
    }
  }

  const selected = journeyReducer(initialJourneyState, { type: 'select-walkthrough', walkthroughId: 'academic-services' });
  const started = journeyReducer(selected, {
    type: 'start-walkthrough',
    walkthroughId: 'academic-services',
    programmeId: 'technology',
    applicationPresetId: 'review',
    completedTaskIds: ['confirm-enrolment'],
  });
  strictEqual(started.presenterMode, true);
  strictEqual(started.programmeId, 'technology');
  strictEqual(started.applicationPresetId, 'review');
  const reset = journeyReducer(started, { type: 'reset' });
  strictEqual(reset.presenterMode, true);
  strictEqual(reset.walkthroughId, 'academic-services');
  strictEqual(reset.programmeId, initialJourneyState.programmeId);
});

test('opening and closing presenter tools preserves the selected walkthrough', () => {
  const selected = journeyReducer(initialJourneyState, { type: 'select-walkthrough', walkthroughId: 'research' });
  const opened = journeyReducer(selected, { type: 'set-presenter-mode', enabled: true });
  strictEqual(opened.presenterMode, true);
  strictEqual(opened.walkthroughId, 'research');
  const closed = journeyReducer(opened, { type: 'set-presenter-mode', enabled: false });
  strictEqual(closed.presenterMode, false);
  strictEqual(closed.walkthroughId, 'research');
});
