---
description: Pine View content, UI, and GitHub Pages contribution guidance
applyTo: '**/*.{ts,tsx,md,css,html}'
---

- Keep visitor-facing page copy in `content/pages/*.md`. Keep each page's frontmatter to its ID, supported template, title, eyebrow and description; keep narrative copy in the Markdown body.
- Preserve the required route IDs and template mapping in `src/content/types.ts`. When a new route is needed, update the route parser, registry, templates, tests and navigation together.
- Use Markdown supported by `react-markdown`. Do not add raw HTML, MDX, executable frontmatter, unsafe URL schemes or unvalidated content fallbacks.
- Keep user-triggered behavior, typed catalogue data and feature state in `src/features/` and `src/guide.ts`; do not move interaction logic into Markdown.
- Use the shared Segoe UI typography and semantic Pine View design tokens from `src/styles.css` on every route. Reserve Segoe Serif Display in italic for editorial accents, using the shared serif fallback stack when unavailable. Keep navigation, controls and task content in Segoe UI; do not introduce route-specific font or brand systems.
- Keep labels, headings and interface copy consistent across Markdown, controls, empty/error states, activity messages, metadata and source examples.
- Keep public content free of customer records and credentials. Do not present an unconnected service, unmeasured outcome or unverified product claim as live fact.
- Run `npm test` and `npm run build` for content or application changes. Test GitHub Pages paths with `VITE_BASE_PATH` when changing routes, assets or Markdown links.
