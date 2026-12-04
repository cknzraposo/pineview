# Pine View repository instructions

For every task, follow the [repository purpose and practitioner blueprint in AGENTS.md](../AGENTS.md). Plan and review changes against that intent: help practitioners experience a possible university service, agree what value to test, and trace the change to a responsible implementation.

## Pull requests

- Review the diff for actionable regressions in behaviour, accessibility, content accuracy, and deployment. Explain the affected scenario and point to the changed lines. Skip style preferences and unrelated issues. Do not treat a review with no findings as proof that the change is safe.
- Keep visitor-facing copy in `content/pages/`. Preserve supported frontmatter, hash routes, heading links, and shared templates. Keep interaction logic in TypeScript. For UI changes, check keyboard access, focus, and existing shared design tokens.
- Write visitor-facing and contributor-facing copy in plain, concrete language. Do not use an em dash or en dash; use a comma, full stop, or a hyphen with spaces instead. Avoid inflated-significance phrasing ("marks a pivotal moment", "serves as", "a testament to"), vague attribution ("experts believe"), and generic AI stock phrases ("delve into", "in today's fast-paced world", "plays a crucial role in"). State the fact plainly rather than announcing its importance.
- Use example data only. Do not expose credentials or real student or customer records. Distinguish prepared demos from live integrations and illustrative outcomes from measured results. Follow the evidence workflow in `prd/prd05-mcp-ms-learn.md` for Microsoft product, availability, and licensing claims.
- For delegated fixes, change only the requested behaviour and keep existing protection, permissions, and deployment settings. Report what changed, what checks ran, and any limitations. Leave approval and merge to maintainers.
- Run `npm test` and `npm run build` for content or application changes. For route, asset, or Markdown link changes, also verify the GitHub Pages project base (`VITE_BASE_PATH=/pineview/`) and the affected paths.
