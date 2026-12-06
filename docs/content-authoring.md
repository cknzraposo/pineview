# Authoring Pine View pages

Page copy lives in `content/pages/`. Edit these files to change headings, descriptions and page text; ordinary copy changes do not require React edits.

## Update a page

Each Markdown file starts with required YAML frontmatter:

```yaml
---
id: home
template: university
eyebrow: A place for curious minds
title: Make room for what’s next.
description: Big questions. New perspectives. A community that learns by doing.
---
```

Put each `---` delimiter on its own line with no spaces, format label or comment. The opening delimiter comes before any page text. Only a single YAML 1.2 core mapping is supported. Do not use format declarations, YAML directives, duplicate keys, tags outside the core schema or aliases. Quote a value if it could be read as a number, boolean or null rather than text.

Keep the existing `id` and its matching `template` unless changing the route deliberately. `src/content/types.ts` is the source of truth for page IDs, hash paths and templates. University destinations and the colleague portal use the shared `article` template; the study directory uses `university-directory`; application, onboarding, student and interactive colleague workspaces use `journey`. The practitioner library uses `pattern-library` for its overview and four reference pages. The page body supports standard Markdown headings, paragraphs, ordered and unordered lists, emphasis, links, blockquotes and fenced code.

## Link to a route or section

Use the existing hash routes:

```markdown
[Meet the Student Guide](#/demo)
[Visit the learning area](#/learn)
[Open the Agentic AI Pattern Library](#/pattern-library)
[Explore the student journey](#/journey-map)
[Browse programmes](#/study)
[Open a study area](#/study/climate)
[Follow the application journey](#/application)
[Open colleague workspaces](#/staff)
[Open the research workspace](#/research-workspace)
```

Headings get stable, lowercase section IDs. Link to a heading on the same page with its ID:

```markdown
## Explore the source

[Skip to this section](#explore-the-source)
```

External links must use `https://` or `mailto:`. Internal links must match a registered page in `src/content/types.ts`, a hill in `src/hill-routes.ts`, or a library detail in `src/library-routes.ts`. Use `#/explore/hills/<hill-id>` for the decision brief and append `/delivery` for the practitioner view. Link a demo back to its delivery view, not just to the portfolio. Raw HTML, file-system links and other URL schemes are rejected.

## Add an image

Place the image under `public/content-assets/`, then reference it with a relative path:

```markdown
![Students working together](content-assets/students-working.svg)
```

The local image must exist when the development server or production build loads content. The renderer prefixes the configured Vite base path for GitHub Pages.

## Preview and check

```sh
npm run dev
npm test
npm run build
```

The development server reloads when a Markdown page changes. The build validates required pages, frontmatter, templates, links, heading anchors and image paths, and reports errors against the source file. Do not edit generated files under `dist/`.

## Keep responsibilities clear

- Markdown owns editorial copy and page narratives.
- `src/features/` owns interactive React behavior and its control labels.
- `data/demo/` owns typed guide options and source references.
- `src/styles.css` owns the shared fonts, semantic colour tokens and common component styles.
- `src/content/types.ts` owns page IDs and the small supported template set.

Content is bundled into the static Vite build; no server or content service is required.

The [pattern Markdown](../content/pages/architecture-patterns.md) and [case Markdown](../content/pages/student-use-cases.md) are canonical. The site uses their existing section headings and labelled case fields to build dedicated detail views and short catalogue indexes. Keep the titles aligned with the route manifest and journey-map labels. Use `#/pattern-library/patterns/<pattern-id>` and `#/pattern-library/use-cases/<stage-id>` for links between entries. Prepared cases link to an existing demo; concept-only cases must not advertise one. Keep conditional Microsoft mappings and sources in the case record, not in the [contributor index](student-experience-use-cases.md). The [decision and test record](decision-and-test-record.md) is the same Markdown the decision guide copies and downloads.

## Shared typography

Segoe UI is the primary typeface for body copy, headings, navigation and controls. The shared `--font-body` and `--font-display` tokens keep these consistent across routes.

Use the italic Segoe Serif Display accent sparingly: the home headline, page introductions, Markdown emphasis and quotations share `--font-accent`. Avoid adding serif styles to task labels, status messages or dense interfaces. Keep emphasis meaningful rather than italicising text solely for decoration.

These are locally installed fonts, not bundled webfonts. Devices without Segoe UI use the system sans-serif stack; devices without Segoe Serif Display use Georgia or the serif fallback. Do not redistribute proprietary font files without the appropriate webfont licence.
