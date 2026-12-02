import { pageIds, pageRoutes, type PageId } from './content/types.ts';
import { hillFromHash, type HillId, type HillView } from './hill-routes.ts';

export type Page = PageId;

export function pageFromHash(hash: string): Page {
  const path = hash.replace(/^#\/?/, '');
  return pageIds.find((page) => pageRoutes[page] === path) ??
    (path === 'explore/hills' || path.startsWith('explore/hills/') ? 'explore' : 'home');
}

export type SiteRoute = { kind: 'page'; page: Page } | { kind: 'hill'; id: HillId; view: HillView };

export function routeFromHash(hash: string): SiteRoute {
  const hill = hillFromHash(hash);
  return hill ? { kind: 'hill', ...hill } : { kind: 'page', page: pageFromHash(hash) };
}
