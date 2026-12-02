import { deepStrictEqual, ok, strictEqual } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import matter from 'gray-matter';
import { transformationHills } from '../data/demo/transformation-portfolio.ts';
import { journeyStages } from './journey-map.ts';
import { directoryExamples, timetableHandoff } from './support-directory.ts';
import { hillDirectory, hillHref } from './hill-routes.ts';

test('only current public directory guidance names a local team; uncertain records lead to staffed support', () => {
  const [current, ...untrusted] = directoryExamples.map(timetableHandoff);
  strictEqual(current.kind, 'named-team');
  strictEqual(current.team, 'Timetable team');
  for (const result of untrusted) {
    strictEqual(result.kind, 'staffed-fallback');
    strictEqual(result.team, 'Student Support');
  }
  strictEqual(new Set(untrusted.map(({ reason }) => reason)).size, 3);
});

test('published hills have canonical scenarios and evidence; lifecycle links name real hills or discovery questions', async () => {
  const ids = new Set<string>(transformationHills.map(({ id }) => id));
  strictEqual(ids.size, transformationHills.length);
  deepStrictEqual([...ids].sort(), Object.keys(hillDirectory).sort());
  await Promise.all(transformationHills.map(async ({ id }) => {
    const root = new URL(`../scenarios/${id}/`, import.meta.url);
    const record = await readFile(new URL('scenario.md', root), 'utf8');
    const yaml = await readFile(new URL('evidence.yaml', root), 'utf8');
    const { data: evidence } = matter(`---\n${yaml}\n---`);
    ok(['Baseline', 'Outcome', 'Controls', 'Decision', 'Next hill'].every((name) => record.includes(`\n## ${name}`)), id);
    strictEqual(evidence.scenario, id);
    strictEqual(evidence.status, 'discovery-only', id);
    const demo = await readFile(new URL(`../content/pages/${hillDirectory[id].demo}.md`, import.meta.url), 'utf8');
    ok(demo.includes(`](${hillHref(id, 'delivery')})`), `${id} demo should link back to its delivery view`);
  }));
  for (const { portfolio } of journeyStages) {
    if ('hill' in portfolio) ok(ids.has(portfolio.hill), portfolio.hill);
    else ok(portfolio.question.endsWith('?'));
  }
});
