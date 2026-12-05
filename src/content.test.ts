import { test } from 'node:test';
import { deepStrictEqual, doesNotMatch, match, ok, throws } from 'node:assert';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { addHeadingIds } from './content/anchors.ts';
import { createContentRegistry, parsePageSource } from './content/validation.ts';
import { pageIds, pageRoutes } from './content/types.ts';
import type { PageContent } from './content/types.ts';
import { journeyChapters, journeyStages } from './journey-map.ts';
import { readLibraryContent, requireLibraryEntry } from './content/library-content.ts';
import { casePatterns, isCaseId, libraryHref, patternIds } from './library-routes.ts';

const validPage = `---
id: home
template: university
eyebrow: Welcome
title: A university to imagine with
description: Explore new possibilities.
---

## Find your direction

Read more about the [study areas](#find-your-direction).`;

test('parses valid page metadata and Markdown', () => {
  const page = parsePageSource('home.md', validPage);
  deepStrictEqual([page.id, page.template, page.title], ['home', 'university', 'A university to imagine with']);
});

test('recognises bare YAML delimiters with a BOM and CRLF, without reading Markdown as YAML', () => {
  const page = parsePageSource('home.md', `\uFEFF${validPage.replaceAll('\n', '\r\n')}\r\n\r\n---`);
  deepStrictEqual(page.title, 'A university to imagine with');
  match(page.body, /\r\n---$/);
});

test('rejects frontmatter format labels and malformed delimiter lines', () => {
  for (const opening of ['---json', '--- json', '---yaml', '--- yaml # metadata', '---example', '--- ']) {
    throws(() => parsePageSource('home.md', validPage.replace('---', opening)), /home\.md: unsupported frontmatter format declaration/, opening);
  }
  throws(() => parsePageSource('home.md', validPage.slice(4)), /expected a bare "---" opening line/);
  throws(() => parsePageSource('home.md', validPage.replace('\n---\n', '\n--- yaml\n')), /expected a bare "---" closing line/);
  throws(() => parsePageSource('home.md', validPage.replace('\n---\n', '\n')), /expected a bare "---" closing line/);
});

test('rejects non-data YAML and preserves the page metadata contract', () => {
  throws(() => parsePageSource('home.md', validPage.replace('id: home', '%YAML 1.1\nid: home')), /directives are not supported/);
  throws(() => parsePageSource('home.md', validPage.replace('eyebrow: Welcome', 'eyebrow: !example Welcome')), /invalid YAML/);
  throws(() => parsePageSource('home.md', validPage.replace('eyebrow: Welcome', 'eyebrow: [Welcome')), /invalid YAML/);
  throws(() => parsePageSource('home.md', validPage.replace('eyebrow: Welcome', 'eyebrow: Welcome\neyebrow: Hello')), /invalid YAML/);
  throws(() => parsePageSource('home.md', validPage.replace('eyebrow: Welcome', 'eyebrow: true')), /"eyebrow" must be a non-empty string/);
});

test('rejects unsupported templates, raw HTML and unsafe destinations', () => {
  throws(() => parsePageSource('home.md', validPage.replace('template: university', 'template: executable')));
  throws(() => parsePageSource('home.md', validPage.replace('Read more about', '<script>alert(1)</script>\n\nRead more about')));
  throws(() => parsePageSource('home.md', validPage.replace('#find-your-direction', 'javascript:alert(1)')));
  throws(() => parsePageSource('home.md', validPage.replace('#find-your-direction', '#missing-section')), /no matching heading/);
  throws(() => parsePageSource('home.md', validPage.replace('#find-your-direction', '#/not-a-page')), /unsupported route link/);
  throws(() => parsePageSource('home.md', validPage.replace('[study areas]', '![study areas]').replace('#find-your-direction', 'content-assets/../outside.svg')), /safe path under public/);
});

test('rejects missing and duplicate required pages', () => {
  const home = parsePageSource('home.md', validPage);
  throws(() => createContentRegistry([home]), /Missing required Markdown page/);
  throws(() => createContentRegistry([home, home]), /Duplicate page id/);
});

test('assigns stable, unique heading anchors', () => {
  type TestNode = {
    type: string;
    value?: string;
    children?: TestNode[];
    data?: { hProperties?: Record<string, unknown> };
  };
  const tree: TestNode = {
    type: 'root',
    children: ['Heading', 'Heading'].map((value) => ({
      type: 'heading',
      children: [{ type: 'text', value }],
    })),
  };
  addHeadingIds()(tree);
  deepStrictEqual(tree.children?.map((heading) => heading.data?.hProperties?.id), ['heading', 'heading-1']);
});

test('all authored pages satisfy the content contract', async () => {
  const directory = join(process.cwd(), 'content', 'pages');
  const files = (await readdir(directory)).filter((file) => file.endsWith('.md')).sort();
  const pages: PageContent[] = await Promise.all(files.map(async (file) =>
    parsePageSource(file, await readFile(join(directory, file), 'utf8'))));
  const registry = createContentRegistry(pages);
  deepStrictEqual(Object.keys(registry).sort(), [...pageIds].sort());
  for (const page of Object.values(registry)) {
    doesNotMatch(`${page.eyebrow}\n${page.title}\n${page.description}\n${page.body}`, /fictional|synthetic|sythetic/i);
  }
});

test('lifecycle glossary distinguishes common student and study terms', async () => {
  const glossary = await readFile(join('content', 'pages', 'lifecycle-glossary.md'), 'utf8');
  match(glossary, /\*\*Prospective student \(prospective learner\):\*\*/);
  match(glossary, /\*\*Applicant:\*\* A person who has submitted an application\./);
  match(glossary, /\*\*Programme:\*\* The qualification or course of study/);
  match(glossary, /\*\*Course:\*\* A unit of study within a programme\./);
  match(glossary, /\*\*Entry requirements:\*\*/);
});

test('NZ sector glossary defines governance, funding and reporting terms and links to the lifecycle glossary', async () => {
  const glossary = await readFile(join('content', 'pages', 'sector-glossary.md'), 'utf8');
  for (const term of ['Council', 'Vice-Chancellor \\(VC\\)', 'Senate', 'Registrar', 'EFTS \\(Equivalent Full-Time Student\\)', 'SDR \\(Single Data Return\\)', 'NSN \\(National Student Number\\)', 'StudyLink']) {
    match(glossary, new RegExp(`\\*\\*${term}:\\*\\*`), term);
  }
  match(glossary, /\]\(#\/journey-map\/glossary\)/);
});

test('library records have sourced mappings, related patterns, and only the demos allowed for their lifecycle stage', async () => {
  const file = 'student-use-cases.md';
  const cases = parsePageSource(file, await readFile(join('content', 'pages', file), 'utf8'));
  const patternsFile = 'architecture-patterns.md';
  const patterns = parsePageSource(patternsFile, await readFile(join('content', 'pages', patternsFile), 'utf8'));
  const library = readLibraryContent({ 'student-use-cases': cases, 'architecture-patterns': patterns });
  const { body } = cases;
  const chapters = [...body.matchAll(/^## (.+)$/gm)];
  deepStrictEqual(chapters.map(([, title]) => title), [...journeyChapters, 'Microsoft platform mappings']);
  const stages = [...body.matchAll(/^### (.+)$/gm)];
  deepStrictEqual(stages.map(([, title]) => title), journeyStages.map(({ label }) => label));
  for (const [index, stage] of journeyStages.entries()) {
    const heading = stages[index];
    const chapter = chapters.filter(({ index }) => index < heading.index).at(-1);
    deepStrictEqual(chapter?.[1], stage.chapter);
    if (!isCaseId(stage.id)) throw new Error(`Unknown case: ${stage.id}`);
    const entry = requireLibraryEntry(library.cases, stage.id);
    match(entry.mapping, /\[[^\]]+\]\(https:\/\/learn\.microsoft\.com\/[^)\r\n]+\)/, stage.label);
    ok(casePatterns[stage.id].every((id) => library.patterns.has(id)), stage.label);
    const links = [...(entry.demo ?? '').matchAll(/\]\((#\/[^)]+)\)/g)].map(([, link]) => link);
    if (stage.status === 'concept') {
      deepStrictEqual(links, []);
      deepStrictEqual(entry.demo, null);
    } else {
      const expected = new Set(stage.links.map(({ page }) => `#/${pageRoutes[page]}`));
      ok(links.length > 0 && links.every((link) => expected.has(link)), `${stage.label} must link to a prepared example`);
    }
  }
  for (const id of patternIds) {
    const pattern = requireLibraryEntry(library.patterns, id);
    match(pattern, /\*\*Follow along:\*\*/);
    match(pattern, /\*\*Look for:\*\*/);
    match(pattern, /\*\*Fallback and evidence:\*\*/);
    ok(Object.values(casePatterns).some((ids) => ids.some((patternId) => patternId === id)), id);
  }
});

test('Markdown accepts known library details and rejects unknown details instead of falling back silently', () => {
  const replaceLink = (target: string) => validPage.replace('#find-your-direction', target);
  const path = libraryHref({ kind: 'case', id: 'graduate' });
  match(parsePageSource('home.md', replaceLink(path)).body, /\/use-cases\/graduate/);
  throws(() => parsePageSource('home.md', replaceLink(`${path}/unknown`)), /unsupported route link/);
});
