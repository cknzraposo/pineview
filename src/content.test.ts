import { test } from 'node:test';
import { deepStrictEqual, doesNotMatch, match, ok, throws } from 'node:assert';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { addHeadingIds } from './content/anchors.ts';
import { createContentRegistry, parsePageSource } from './content/validation.ts';
import { pageIds, pageRoutes } from './content/types.ts';
import type { PageContent } from './content/types.ts';
import { journeyChapters, journeyStages } from './journey-map.ts';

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

test('each published journey case matches its required, sourced Microsoft mapping and prepared demo status', async () => {
  const file = 'student-use-cases.md';
  const { body } = parsePageSource(file, await readFile(join('content', 'pages', file), 'utf8'));
  const chapters = [...body.matchAll(/^## (.+)$/gm)];
  deepStrictEqual(chapters.map(([, title]) => title), [...journeyChapters, 'Microsoft platform mappings']);
  const mapping = /^- \*\*Microsoft capability mapping:\*\* (.+)$/gm;
  const contributorGuide = await readFile(join('docs', 'student-experience-use-cases.md'), 'utf8');
  deepStrictEqual([...body.matchAll(mapping)].map(([, text]) => text), [...contributorGuide.matchAll(mapping)].map(([, text]) => text));

  const stages = [...body.matchAll(/^### (.+)$/gm)];
  deepStrictEqual(stages.map(([, title]) => title), journeyStages.map(({ label }) => label));
  for (const [index, stage] of journeyStages.entries()) {
    const heading = stages[index];
    const chapter = chapters.filter(({ index }) => index < heading.index).at(-1);
    deepStrictEqual(chapter?.[1], stage.chapter);
    const end = Math.min(stages[index + 1]?.index ?? body.length, chapters.find(({ index }) => index > heading.index)?.index ?? body.length);
    const entry = body.slice(heading.index, end);
    match(entry, /^- \*\*Microsoft capability mapping:\*\* \[[^\]]+\]\(https:\/\/learn\.microsoft\.com\/[^)\r\n]+\)/m, stage.label);
    const links = [...entry.matchAll(/\]\((#\/[^)]+)\)/g)].map(([, link]) => link);
    if (stage.status === 'concept') {
      deepStrictEqual(links, []);
      match(entry, /\*\*Concept only\.\*\*/, stage.label);
    } else {
      const expected = new Set(stage.links.map(({ page }) => `#/${pageRoutes[page]}`));
      ok(links.length > 0 && links.every((link) => expected.has(link)), `${stage.label} must link to a prepared example`);
      match(entry, /\*\*Prepared example:\*\*/, stage.label);
    }
  }
});
