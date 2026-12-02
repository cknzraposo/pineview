import { journeyChapters, journeyStages } from '../journey-map.ts';
import { isCaseId, libraryPatterns, patternIds, type CaseId, type PatternId } from '../library-routes.ts';
import type { ContentRegistry } from './types.ts';

function section(body: string, level: '##' | '###', title: string) {
  const lines = body.split(/\r?\n/);
  const heading = `${level} ${title}`;
  const start = lines.indexOf(heading);
  if (start === -1 || lines.lastIndexOf(heading) !== start) throw new Error(`Expected one library section "${title}".`);
  const end = lines.findIndex((line, index) => index > start && /^#{1,3} /.test(line) &&
    (level === '###' || !line.startsWith('### ')));
  return lines.slice(start + 1, end === -1 ? undefined : end).join('\n').trim();
}

function field(lines: string[], label: string) {
  const prefix = `- **${label}:** `;
  const matches = lines.filter((line) => line.startsWith(prefix));
  if (matches.length !== 1 || !matches[0].slice(prefix.length).trim()) throw new Error(`Missing or duplicate use-case field "${label}".`);
  return matches[0].slice(prefix.length);
}

export function readLibraryContent(pages: Pick<ContentRegistry, 'architecture-patterns' | 'student-use-cases'>) {
  const patternPage = pages['architecture-patterns'].body;
  const casePage = pages['student-use-cases'].body;
  const patterns = new Map(patternIds.map((id) => [id, section(patternPage, '##', libraryPatterns[id].title)]));
  const cases = new Map(journeyStages.map((stage) => {
    if (!isCaseId(stage.id)) throw new Error(`Missing pattern mapping for "${stage.id}".`);
    const lines = section(casePage, '###', stage.label).split('\n');
    const decisionText = field(lines, 'Decision');
    const tail = stage.status === 'prepared' ? ' **Prepared example:** ' : ' **Concept only.**';
    const end = decisionText.indexOf(tail);
    if (end === -1) throw new Error(`Use case "${stage.id}" is missing its demo status.`);
    return [stage.id, {
      problem: field(lines, 'Problem'),
      stakeholders: field(lines, 'Stakeholders'),
      success: field(lines, 'Success'),
      options: field(lines, 'Candidate and simpler alternative'),
      decision: decisionText.slice(0, end),
      mapping: field(lines, 'Microsoft capability mapping'),
      demo: stage.status === 'prepared' ? decisionText.slice(end + tail.length) : null,
    }] as const;
  }));
  return {
    patterns,
    cases,
    sharedFoundations: section(patternPage, '##', 'What teams can share'),
    platformMappings: section(casePage, '##', 'Microsoft platform mappings'),
    chapters: journeyChapters,
  };
}

export function requireLibraryEntry<K extends CaseId | PatternId, V>(entries: ReadonlyMap<K, V>, id: K): V {
  const record = entries.get(id);
  if (record === undefined) throw new Error(`Missing library entry "${id}".`);
  return record;
}
