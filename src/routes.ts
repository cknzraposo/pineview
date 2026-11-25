import { pageIds, pageRoutes, type PageId } from './content/types.ts';

export type Page = PageId;

export function pageFromHash(hash: string): Page {
  const path = hash.replace(/^#\/?/, '');
  return pageIds.find((page) => pageRoutes[page] === path) ?? 'home';
}
