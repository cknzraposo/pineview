import type { PageId } from './content/types.ts';

export const hillDirectory = {
  'student-onboarding': { title: 'Student onboarding', demo: 'onboarding-comparison' },
  'student-success': { title: 'Student success', demo: 'support' },
  'teaching-and-learning': { title: 'Teaching and learning', demo: 'teaching' },
  'research-services': { title: 'Research services', demo: 'research-workspace' },
  'staff-service-delivery': { title: 'Staff service delivery', demo: 'registry' },
} as const satisfies Record<string, { title: string; demo: PageId }>;

export type HillId = keyof typeof hillDirectory;
export type HillView = 'decision' | 'delivery';

const hillPath = 'explore/hills/';

export function isHillId(id: string): id is HillId {
  return Object.hasOwn(hillDirectory, id);
}

export function hillHref(id: HillId, view: HillView = 'decision'): string {
  return `#/${hillPath}${id}${view === 'delivery' ? '/delivery' : ''}`;
}

export function hillFromHash(hash: string): { id: HillId; view: HillView } | null {
  if (!hash.startsWith(`#/${hillPath}`)) return null;
  const [id, view, extra] = hash.slice(2 + hillPath.length).split('/');
  if (!isHillId(id) || extra !== undefined || (view !== undefined && view !== 'delivery')) return null;
  return { id, view: view === 'delivery' ? 'delivery' : 'decision' };
}
