import matter from 'gray-matter';
import type { ContentRegistry, PageContent, PageId, PageTemplate } from './types.ts';
import { pageIds, pageRoutes, pageTemplates } from './types.ts';
import { slugifyHeading } from './anchors.ts';
import { hillFromHash } from '../hill-routes.ts';
import { libraryEntryFromHash } from '../library-routes.ts';

const templates: ReadonlySet<string> = new Set(Object.values(pageTemplates));
const routes = new Set(pageIds.map((id) => id === 'home' ? '#/' : `#/${pageRoutes[id]}`));

function isPageId(value: unknown): value is PageId {
  return typeof value === 'string' && pageIds.some((id) => id === value);
}

function isPageTemplate(value: unknown): value is PageTemplate {
  return typeof value === 'string' && templates.has(value);
}

function fail(file: string, message: string): never {
  throw new Error(`Content error in ${file}: ${message}`);
}

function stripCode(markdown: string): string {
  return markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '');
}

function collectHeadings(markdown: string): Set<string> {
  const headings = new Set<string>();
  const counts = new Map<string, number>();
  for (const match of markdown.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const base = slugifyHeading(match[1].replace(/[*_~`]/g, '').trim());
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    headings.add(count === 0 ? base : `${base}-${count}`);
  }
  return headings;
}

export function parsePageSource(file: string, source: string): PageContent {
  let parsed: ReturnType<typeof matter>;
  try {
    parsed = matter(source);
  } catch (error) {
    fail(file, `invalid YAML frontmatter (${error instanceof Error ? error.message : String(error)})`);
  }

  const data: unknown = parsed.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    fail(file, 'frontmatter must be a YAML mapping');
  }

  const metadata = data as Record<string, unknown>;
  const allowedKeys = new Set(['id', 'template', 'title', 'eyebrow', 'description']);
  const extra = Object.keys(metadata).filter((key) => !allowedKeys.has(key));
  if (extra.length) fail(file, `unsupported frontmatter key(s): ${extra.join(', ')}`);

  const id = metadata.id;
  if (!isPageId(id)) {
    fail(file, `id must be one of: ${pageIds.join(', ')}`);
  }
  if (file.split(/[\\/]/).at(-1) !== `${id}.md`) {
    fail(file, `file name must match id "${id}"`);
  }
  if (!isPageTemplate(metadata.template)) {
    fail(file, `template must be one of: ${[...templates].join(', ')}`);
  }
  if (metadata.template !== pageTemplates[id]) {
    fail(file, `template for "${id}" must be "${pageTemplates[id]}"`);
  }
  for (const key of ['title', 'eyebrow', 'description'] as const) {
    if (typeof metadata[key] !== 'string' || !metadata[key].trim()) {
      fail(file, `"${key}" must be a non-empty string`);
    }
  }

  const body = parsed.content.trim();
  if (!body) fail(file, 'Markdown body must not be empty');
  const prose = stripCode(body);
  if (/<\/?[A-Za-z][^>]*>/.test(prose)) {
    fail(file, 'raw HTML is not supported; use Markdown instead');
  }

  const headingIds = collectHeadings(prose);
  for (const match of prose.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+[^)]*)?\)/g)) {
    const target = match[1];
    if (target.startsWith('#/')) {
      if (!routes.has(target) && !hillFromHash(target) && !libraryEntryFromHash(target)) fail(file, `unsupported route link "${target}"`);
    } else if (target.startsWith('#')) {
      if (!headingIds.has(target.slice(1))) fail(file, `heading link "${target}" has no matching heading`);
    } else if (/^https:\/\//i.test(target) || /^mailto:/i.test(target)) {
      continue;
    } else if (match[0].startsWith('![')) {
      if (!target.startsWith('content-assets/') || target.split('/').includes('..')) {
        fail(file, `images must use a safe path under public/content-assets/: "${target}"`);
      }
    } else {
      fail(file, `unsupported link target "${target}"; use a site route, heading, HTTPS URL or mailto link`);
    }
  }

  return {
    id,
    template: metadata.template,
    title: (metadata.title as string).trim(),
    eyebrow: (metadata.eyebrow as string).trim(),
    description: (metadata.description as string).trim(),
    body,
  };
}

export function createContentRegistry(pages: PageContent[]): ContentRegistry {
  const registry = new Map<PageId, PageContent>();
  for (const page of pages) {
    if (registry.has(page.id)) throw new Error(`Duplicate page id "${page.id}" in Markdown content.`);
    registry.set(page.id, page);
  }
  const missing = pageIds.filter((id) => !registry.has(id));
  if (missing.length) throw new Error(`Missing required Markdown page(s): ${missing.join(', ')}.`);
  const requiredPage = (id: PageId): PageContent => {
    const page = registry.get(id);
    if (!page) throw new Error(`Missing required Markdown page "${id}".`);
    return page;
  };
  return {
    home: requiredPage('home'),
    study: requiredPage('study'),
    climate: requiredPage('climate'),
    'digital-futures': requiredPage('digital-futures'),
    'community-health': requiredPage('community-health'),
    'student-life': requiredPage('student-life'),
    support: requiredPage('support'),
    research: requiredPage('research'),
    application: requiredPage('application'),
    onboarding: requiredPage('onboarding'),
    student: requiredPage('student'),
    staff: requiredPage('staff'),
    teaching: requiredPage('teaching'),
    'research-workspace': requiredPage('research-workspace'),
    registry: requiredPage('registry'),
    demo: requiredPage('demo'),
    'journey-map': requiredPage('journey-map'),
    'lifecycle-glossary': requiredPage('lifecycle-glossary'),
    explore: requiredPage('explore'),
    'onboarding-comparison': requiredPage('onboarding-comparison'),
    'transformation-portfolio': requiredPage('transformation-portfolio'),
    learn: requiredPage('learn'),
    'pattern-library': requiredPage('pattern-library'),
    'architecture-patterns': requiredPage('architecture-patterns'),
    'student-use-cases': requiredPage('student-use-cases'),
    'adoption-decisions': requiredPage('adoption-decisions'),
    'build-guide': requiredPage('build-guide'),
    'skills-library': requiredPage('skills-library'),
    about: requiredPage('about'),
    'sector-glossary': requiredPage('sector-glossary'),
  };
}
