# Pine View pull requests

- Review the diff for actionable regressions in behaviour, accessibility, content accuracy, and deployment. Explain the affected scenario and point to the changed lines. Skip style preferences and unrelated issues. Do not treat a review with no findings as proof that the change is safe.
- Keep visitor-facing copy in `content/pages/`. Preserve supported frontmatter, hash routes, heading links, and shared templates. Keep interaction logic in TypeScript. For UI changes, check keyboard access, focus, and existing shared design tokens.
- Use example data only. Do not expose credentials or real student or customer records. Distinguish prepared demos from live integrations and illustrative outcomes from measured results. Follow the evidence workflow in `prd/prd05-mcp-ms-learn.md` for Microsoft product, availability, and licensing claims.
- For delegated fixes, change only the requested behaviour and keep existing protection, permissions, and deployment settings. Report what changed, what checks ran, and any limitations. Leave approval and merge to maintainers.
- Run `npm test` and `npm run build` for content or application changes. For route, asset, or Markdown link changes, also verify the GitHub Pages project base (`VITE_BASE_PATH=/pineview/`) and the affected paths.
