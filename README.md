# Pine View University

## At a glance

- **What it is:** A fictional university in Aotearoa New Zealand and a practitioner blueprint for AI-enabled services. Experience a possible change, bring colleagues together to decide what value it would need to deliver, then learn how to test the technology. The repeatable delivery process is what Pine View means by an **agentic software factory**.
- **Why it exists:** To help institutions move beyond isolated AI pilots. Each change starts with a human problem, is tested against simpler options, and leaves reusable patterns, controls and evidence. Agentic AI is one option, not the goal.
- **How it is maintained:** Requirements and agent briefs in [`prd/`](prd/), [repository instructions](.github/copilot-instructions.md) and [skills](.github/skills/) guide the work. For a concrete example of today's process, follow the [build-guide PR with advisory Copilot review and a build check](https://github.com/cknzraposo/pineview/pull/15), the merge decision, then the [separate Pages build and deployment](https://github.com/cknzraposo/pineview/actions/runs/47018094661).
- **Who it's for:** University and service leaders, educators, AI enablement leads, architects and engineers.
- **Where to start:** [Experience a Registry request](https://cknzraposo.github.io/pineview/#/registry) → [run the team exercise](https://cknzraposo.github.io/pineview/#/pattern-library/decision-guide) → [trace the requirement into technology](https://cknzraposo.github.io/pineview/#/learn). One person can explore alone or lead colleagues through the same case.
- **What it is not:** A real university, a running AI factory or a live integration. It uses fictional data and reports no measured outcomes. See the [disclaimers](#disclaimers).
- **Collaborate:** [Bring a service challenge or evidence correction](CONTRIBUTING.md#bring-a-service-challenge-without-code). No code contribution is required.

| Your starting question | Leave with |
|---|---|
| University leader: What changes for learners and staff? | [A value hypothesis and the reason to investigate, refine or defer](https://cknzraposo.github.io/pineview/#/explore/portfolio). |
| Service owner: Would a simpler template work as well? | [A discovery decision with a comparator, owner and staffed fallback](https://cknzraposo.github.io/pineview/#/pattern-library/decision-guide). |
| Technology platform lead: Where must the system stop? | [A source, access and review boundary to check with the service owner](https://cknzraposo.github.io/pineview/#/pattern-library/patterns/human-reviewed-workflow). |
| AI engineering lead: What would I build and test? | [A repeatable Registry exercise](https://cknzraposo.github.io/pineview/#/learn) and [a conditional Microsoft implementation path](https://cknzraposo.github.io/pineview/#/pattern-library/build-guide). |

**“Microsoft, how would you help us do this?”** Use the [Registry leadership brief on the showcase](https://cknzraposo.github.io/pineview/#/pattern-library/build-guide) or [read it on GitHub](content/pages/build-guide.md#microsoft-how-would-you-help-us-do-this). It sets out what to ask Microsoft to demonstrate, what remains the university’s responsibility, and how to compare the investment with a template or the existing case workflow.

## Overview

Pine View University is a fictional university in Aotearoa New Zealand and a hands-on showcase for improving student and staff services. It starts with how a service works today, tests a bounded change to roles and processes, and asks whether the outcome, cost and risk justify the next investment. Agentic AI is one option, not the goal.

Open the [interactive transformation showcase](https://cknzraposo.github.io/pineview/#/explore) to experience Registry and explore all five service improvements, or “hills”. Each hill has a decision brief and a delivery view. Compare the [Registry decision](https://cknzraposo.github.io/pineview/#/explore/hills/staff-service-delivery) with [what you can try](https://cknzraposo.github.io/pineview/#/explore/hills/staff-service-delivery/delivery), or inspect its [canonical scenario on GitHub](scenarios/staff-service-delivery/scenario.md). All five hills are in discovery; no institutional outcome has been measured. See the [current validation record](docs/frontier-showcase-validation.md) and [common hill record](docs/transformation-hills.md).

The [student onboarding reference scenario](scenarios/student-onboarding/scenario.md) records the requirements, economic evidence to collect, controls and decision. The `#/explore/onboarding` comparison makes the three approaches and their evidence limits visible without changing the existing student checklist. Round-dollar examples explain the method only; no hill is priced.

Open `#/explore/portfolio` to compare all five hill decisions. The [institutional model](docs/frontier-institutional-model.md) traces shared responsibilities, architecture, controls and economics across the hills. The [completion plan](docs/transformation-completion-plan.md) and [validation record](docs/frontier-showcase-validation.md) separate showcase release from live-pilot approval.

The site pairs a simulated university with a separate **Agentic AI Pattern Library**. Educators, service teams, AI enablement leads, architects and engineers can reuse its patterns, walkthroughs and portable skills to explore what they might build on Microsoft's AI platform. Pine View does not deploy an AI factory or connect to live university systems.

## Follow a use case from problem to decision

1. **Start with a human need.** Use the [problem-statement skill](#use-the-problem-statement-skill) to define the problem, identify stakeholders and describe measurable success without assuming AI is the answer.
2. **Follow the student journey.** Use the [map below](#student-journey-map) to see where each scenario fits, then open the interactive map (`#/journey-map`) to explore all fourteen stages. The map follows business events rather than any one university's labels, and the lifecycle glossary (`#/journey-map/glossary`) helps teams map their own terms. The NZ sector glossary (`#/glossary`) covers governance, academic structure, funding and reporting terms such as EFTS and the Single Data Return. The footer's **For colleagues** link leads to teaching, research and registry examples.
3. **Try a pattern.** Open the [Agentic AI Pattern Library on GitHub Pages](https://cknzraposo.github.io/pineview/#/pattern-library), or read the [pattern library in Markdown](docs/agentic-patterns.md). Five [architecture walkthroughs](content/pages/architecture-patterns.md) show what to click, what to notice and what the demo cannot prove.
4. **Compare options and decide what to test.** Each [lifecycle use case](docs/student-experience-use-cases.md) links to a dedicated detail page with a simpler comparator, relevant patterns and conditional Microsoft mappings. Use the [decision and test record](docs/decision-and-test-record.md) and the [adoption decision guide](docs/agentic-patterns.md#decision-guide-for-adoption-at-scale) to agree what evidence would justify a prototype, pilot or wider rollout.

To compare study discovery, application navigation and staff workflow support, use the [Decision Guide on GitHub Pages](https://cknzraposo.github.io/pineview/#/pattern-library/decision-guide) and choose **Early student journey MVP pattern**, or [read and copy the pattern in Markdown](content/pages/adoption-decisions.md#early-student-journey-mvp-pattern).

The separate **Learning area** (`#/learn`) lets readers inspect the prepared code. The [Microsoft platform mappings](docs/student-experience-use-cases.md#microsoft-platform-mappings) are a core part of the showcase, not a claim that the demos run those services or that institutions are entitled to use them.

## Student journey map

![Student journey map from choosing a programme through learning and support to graduation and lifelong learning, with university teams and supporting digital platforms shown below](prd/student-journey-map.png)

The map gives the scenarios a shared context:

- **Choosing and joining:** The Student Guide, application navigator and onboarding checklist illustrate how someone can compare programmes, understand their application status, accept an offer, see whether course registration and enrolment are complete, and prepare to start.
- **Learning and progressing:** The student space, registry workspace and support navigator show how learners can find course information, understand changes and withdrawals, and find the right support. Progression and re-enrolment are represented as concepts.
- **Completing and beyond:** Completion and conferral, graduation and lifelong learning show where future scenarios could help with the transition to alumni and continuing education.

The curve is illustrative; it does not measure student sentiment or outcomes. See the [lifecycle use cases](docs/student-experience-use-cases.md) for all fourteen scenarios and [Notices and attribution](NOTICE.md) for image reuse.

## Use the problem-statement skill

The [problem-statement skill](.github/skills/problem-statement/SKILL.md) helps you draft or review a problem statement before choosing a solution. It includes a review checklist and worked examples for briefs with and without evidence. It works outside education and needs no scripts, service credentials or Pine View files. Use the [Decision Guide](https://cknzraposo.github.io/pineview/#/pattern-library/decision-guide) or its [Markdown PRD walkthrough](content/pages/adoption-decisions.md#turn-the-problem-into-a-prd) to turn a validated statement into testable requirements.

Visitors can download the same file from the [Skills library](https://cknzraposo.github.io/pineview/#/pattern-library/skills).

- **GitHub Copilot in VS Code:** Open this repository and start a chat with a skills-compatible harness. Select `/problem-statement` from the slash menu and add your context, for example: `/problem-statement Help me frame why new students are missing first-week tasks.` See [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills).
- **GitHub Copilot CLI:** From the repository, run `copilot skill list` to confirm discovery, then ask Copilot to use the `problem-statement` skill with your notes.
- **Another harness:** Copy the `problem-statement` folder to a discovery location supported by your [Agent Skills](https://agentskills.io/specification)-compatible harness. If it does not support skill discovery, attach or paste the `SKILL.md` instructions and ask the agent to apply them to your notes.

## Choose a skill for the task

| What do you need to do? | Start here | Leave with |
|---|---|---|
| Describe what is going wrong without prescribing AI | [Frame a problem](content/pages/skills-library.md#frame-a-problem) | A service problem and what remains unknown |
| Bring colleagues together around a learner's request | [Facilitate a service workshop](content/pages/skills-library.md#facilitate-a-service-workshop) | Independent predictions, points of disagreement and a next step |
| Find out whether a simpler option is good enough | [Design a comparison](content/pages/skills-library.md#design-a-comparison) | Comparable cases and a rule for deciding before the test runs |
| Tell a reviewer exactly what was checked | [Report review evidence](content/pages/skills-library.md#report-review-evidence) | Steps to repeat, expected and observed results, and what was not tested |

Use the [Registry exercise](content/pages/adoption-decisions.md#run-the-registry-team-exercise) and the [decision and test record](docs/decision-and-test-record.md) with or without an assistant. See the [complete practitioner skills library](content/pages/skills-library.md) for proposal, responsibility, capability and readiness skills. The workshop, comparison and reporting prompts draw on [gstack's approach to questioning plans and showing review evidence](https://github.com/garrytan/gstack/tree/48c50b7acc02a3e524ba11b6b1266d9809290f34); they are written for Pine View and do not require gstack.

## Maintain page content

Edit the Markdown pages in `content/pages/`. The `id`, `template`, `eyebrow`, `title` and `description` frontmatter fields identify and configure each page; write its visible copy in the Markdown body. Preview your changes with `npm run dev`. See [the content authoring guide](docs/content-authoring.md) for supported links, headings, image paths and templates.

Markdown content is checked by the Vite build/dev plugin and rendered through shared React components. It rejects missing pages, invalid metadata, unsupported links, raw HTML and missing local images. Keep interactive state and matching logic in TypeScript components; shared colours and typography belong in `src/styles.css`.

## Contribute

New to GitHub? Follow the [Pine View GitHub collaboration guide](docs/github-collaboration-guide.md) to practise a change as a contributor, reviewer, or maintainer. You can use your browser; you do not need write access to open a pull request from a fork.

- **Pick a small change.** Try a scenario first, then improve a walkthrough, clarify a pattern, or add a source to the [evidence register](docs/source-register.md). Use example data only.
- **Open a pull request.** Fork the repository if you do not have write access. Create a topic branch, run `npm test` and `npm run build`, then open a PR against `master`. Describe what changed and how you checked it.
- **Triage Copilot feedback.** GitHub automatically requests one Copilot review for eligible PRs targeting `master` when ready for review. Drafts and later pushes do not trigger another review under the repository rule; a maintainer can request a re-review when useful. See the [repository review instructions](.github/copilot-instructions.md). A Copilot review is advisory, not approval to merge.
- **Delegate selected fixes, not the merge.** A maintainer can use [Fix with Copilot](https://docs.github.com/copilot/how-tos/use-copilot-agents/use-code-review) on an actionable finding if the cloud agent is available. Specify which finding to fix; use an update to the PR branch when offered and authorised, or review a separate fix PR. If delegation is unavailable, fix it manually. Inspect the resulting diff, approve any agent-triggered workflows only after inspecting the changes, and decide whether to merge once required checks pass.
- **Wait for the required check.** `master` requires a PR, an up-to-date branch and the passing GitHub Actions `build` check. Direct pushes, force pushes and branch deletion are blocked, including for administrators. If GitHub holds a fork run, a maintainer [inspects the changes before approving the run](docs/github-collaboration-guide.md#5-maintainer-check-merge-and-verify). PRs run tests and build without uploading a Pages artifact or deploying.
- **Use the same path for automation.** Have a bot open a regular PR from a topic branch using a scoped GitHub App installation token. Give it only the access it needs to push its branch and open PRs; it gets no protection bypass. The default Actions `GITHUB_TOKEN` is not enabled to create or approve PRs in this repository. A maintainer can review and merge when the checks pass.

## Run locally

Use Node.js **24.23.0** and its bundled npm **11.21.3**, the same versions as CI. If you use `nvm`, run `nvm install` and `nvm use` from the repository root to read [`.nvmrc`](.nvmrc). Otherwise install the [pinned Node.js release](https://nodejs.org/dist/v24.23.0/) directly. Check the versions before installing dependencies:

```sh
node --version
npm --version
npm ci
npm test
npm run dev
```

`npm ci` installs the versions in `package-lock.json` and verifies the recorded integrity hashes. The lockfile points to a public Microsoft package mirror for package tarballs. You do not need to set a registry override or provide credentials; your machine needs HTTPS access to the mirror. Keep the lockfile unchanged for edits that do not affect dependencies or package metadata. If downloads fail, check access to the locked URLs before regenerating it.

For a production build and local preview:

```sh
npm run build
npm run preview
```

The guide uses only in-memory state, which is lost on reload; its reset control restores the initial state. Do not enter real personal, student, customer, commercial or research data.

## Research Microsoft documentation with MCP

Microsoft Learn MCP is a contributor research tool, not a dependency of the site. Its official Streamable HTTP endpoint is `https://learn.microsoft.com/api/mcp`. In VS Code, contributors can opt in by adding the following to their own workspace's `.vscode/mcp.json`:

```json
{
  "servers": {
    "microsoft-learn": {
      "type": "http",
      "url": "https://learn.microsoft.com/api/mcp"
    }
  }
}
```

In Copilot Chat agent mode, enable or trust the server when prompted and try: “Find the current Microsoft Learn overview of Fabric IQ.” See the [official setup guidance](https://learn.microsoft.com/training/support/mcp-get-started) and [server overview](https://learn.microsoft.com/training/support/mcp). Do not send private data or credentials in queries. A browser request is not a connection test for this MCP endpoint.

Use focused searches and retrieve primary sources for material claims; record evidence and conditions in [the source register](docs/source-register.md) and scenario evidence as required by [the evidence workflow](prd/prd05-mcp-ms-learn.md). Product Terms and applicable agreements remain authoritative for licensing decisions.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` tests and builds on pull requests, pushes to `master`, and manual runs. Only successful builds from a push or manual run on `master`, the default branch, upload a Pages artifact and deploy. Pull requests use the read-only `build` job. To deploy your own copy, select **GitHub Actions** under **Settings > Pages > Build and deployment**, and confirm the repository's Actions and Pages permissions. The workflow handles both project sites (`/<repository>/`) and account sites (`/`). Navigation uses hash routes so refreshes do not require server rewrites.

If the build succeeds but `deploy-pages` reports **404 Not Found**, check that Pages is enabled and **Source** is set to **GitHub Actions**, not **Deploy from a branch**. Confirm that the `github-pages` environment allows the branch you are deploying. After correcting the settings, re-run the failed deployment or run **Build and deploy Pages** from the **Actions** tab.

To test a project base locally in PowerShell:

```powershell
$env:VITE_BASE_PATH = '/pineview/'
npm run build
npm run preview
```

Then visit `http://localhost:4173/pineview/` for the university homepage, `http://localhost:4173/pineview/#/study` for programmes, `http://localhost:4173/pineview/#/application` for application guidance, `http://localhost:4173/pineview/#/onboarding` for getting ready to start, `http://localhost:4173/pineview/#/student` for the student space, `http://localhost:4173/pineview/#/student-life` for student life, `http://localhost:4173/pineview/#/support` for support, `http://localhost:4173/pineview/#/research` for public research information, `http://localhost:4173/pineview/#/staff` for colleague workspaces and presenter tools, `http://localhost:4173/pineview/#/teaching` for course design, `http://localhost:4173/pineview/#/research-workspace` for the research demo, `http://localhost:4173/pineview/#/registry` for registry service, `http://localhost:4173/pineview/#/demo` for the guide and `http://localhost:4173/pineview/#/explore` for the transformation area. Programme detail routes use `#/study/climate`, `#/study/digital-futures` and `#/study/community-health`. Existing `#/learn` and `#/about` links continue to work. The workflow compiles Markdown into the static site; GitHub Pages needs no server-side content service. An actual Pages deployment requires a configured GitHub repository and permission; this repository does not provision either. Pages sites are publicly accessible: do not publish customer information or secrets.

## Learning and implementation

- `content/pages/`: Markdown copy for the university homepage, study directory and programme details, application journey, onboarding, student space, colleague workspaces, student life, support, research, guide, transformation, learning and About routes.
- `src/content/markdown-plugin.ts`: build/dev content loading and validation.
- `src/content/markdown-content.tsx`: shared, safe Markdown rendering.
- `src/features/StudentGuide.tsx`: deterministic matching interaction.
- `src/features/TeachingStudio.tsx`, `ResearchWorkspace.tsx` and `RegistryAssistant.tsx`: prepared colleague-workspace interactions.
- `src/guide.ts`: programme matching logic.
- `data/demo/prospective-student-guide/catalogue.ts`: curated guide catalogue and source references.
- `src/features/TransformationDetails.tsx`: interactive comparison for study discovery. `src/features/LearningExamples.tsx` contains the source examples and worked Student Guide safety checks.
- `src/features/JourneyMap.tsx` and `src/journey-map.ts`: lifecycle map, prepared-example links and conceptual stages.
- [Agentic pattern library](docs/agentic-patterns.md): reusable architectures, problem-statement template and adoption decisions.
- [Student experience use cases](docs/student-experience-use-cases.md): fourteen lifecycle candidates, each with a Microsoft capability mapping.
- `src/App.tsx`: route composition, shared site shell and page templates.
- `src/guide.test.ts`: matching and source behavior tests.
- `src/content.test.ts`: Markdown metadata, links and required-page validation.
- `src/routes.ts` and `src/routes.test.ts`: hash-route selection and tests.
- `scenarios/prospective-student-guide/`: scenario, licensing assumptions and evidence status.
- `docs/source-register.md`: claim and evidence process.

## Disclaimers

- **Fictional institution.** Pine View is not a real university or education provider. It does not accept applications, enrol students or issue qualifications. People, records, programmes and scenarios are illustrative unless stated otherwise.
- **Prepared demos, not production systems.** Interactions use local rules and example data. They do not call AI models, connect to university systems or make real admissions, academic or wellbeing decisions. Evaluation examples do not test a live model or enforce security controls. Do not enter real student, personal, customer, commercial or research data, or credentials.
- **No endorsement, advice or guarantees.** Microsoft references describe technologies to evaluate, not an endorsement, partnership, validated integration or licensing entitlement. Capabilities and terms can change. Costs and benefits are illustrative and unmeasured; they are not financial or licensing advice.

Read the full [demonstration disclaimer](DISCLAIMER.md) and [third-party notices](NOTICE.md).

## Before a live pilot or public release

Scope live agent work separately. Use approved data and independently validate identity, permissions, safety, human oversight, evaluation, monitoring, costs and operational readiness. Follow the [Microsoft evidence workflow](prd/prd05-mcp-ms-learn.md) for product, availability and licensing claims. Complete appropriate legal, privacy, security and brand review before external or public release.

## Licence

Original Pine View repository material is available under the [MIT License](LICENSE). Third-party assets, dependencies and trademarks are not relicensed; see [Notices and attribution](NOTICE.md) for applicable terms and exclusions.
