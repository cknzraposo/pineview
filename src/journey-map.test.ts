import { test } from 'node:test';
import { deepStrictEqual, ok, strictEqual } from 'node:assert';
import { pageIds } from './content/types.ts';
import { journeyChapters, journeyStages } from './journey-map.ts';

test('covers the student lifecycle in chapter order', () => {
  deepStrictEqual(journeyStages.map((stage) => stage.id), [
    'discover', 'apply', 'assess-offer', 'accept-enrol', 'register', 'onboard',
    'learn', 'change-withdraw', 'progress', 're-enrol', 'support',
    'complete-confer', 'graduate', 'alumni',
  ]);
  deepStrictEqual([...new Set(journeyStages.map((stage) => stage.chapter))], journeyChapters);
});

test('only prepared stages link to registered examples', () => {
  for (const stage of journeyStages) {
    strictEqual(stage.links.length > 0, stage.status === 'prepared', stage.label);
    for (const link of stage.links) ok(pageIds.includes(link.page), `${stage.label}: ${link.page}`);
  }
  for (const id of ['progress', 're-enrol', 'complete-confer', 'graduate', 'alumni']) {
    strictEqual(journeyStages.find((stage) => stage.id === id)?.status, 'concept');
  }
});
