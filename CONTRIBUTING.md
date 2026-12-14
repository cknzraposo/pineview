# Contributing to Pine View

Thank you for your interest. Pine View is a fictional university and an open demo of an agentic software factory. Contributions from educators, service teams, architects and engineers are welcome.

## Ways to contribute

- **Bring a challenge.** Use the [no-code prompts below](#bring-a-service-challenge-without-code) for a service problem, missing test or evidence correction.
- **Frame a problem.** Use the [problem-statement skill](.github/skills/problem-statement/SKILL.md) to describe a need before choosing a solution.
- **Improve the content.** Clarify a walkthrough, improve a pattern, or add a source to the [evidence register](docs/source-register.md).

## Bring a service challenge without code

You do not need a fork. Issues are public: do not enter credentials, real records, private policy, internal decisions or identifying details. Use invented examples only. [Open the guided issue form](https://github.com/cknzraposo/pineview/issues/new?template=service-challenge.yml) or copy the prompts below into a private draft. If you choose to share it later, use a [plain GitHub issue](https://github.com/cknzraposo/pineview/issues/new).

1. Which role, task and example page are you writing about?
2. What is unclear or missing? What simpler option or expected behaviour would you compare?
3. What evidence supports the suggestion, what remains unknown and what should someone check next?

**Example:** “Registry service owner, late supporting information. The right outcome is reaching a person, not a quicker draft. Compare the template with the reviewed draft on the same invented late case. The demo shows the exception message; it does not show whether anyone receives the referral. Add a task to check who would own that hand-off.”

A university leader might contribute a missing value measure; a service owner, a better comparator; a platform lead, a source or access assumption; an AI engineering lead, a fictional regression case and its expected result. The maintainer can ask for more evidence, accept a scoped change or explain why it should be deferred. An issue is not approval for a pilot.

## How to propose a change

New to GitHub? The [Pine View GitHub collaboration guide](docs/github-collaboration-guide.md) walks through forking, opening a pull request, review and merge in your browser. You do not need write access.

In short:

1. Fork the repository and create a topic branch from `master`.
2. Edit visitor-facing copy in `content/pages/`. See the [content authoring guide](docs/content-authoring.md).
3. Follow the [local setup](README.md#run-locally), then run `npm test` and `npm run build` if you work locally.
4. Open a pull request against `master` and use the template to describe what changed, why, and how you checked it. Call out changes to workflows, deployment, dependencies or content parsing so a maintainer knows what to inspect.

For the template's **Checks** section, the optional [review-evidence skill](.github/skills/review-evidence/SKILL.md) turns notes into a case someone can repeat: steps, expected result, observed result and what was not tested. If you only ran the build, say so; it does not show what a learner saw in the browser.

GitHub may hold a fork's workflow run until a maintainer approves it. See [how a maintainer checks and approves a run](docs/github-collaboration-guide.md#5-maintainer-check-merge-and-verify). Workflow approval lets CI run; it is not approval to merge. Copilot review is advisory. A maintainer decides whether to merge after the required `build` check passes.

## Ground rules

- Use fictional or example data only. Never include credentials or real student, staff, customer or research records.
- For a suspected vulnerability, use [private security reporting](SECURITY.md), not a public issue or PR.
- Keep prepared demos distinct from live integrations, and illustrative figures distinct from measured results.
- Follow the [evidence workflow](prd/prd05-mcp-ms-learn.md) for Microsoft product, availability and licensing claims.
