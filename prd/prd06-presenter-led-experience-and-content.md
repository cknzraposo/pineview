# Pine View experience and content direction

## Status

This amendment records the current experience direction and supersedes conflicting public-site presentation details in PRD 00 sections 6 to 8. Internal privacy, legal, security, evidence, data provenance and release-review obligations remain in force.

## University-first experience

- The root route presents the university experience.
- The Student Guide is a visitor-facing study interaction.
- Transformation and engineering-learning material live in a separate secondary area.
- Every route uses the shared Pine View fonts, semantic colours, theme behavior, controls and responsive layout.

## Presenter-led introduction

The presenter supplies the context for the demonstration. Do not place repeated fictional/synthetic-data disclosures in the site header, footer or page entry areas. Do not describe the institution, sample records or services as real, deployed or connected. Keep route-specific operational limitations where they help a person understand what an interaction does or does not do.

Direct visitors to the public GitHub Pages URL may not receive the presenter’s context. To address this for public sharing, the site shell shows one slim notice above the header that identifies Pine View as an imagined university and agentic software factory demo, linking to the About page. The About page explains the purpose, how the site was built, where to start and how to collaborate. Do not add further repeated disclosures to the header, footer or page entry areas. This does not permit adding customer information, implying real outcomes or bypassing the existing release-review process.

## Content ownership and implementation

- Maintain page narrative and ordinary visitor-facing prose as Markdown in `content/pages/`.
- Render Markdown into accessible HTML with the shared React templates and semantic design tokens.
- Keep UI behavior, matching rules, state, and typed programme references in code.
- Validate page metadata, internal routes, image references, and supported Markdown at build time.
- Keep GitHub Pages deployment static and compatible with repository subpaths.
