import { isMap, parseDocument } from 'yaml';

function fail(file: string, message: string): never {
  throw new Error(`Content error in ${file}: ${message}`);
}

/** Parse a single YAML 1.2 data mapping without format selection or alias expansion. */
export function parseYamlMapping(file: string, source: string): Record<string, unknown> {
  const text = source.replace(/^\uFEFF/, '');
  if (/^(?:---|%|\.{3}(?:[ \t\r\n]|$))/m.test(text)) {
    fail(file, 'YAML document markers, format declarations and directives are not supported');
  }

  const document = parseDocument(text, {
    version: '1.2',
    schema: 'core',
    resolveKnownTags: false, // Keep YAML 1.1 tags out of the core schema.
    stringKeys: true,
  });
  const diagnostic = document.errors[0] ?? document.warnings[0];
  if (diagnostic) fail(file, `invalid YAML (${diagnostic.message})`);
  if (!isMap(document.contents)) fail(file, 'expected a YAML mapping');

  try {
    return document.toJS({ maxAliasCount: 0 }) as Record<string, unknown>;
  } catch (error) {
    fail(file, `invalid YAML mapping (${error instanceof Error ? error.message : String(error)})`);
  }
}

/** Split Markdown at bare frontmatter delimiters, then parse only the enclosed YAML. */
export function parseYamlFrontmatter(file: string, source: string) {
  const text = source.replace(/^\uFEFF/, '');
  const opening = /^---([^\r\n]*)(?:\r?\n|$)/.exec(text);
  if (!opening) fail(file, 'expected a bare "---" opening line for YAML frontmatter');
  if (opening[1]) fail(file, 'unsupported frontmatter format declaration; use a bare "---" opening line');

  const afterOpening = text.slice(opening[0].length);
  const closing = /(?:^|(?<=\n))---(?:\r?\n|$)/.exec(afterOpening);
  if (!closing) fail(file, 'expected a bare "---" closing line for YAML frontmatter');

  return {
    data: parseYamlMapping(file, afterOpening.slice(0, closing.index)),
    content: afterOpening.slice(closing.index + closing[0].length),
  };
}
