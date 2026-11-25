# Pine View University

Pine View University is a demonstration institution. This repository contains curated example scenarios and data used to illustrate education transformation concepts and technology possibilities.

The site opens on the university homepage. **Study**, **Student life**, **Support** and **Research** lead into the university experience; the interactive **Student Guide** helps visitors explore study options. Student journeys connect application guidance, onboarding and a student space. **For colleagues** in the footer opens separate teaching, research and registry workspaces, plus repeatable presenter walkthroughs. Use **How we transform** to visit the separate transformation and learning area. Interactions use prepared examples and local state: they do not call an AI model or connect to university systems.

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
