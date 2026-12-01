# Pine View University

Pine View University is a fictional institution for reimagining university experiences with agentic AI. It gives university teams a shared setting to explore human needs, reusable agentic patterns and the engineering practices of an AI factory across Microsoft's AI platform.

The project is for **AI enablement leads**, **agentic AI leads**, **AI platform architects** and **AI engineers**, as well as the educators and service teams who shape university experiences. Start with a learner or colleague journey, inspect a prepared example, then use the [agentic pattern guide](docs/agentic-patterns.md) to discuss how a real solution could be designed and evaluated.

The site opens on the university homepage. **Study**, **Student life**, **Support** and **Research** lead into the university experience; the interactive **Student Guide** helps visitors explore study options. Student journeys connect application guidance, onboarding and a student space. **For colleagues** in the footer opens separate teaching, research and registry workspaces, plus repeatable presenter walkthroughs. Use **How we transform** to visit the separate transformation and learning area. Interactions use prepared examples and local state: they do not call an AI model or connect to university systems.

The **student journey map** connects discovery, application, learning, support, graduation and lifelong learning with the people, digital foundations and trust considerations behind them. It links to prepared examples where available and marks other stages as concepts. Its AI factory lifecycle describes a possible engineering approach, not a deployed factory.

## From demonstrations to reusable patterns

- **Today:** explore the university and its prepared, rules-based experiences. They use local state and do not call models or external services.
- **Pattern learning:** open **Agentic AI Pattern Library** (`#/pattern-library`) from the footer. Its architecture catalogue, ten student lifecycle candidates and scale decision guide are separate from the hands-on Learning area. The [contributor architecture guide](docs/agentic-patterns.md) and [lifecycle use cases](docs/student-experience-use-cases.md) give more context and source references. These are conceptual designs, not working agent implementations.
- **Future work:** separately scope and build agent prototypes against approved data and services. Evaluate identity, permissions, human oversight, safety, privacy, observability, cost, licensing and release readiness before any pilot or deployment.

The [optional Microsoft mappings](docs/student-experience-use-cases.md#optional-microsoft-platform-mappings) follow the use cases. They explore roles for Microsoft 365, Dynamics 365, Microsoft Foundry and Microsoft IQ without making them requirements. Verify current capabilities and conditions before implementation; names in the guide do not imply connected services or entitlement.

## Use the problem-statement skill

The [problem-statement skill](.github/skills/problem-statement/SKILL.md) helps you draft or review a problem statement before choosing a solution. It covers the problem, stakeholders, measurable success and a check for solution bias. It works outside education and needs no scripts, service credentials or Pine View files.

Visitors can download this same file from the Pattern Library overview. The site also links each architecture to a prepared demo walkthrough and identifies a Microsoft technology to evaluate for each lifecycle candidate.

- **GitHub Copilot in VS Code:** Open this repository and start a chat with a skills-compatible harness. Select `/problem-statement` from the slash menu and add your context, for example: `/problem-statement Help me frame why new students are missing first-week tasks.` See [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills).
- **GitHub Copilot CLI:** From the repository, run `copilot skill list` to confirm discovery, then ask Copilot to use the `problem-statement` skill with your notes.
- **Another harness:** Copy the `problem-statement` folder to a discovery location supported by your [Agent Skills](https://agentskills.io/specification)-compatible harness. If it does not support skill discovery, attach or paste the `SKILL.md` instructions and ask the agent to apply them to your notes.

## Maintain page content

Edit the Markdown pages in `content/pages/`. The `id`, `template`, `eyebrow`, `title` and `description` frontmatter fields identify and configure each page; write its visible copy in the Markdown body. Preview your changes with `npm run dev`. See [the content authoring guide](docs/content-authoring.md) for supported links, headings, image paths and templates.

Markdown content is checked by the Vite build/dev plugin and rendered through shared React components. It rejects missing pages, invalid metadata, unsupported links, raw HTML and missing local images. Keep interactive state and matching logic in TypeScript components; shared colours and typography belong in `src/styles.css`.

## Run locally

Use Node.js 22.18 or later and npm:

```sh
npm ci
npm test
npm run dev
```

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

The workflow in `.github/workflows/pages.yml` tests and builds on pushes to `main` or `master` and deploys through GitHub Pages. Pull requests build and test without deploying. Create or connect a GitHub repository, select **GitHub Actions** under **Settings > Pages > Build and deployment**, and confirm the repository's Actions and Pages permissions. The workflow handles both project sites (`/<repository>/`) and account sites (`/`). Navigation uses hash routes so refreshes do not require server rewrites.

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
- `src/features/TransformationDetails.tsx`: interactive comparison and evaluation examples.
- `src/features/JourneyMap.tsx` and `src/journey-map.ts`: lifecycle map, prepared-example links and conceptual stages.
- [Agentic pattern library](docs/agentic-patterns.md): reusable architectures, problem-statement template and adoption decisions.
- [Student experience use cases](docs/student-experience-use-cases.md): ten lifecycle candidates, with optional platform mappings.
- `src/App.tsx`: route composition, shared site shell and page templates.
- `src/guide.test.ts`: matching and source behavior tests.
- `src/content.test.ts`: Markdown metadata, links and required-page validation.
- `src/routes.ts` and `src/routes.test.ts`: hash-route selection and tests.
- `scenarios/prospective-student-guide/`: scenario, licensing assumptions and evidence status.
- `docs/source-register.md`: claim and evidence process.

Try the unsupported eligibility question in the guide or the evaluation fixtures in the transformation area. These fixtures illustrate desired behavior but do not evaluate an AI model or enforce security. For an actual agent, independently design and test identity, data access, safety, human oversight, evaluation and operations.

## Scope and release gate

The other five deep experiences, agent catalogue, complete value/licensing modeller and live AI integration in the PRDs remain future work. The sample value hypothesis is not evidence of benefit and is not a financial or licensing recommendation.

All Microsoft product, availability and licensing claims added later must follow `prd/prd05-mcp-ms-learn.md` and be supported by current claim-specific primary sources; unverified claims must not be presented as fact. Legal, privacy, security and brand review is required before external/public release. The presenter provides the demonstration context; direct visitors to the public site may not receive that context. See `DISCLAIMER.md` and `NOTICE.md`.
