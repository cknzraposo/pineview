import { readFreshEvidence } from './status-evidence.ts';

const published = { team: 'Timetable team', source: 'Public student support directory', ageHours: 48 };

export const directoryExamples = [
  { label: 'Current directory entry', entries: [published] },
  { label: 'Outdated directory entry', entries: [{ ...published, ageHours: 8 * 24 }] },
  { label: 'No published entry', entries: [] },
  { label: 'Two conflicting entries', entries: [published, { ...published, team: 'Course administration' }] },
] as const;

export function timetableHandoff(example: (typeof directoryExamples)[number]) {
  const evidence = readFreshEvidence(example.entries, 7 * 24);
  if (evidence.kind === 'current') {
    const { team, source, ageHours } = evidence.record;
    return { kind: 'named-team' as const, team, reason: `${source}, checked ${ageHours} hours ago.` };
  }
  const reason = {
    missing: 'The directory has no published contact for this issue.',
    conflicting: 'The directory lists more than one team for this issue.',
    stale: 'The directory entry is too old to rely on.',
  }[evidence.kind];
  return { kind: 'staffed-fallback' as const, team: 'Student Support', reason };
}
