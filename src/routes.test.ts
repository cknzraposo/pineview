import { test } from 'node:test';
import { deepStrictEqual, strictEqual } from 'node:assert';
import { pageIds, pageRoutes } from './content/types.ts';
import { hillDirectory, hillHref, isHillId } from './hill-routes.ts';
import { isCaseId, libraryHref, patternIds } from './library-routes.ts';
import { journeyStages } from './journey-map.ts';
import { routeFromHash } from './routes.ts';

test('opens the university homepage by default', () => {
  for (const hash of ['', '#/', '#/unknown']) {
    deepStrictEqual(routeFromHash(hash), { kind: 'page', page: 'home' });
  }
});

test('resolves every authored route, including nested study-area pages', () => {
  for (const page of pageIds) {
    const hash = page === 'home' ? '#/' : `#/${pageRoutes[page]}`;
    deepStrictEqual(routeFromHash(hash), { kind: 'page', page });
  }
});

test('opens both shareable views for every hill without shadowing its demo URL', () => {
  for (const id of Object.keys(hillDirectory).filter(isHillId)) {
    deepStrictEqual(routeFromHash(hillHref(id)), { kind: 'hill', id, view: 'decision' });
    deepStrictEqual(routeFromHash(hillHref(id, 'delivery')), { kind: 'hill', id, view: 'delivery' });
    const page = hillDirectory[id].demo;
    deepStrictEqual(routeFromHash(`#/${pageRoutes[page]}`), { kind: 'page', page });
  }
  strictEqual(hillHref('student-onboarding', 'delivery'), '#/explore/hills/student-onboarding/delivery');
});

test('an unknown hill or invalid view goes back to the showcase index', () => {
  for (const hash of [
    '#/explore/hills', '#/explore/hills/', '#/explore/hills/missing', '#/explore/hills/toString',
    '#/explore/hills/student-success/other', '#/explore/hills/student-success/delivery/more',
  ]) {
    deepStrictEqual(routeFromHash(hash), { kind: 'page', page: 'explore' }, hash);
  }
});

test('all 15 library details have addressable routes under their existing catalogue', () => {
  const cases = journeyStages.map(({ id }) => id).filter(isCaseId);
  strictEqual(patternIds.length + cases.length, 15);
  for (const id of patternIds) {
    deepStrictEqual(routeFromHash(libraryHref({ kind: 'pattern', id })), { kind: 'library', entry: { kind: 'pattern', id } });
  }
  for (const id of cases) {
    deepStrictEqual(routeFromHash(libraryHref({ kind: 'case', id })), { kind: 'library', entry: { kind: 'case', id } });
  }
  deepStrictEqual(routeFromHash('#/pattern-library/patterns/not-a-pattern'), { kind: 'page', page: 'architecture-patterns' });
  deepStrictEqual(routeFromHash('#/pattern-library/use-cases/graduate/unknown'), { kind: 'page', page: 'student-use-cases' });
});
