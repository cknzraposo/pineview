import { pageIds, pageRoutes, type PageId } from './content/types.ts';
import { hillFromHash, type HillId, type HillView } from './hill-routes.ts';
import { libraryEntryFromHash, type LibraryEntry } from './library-routes.ts';

export type Page = PageId;

export function pageFromHash(hash: string): Page {
  const path = hash.replace(/^#\/?/, '');
  if (path.startsWith(`${pageRoutes['architecture-patterns']}/`)) return 'architecture-patterns';
  if (path.startsWith(`${pageRoutes['student-use-cases']}/`)) return 'student-use-cases';
  return pageIds.find((page) => pageRoutes[page] === path) ??
    (path === 'explore/hills' || path.startsWith('explore/hills/') ? 'explore' : 'home');
}

export type SiteRoute = { kind: 'page'; page: Page } | { kind: 'hill'; id: HillId; view: HillView } | { kind: 'library'; entry: LibraryEntry };

export function routeFromHash(hash: string): SiteRoute {
  const hill = hillFromHash(hash);
  if (hill) return { kind: 'hill', ...hill };
  const entry = libraryEntryFromHash(hash);
  return entry ? { kind: 'library', entry } : { kind: 'page', page: pageFromHash(hash) };
}
