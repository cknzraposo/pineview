import { test } from 'node:test';
import { strictEqual } from 'node:assert';
import { pageIds, pageRoutes } from './content/types.ts';
import { pageFromHash } from './routes.ts';

test('opens the university homepage by default', () => {
  for (const hash of ['', '#/', '#/unknown']) {
    strictEqual(pageFromHash(hash), 'home');
  }
});

test('resolves every authored route, including nested study-area pages', () => {
  for (const page of pageIds) {
    const hash = page === 'home' ? '#/' : `#/${pageRoutes[page]}`;
    strictEqual(pageFromHash(hash), page);
  }
});
