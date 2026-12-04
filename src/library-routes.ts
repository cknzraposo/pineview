import { pageRoutes } from './content/types.ts';
import { journeyStages } from './journey-map.ts';

export const libraryPatterns = {
  'knowledge-grounded-guidance': {
    title: 'Knowledge-grounded guidance',
    task: 'Help people find and interpret published guidance.',
    simpler: 'Improve navigation, filters or a maintained FAQ.',
    ruleOut: 'There is no approved, current source for the answer.',
  },
  'authorised-status-explanation': {
    title: 'Authorised status explanation',
    task: 'Explain a person’s own record and what they can do next.',
    simpler: 'Use plain status labels and fixed next-step links.',
    ruleOut: 'You cannot verify access to the individual record.',
  },
  'read-only-checklist-coordination': {
    title: 'Read-only checklist coordination',
    task: 'Show what is ready when steps depend on several services.',
    simpler: 'Publish an accessible static checklist with clear owners.',
    ruleOut: 'No owner can confirm critical statuses or resolve conflicts.',
  },
  'human-reviewed-workflow': {
    title: 'Human-reviewed workflow',
    task: 'Prepare work for someone who must review and decide.',
    simpler: 'Use a form, standard template or manual evidence checklist.',
    ruleOut: 'No accountable person has time or authority to review it.',
  },
  'governed-university-data-insights': {
    title: 'Governed university-data insights',
    task: 'Answer planning questions using approved aggregate measures.',
    simpler: 'Use an existing report for fixed questions.',
    ruleOut: 'The measure is not agreed or results could identify individuals.',
  },
} as const;

export type PatternId = keyof typeof libraryPatterns;
export const patternIds = Object.keys(libraryPatterns).filter(isPatternId);

function isPatternId(id: string): id is PatternId {
  return Object.hasOwn(libraryPatterns, id);
}

export const casePatterns = {
  discover: ['knowledge-grounded-guidance'],
  apply: ['authorised-status-explanation'],
  'assess-offer': ['human-reviewed-workflow'],
  'accept-enrol': ['read-only-checklist-coordination'],
  register: ['read-only-checklist-coordination', 'authorised-status-explanation'],
  onboard: ['read-only-checklist-coordination', 'governed-university-data-insights'],
  learn: ['knowledge-grounded-guidance'],
  'change-withdraw': ['human-reviewed-workflow', 'knowledge-grounded-guidance'],
  progress: ['authorised-status-explanation'],
  're-enrol': ['read-only-checklist-coordination'],
  support: ['knowledge-grounded-guidance'],
  'complete-confer': ['authorised-status-explanation'],
  graduate: ['knowledge-grounded-guidance'],
  alumni: ['knowledge-grounded-guidance'],
} as const satisfies Record<string, readonly PatternId[]>;

export type CaseId = keyof typeof casePatterns;
export type LibraryEntry = { kind: 'pattern'; id: PatternId } | { kind: 'case'; id: CaseId };
export type LibraryCatalogue = 'architecture-patterns' | 'student-use-cases';

export function isCaseId(id: string): id is CaseId {
  return Object.hasOwn(casePatterns, id);
}

export function libraryStage(id: CaseId) {
  const stage = journeyStages.find((item) => item.id === id);
  if (!stage) throw new Error(`Missing lifecycle stage "${id}".`);
  return stage;
}

export function libraryCatalogue(entry: LibraryEntry): LibraryCatalogue {
  return entry.kind === 'pattern' ? 'architecture-patterns' : 'student-use-cases';
}

export function libraryHeading(entry: LibraryEntry) {
  if (entry.kind === 'pattern') {
    const pattern = libraryPatterns[entry.id];
    return { eyebrow: 'Architecture pattern', title: pattern.title, description: pattern.task };
  }
  const stage = libraryStage(entry.id);
  return {
    eyebrow: `${stage.chapter} / ${stage.status === 'prepared' ? 'Prepared demo' : 'Concept only'}`,
    title: stage.label,
    description: stage.student,
  };
}

export function libraryHref(entry: LibraryEntry): string {
  return `#/${pageRoutes[libraryCatalogue(entry)]}/${entry.id}`;
}

export function libraryEntryFromHash(hash: string): LibraryEntry | null {
  const path = hash.replace(/^#\/?/, '');
  const parts = path.split('/');
  if (parts.length !== 3 || parts[0] !== 'pattern-library') return null;
  const [, section, id] = parts;
  if (section === 'patterns' && isPatternId(id)) return { kind: 'pattern', id };
  if (section === 'use-cases' && isCaseId(id)) return { kind: 'case', id };
  return null;
}
