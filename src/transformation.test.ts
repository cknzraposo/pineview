import { deepStrictEqual, ok, strictEqual, throws } from 'node:assert';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { transformationHills } from '../data/demo/transformation-portfolio.ts';
import { parseYamlMapping } from './content/yaml.ts';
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

test('the explore page explains hill climbing as an evidence-led service improvement', async () => {
  const page = await readFile(new URL('../content/pages/explore.md', import.meta.url), 'utf8');
  ok(page.includes("description: 'Hill climbing means improving one service at a time with evidence"));
  ok(page.includes('Hill climbing means moving toward a better outcome one evidence-led step at a time'));
  ok(page.includes('define the problem and baseline'));
  ok(page.includes('compare the simplest credible alternatives'));
  ok(page.includes('use evidence to decide whether to test a limited change, refine the proposal, try another route or stop'));
  ok(page.includes('discovery proposals, not proven improvements'));
  ok(page.includes('an agent is optional'));
});

test('scenario evidence accepts a plain YAML mapping and rejects declarations and invalid data', () => {
  const file = 'scenarios/example/evidence.yaml';
  const source = 'scenario: example\nstatus: discovery-only\nchecked: 2026-12-01\nnotes:\n  - Prepared example\n';
  deepStrictEqual(parseYamlMapping(file, `# Evidence\n${source}`), {
    scenario: 'example', status: 'discovery-only', checked: '2026-12-01', notes: ['Prepared example'],
  });
  for (const prefix of ['---json', '--- yaml', '---', '%YAML 1.1', '%TAG !e! tag:example.com,2026:']) {
    throws(() => parseYamlMapping(file, `# Evidence\n${prefix}\n${source}`), /evidence\.yaml: YAML document markers, format declarations and directives are not supported/, prefix);
  }
  throws(() => parseYamlMapping(file, `${source}---\n${source}`), /document markers/);
  throws(() => parseYamlMapping(file, '[example]'), /expected a YAML mapping/);
  throws(() => parseYamlMapping(file, 'scenario: !example guide'), /invalid YAML/);
  throws(() => parseYamlMapping(file, 'checked: !!timestamp 2026-12-01'), /invalid YAML/);
  throws(() => parseYamlMapping(file, 'scenario: &id example\nother: *id'), /invalid YAML mapping/);
});

test('the published Student Guide evidence is a YAML mapping', async () => {
  const file = 'scenarios/prospective-student-guide/evidence.yaml';
  const yaml = await readFile(new URL(`../${file}`, import.meta.url), 'utf8');
  const evidence = parseYamlMapping(file, yaml);
  strictEqual(evidence.scenario, 'prospective-student-guide');
  strictEqual(evidence.status, 'simulated');
});

test('published hills have canonical scenarios and evidence; lifecycle links name real hills or discovery questions', async () => {
  const ids = new Set<string>(transformationHills.map(({ id }) => id));
  strictEqual(ids.size, transformationHills.length);
  deepStrictEqual([...ids].sort(), Object.keys(hillDirectory).sort());
  await Promise.all(transformationHills.map(async ({ id }) => {
    const root = new URL(`../scenarios/${id}/`, import.meta.url);
    const record = await readFile(new URL('scenario.md', root), 'utf8');
    const yaml = await readFile(new URL('evidence.yaml', root), 'utf8');
    const evidence = parseYamlMapping(`scenarios/${id}/evidence.yaml`, yaml);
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
