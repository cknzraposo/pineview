export function readFreshEvidence<T extends { ageHours: number }>(records: readonly T[], maxAgeHours: number):
  { kind: 'current'; record: T } | { kind: 'missing' | 'conflicting' | 'stale' } {
  if (records.length > 1) return { kind: 'conflicting' };
  const record = records[0];
  if (!record) return { kind: 'missing' };
  if (!Number.isFinite(record.ageHours) || record.ageHours < 0 || record.ageHours > maxAgeHours) return { kind: 'stale' };
  return { kind: 'current', record };
}
