# Repository Assessment and Transformation Plan

**Historical assessment, not today's inventory.** The current-state table below records gaps at the start of the transformation. Five hills have since been implemented for the fictional showcase. Use the [completion plan](transformation-completion-plan.md) and [validation record](frontier-showcase-validation.md) to distinguish delivered features, rehearsals and open acceptance gates.

## What exists and what to preserve

Pine View is a static React/TypeScript site built by Vite for GitHub Pages. A [typed route and template registry](../src/content/types.ts), validated [Markdown pages](content-authoring.md) and a [shared shell](../src/App.tsx) separate editorial content from interactions. The site has no backend, live AI, institution integrations, telemetry or persistent journey data. The [journey reducer](../src/journey.ts) holds example state in memory; the [programme catalogue](../data/demo/prospective-student-guide/catalogue.ts), [application presets](../src/journey-data.ts) and prepared workspaces use invented records or local fixtures. All 18 baseline tests passed before changes.

**Keep:** the fictional campus and its green, warm-neutral visual language, shared accessibility and typography conventions, hash routes, ten-stage [student journey map](../src/journey-map.ts), [presenter paths](../src/walkthroughs.ts), and prepared student and colleague workspaces. Keep the [pattern library](agentic-patterns.md), [lifecycle use cases](student-experience-use-cases.md), [source register](source-register.md), scenario evidence and licensing files, and [demo disclaimers](../DISCLAIMER.md). They already give visitors inspectable examples, simpler comparators, named human boundaries and a clear separation between a demonstration and a live service.

## Current-state map against the Frontier University brief

| Requirement | Assessment | Evidence and gap |
|---|---|---|
| Transformation thesis | Existing but needs improvement | [Narrative PRD](../prd/prd01-frontier-transformation-narrative.md) and the [transformation page](../content/pages/explore.md) connect human needs, trust and reuse. Lead with institutional improvement, not the AI factory. |
| Business outcomes | Partially implemented | [Lifecycle cases](student-experience-use-cases.md) propose observable learner outcomes; there is no institutional outcome register or ownership chain. |
| University baseline | Partially implemented | [Brand PRD](../prd/prd00-pineview-setup.md#5-fictional-institutional-profile) gives an invented institutional profile; current service performance, cost and capacity are not established. |
| Student experience | Existing and strong | The journey map and prepared discovery, application, onboarding, learning and support flows make friction and possible changes tangible. Several later stages correctly remain conceptual. |
| Staff experience | Existing but needs improvement | [Teaching, research and registry workspaces](../content/pages/staff.md) show bounded tasks, not end-to-end staff service journeys. |
| Operating model | Partially implemented | Patterns distinguish shared foundations from local ownership. Funding, process accountability, cross-service hand-offs and decision rights are not coherently applied to a hill. |
| Transformation hills | Missing | Lifecycle stages, transformation horizons and adoption gates exist, but none is a bounded change with a baseline, decision and follow-on capability. |
| Agentic operating model | Partially implemented | [Trust/platform PRD](../prd/prd03-intelligence-trust-and-platform.md) specifies agent records and governance. There is no operating service or exercised control plane. |
| Human-agent responsibilities | Existing but needs improvement | Guidance, read-only coordination and draft approval boundaries are good examples. Assign a specific accountable role, escalation path and failure procedure per hill. |
| Data and knowledge | Partially implemented | A curated guide catalogue and prepared fixtures demonstrate grounding. Authoritative sources, stewardship, quality, freshness and retention need hill-specific contracts. |
| Integration | Partially implemented | The patterns describe read and approval flows; the site exercises no APIs, events or system-of-record integration. Institutional interfaces and access remain unknown. |
| Microsoft capability mapping | Existing but needs improvement | The [source register](source-register.md) documents conditional, requirement-related mappings. Keep those as technical references; scenario feasibility, availability and entitlement are unverified. |
| Architecture | Partially implemented | Five reusable patterns and a well-defined demo architecture exist. A layered institutional design tied to service and control requirements does not. |
| Security | Partially implemented | Least privilege and access boundaries are documented. Prepared checks do not prove authentication, record isolation, incident response or audit controls. |
| Privacy | Partially implemented | The site excludes real records and asks visitors not to enter them. A live-pilot privacy assessment, minimisation and retention policy are still required. |
| Responsible AI | Existing but needs improvement | The demo defers consequential decisions to people and has evaluation prompts. Representative accessibility and equity tests, calibrated fallback and review-load evidence are missing. |
| Governance | Partially implemented | The [adoption guide](agentic-patterns.md#decision-guide-for-adoption-at-scale) has stage gates. No hill has recorded approvals, named decision owners and triggers for review. |
| Value and benefits | Partially implemented | [Value PRD](../prd/prd04-value-and-scale-decision.md) distinguishes value and readiness, but no hill has a benefit register with owners or separates realised benefits from estimates. |
| Costs | Partially implemented | The [licensing and value PRD](../prd/prd08-licensing-and-value-modelling.md) specifies inputs. There is no implemented estimate or actual spend record. |
| AI consumption | Partially implemented | Consumption is a design concern in the value PRD. No model is invoked or metered; there is no hill-specific consumption estimate. |
| FinOps | Partially implemented | Budget and threshold concepts exist in PRDs; metering, cost per outcome, funding ownership and response to overruns are not exercised. |
| Measurement | Partially implemented | The use cases describe what to test. Cohorts, denominators, time windows, guardrails and agreed decision thresholds are missing. |
| Evidence | Existing but needs improvement | Official platform sources and [scenario claim records](../scenarios/prospective-student-guide/evidence.yaml) coexist with demonstration fixtures. No institutional outcome evidence has been collected. |
| Roadmap | Partially implemented | [Early-journey options](../prd/prd07-early-student-journey-mvp-strawman.md) and horizons suggest progression. No evidence-led hill sequence shows which capabilities compound or when to stop. |
| Executive narrative | Conflicting | The README opens with an AI factory for practitioners; the transformation page opens with journey and pattern links. Both should lead with the business problem, evidence and decision while leaving the practitioner material useful. |
| Technical exploration | Existing and strong | The learning area, pattern walkthroughs, source and presenter controls are usable as progressive disclosure. They need backlinks from the relevant business decision. |

## Transformation hill candidates

These are candidates for the fictional showcase, not a ranking of real university investments.

| Candidate | Existing material | Outcome to test and reusable capability |
|---|---|---|
| Study discovery | [Prospective Student Guide](../scenarios/prospective-student-guide/scenario.md) | More learners identify a suitable option and a next step without mistaking guidance for eligibility; approved catalogue and adviser hand-off. |
| Application and offer hand-off | [Application Navigator](../content/pages/application.md), [Registry Assistant](../content/pages/registry.md) | More applicants correctly identify the next action without misreading an unfinished decision; authorised status and exception-routing conventions. |
| **Student onboarding** | [Onboarding Checklist](../content/pages/onboarding.md) and the prospect-to-student presenter path | More new students complete first-week preparation on time without false readiness; service ownership, step dependencies, status freshness and accessible fallback. |
| Student success | [Student Workspace](../content/pages/student.md), [Support Navigator](../content/pages/support.md) | More students find the right human support in time without risky referrals or profiling; approved support directory and service hand-offs. |
| Teaching and learning | [Teaching Studio](../content/pages/teaching.md), [Student Workspace](../content/pages/student.md) | Reduce time to a usable course draft without reducing academic or accessibility quality; source stewardship and review criteria. |
| Research services | [Research Workspace](../content/pages/research-workspace.md) | Help researchers find current guidance and route exceptions correctly; versioned sources and governed definitions. Funding and ethics decisions remain with people. |
| Staff service delivery | [Registry Assistant](../content/pages/registry.md) as the operations analogue | Reduce repeat handling without bypassing review; accountable service intake, evidence and approval. HR, finance and procurement remain separate discovery work. |

**Reference slice: student onboarding, from accepted offer to first scheduled teaching day.** The Guide is the most documented scenario and should remain a good discovery example. Onboarding is a better showcase of operating-model change: the existing demo already connects application readiness, multiple service-owned steps and the student space. It gives a clear comparator (an improved static checklist), meaningful failure cases and a reusable upstream/downstream hand-off without giving automation decision or write authority. This selection is for the showcase, not a live investment recommendation.

## Smallest useful transformation

- **Enhance** the existing `#/explore` route as the executive entry, with a concise baseline, first hill, decision and links into student, practitioner and technical material. Keep the university homepage student-facing and retain the study-discovery comparison and evaluation interactions.
- **Refactor the information model, not the rendering stack.** Use a stable hill ID and ordered record in Markdown, tied to a journey, process, responsible service and evidence, not to an agent or product. Use the existing page registry and scenario/evidence convention. Put the complete P1 record under `scenarios/`; expose a summary in the existing UI. Introduce a structured registry or shared runtime schema only when a second hill proves the need.
- **Add** a common hill record, evidence rules and economics fields. Reuse shared authoring, presenter and demo fixtures, approval and read-only pattern contracts, and source tracking. Missing shared capabilities include verified identity and integration contracts, data ownership and knowledge lifecycle, agent inventory, evaluation/monitoring, audit and FinOps. Define them as design and test requirements before making any deployment commitments.
- **Remove nothing.** Change the order and emphasis of the existing narrative; retain the working examples, documentation, routes and design tokens.

## Prioritised backlog

See the [completion plan](transformation-completion-plan.md) for cross-stage dependencies, delivery increments and release gates.

| Priority | Deliverable and exit criterion |
|---|---|
| **P0 - Foundation** | Establish an outcome-led executive entry and a reusable hill record with evidence, operating-model, trace and economics fields. Publish a first onboarding hypothesis, distinguish the invented institutional context from missing service baselines, and show why the current decision is discovery only. Existing routes, workflows and interactions still work. |
| **P1 - Reference vertical slice** | Make the onboarding record canonical and link it to the prepared checklist. Exercise current instructions, an improved accessible static checklist and the read-only design using explicitly labelled example data. Cover unknown status, staff hand-off, representative accessibility, measures and decision thresholds. Produce auditable cost, benefit, risk and control records, and conditionally sourced mapping only where needed. Pass all brief quality gates before presenting a complete slice. |
| **P2 - Cross-scenario capabilities** | Extract contracts proven in P1 for identity and access, data and knowledge, integration, agent inventory, evaluation, monitoring, governance and FinOps. Document what is demonstrable locally and what needs an approved live pilot. |
| **P3 - Portfolio expansion** | Reuse the model for student success, teaching, research and staff services; use the application/discovery examples as adjacent hills where evidence warrants. Show how each decision and capability affects the next investment. |
| **P4 - Experience refinement** | Test information finding and decision comprehension with executive and technical audiences. Refine navigation, dashboards, accessibility and responsive storytelling after the data model stabilises. |

## Assumptions, risks and first increment

- The institution, roles and fixtures are illustrative. No institution, source system, budget, approvals, service performance or benefits have been confirmed. No new platform or commercial claims are needed for P0. Validate any material P1 Microsoft claim via the [official evidence workflow](../prd/prd05-mcp-ms-learn.md) and do not infer licence rights.
- Cross-service ownership, stale or conflicting data, accessibility barriers and added support workload could eliminate the benefit. The demo cannot prove controls or economic viability. Retain the staffed route, compare simpler options, and distinguish capacity from cashable benefits.
- **First increment:** make the existing transformation page answer what should improve, what is known, who owns the change and what evidence would justify proceeding. Introduce the common hill record and link to it from the README. Preserve the existing site shell, demos and platform references. Validate Markdown, routes and the Pages build. Passing those checks establishes only the P0 narrative and information model, not a P1 outcome or a pilot approval.

## P0 increment record

The [transformation page](../content/pages/explore.md) now leads with onboarding and its discovery decision, and the [common hill record](transformation-hills.md) defines how to carry the outcome through to evidence. No routes, interaction logic or visual styles changed. All 18 tests passed again; the `/pineview/` production build and a browser smoke test at 375px verified the decision, keyboard access to the existing comparison and evaluation example, and progress on the linked onboarding checklist.

The foundation meets the brief's narrative gates: a technology-neutral problem, an explicit evidence gap, a measurable proposed outcome, bounded authority and a conditional next hill. The onboarding scenario itself is not complete. P1 still needs comparator evidence, a cost and benefit model, evaluated controls and an accountable decision record before it can support a pilot recommendation.

## P1 increment record

The [student onboarding reference scenario](../scenarios/student-onboarding/scenario.md) and [interactive comparison](../content/pages/onboarding-comparison.md) now cover current instructions, an improved static checklist and a read-only readiness view. The existing checklist, routes and presenter flow are preserved. The comparison shows how a missing or unreliable status reaches a human owner rather than counting as ready. It shows thresholds for invented intake examples and a separate cost calculation that does not apply to any option. The static checklist is the first option to investigate: it beats current instructions by 11 points in the model, while the read-only design adds 3 points over static against a 5-point screen.

The slice exercises the brief's quality gates with fixtures: measurable readiness, baseline and alternatives, service ownership, bounded read access and human accountability, requirement-linked optional platform mappings, costs, controls and an evidence-led decision. None of the demo results approves a pilot. The live baseline, representative accessibility and staffed hand-off evidence, server-side authorisation and privacy assurance, and cost envelope are still open. Keep the decision at discovery only; a future shared contract should preserve these boundaries.

Verification: 23 automated tests and the `/pineview/` production build passed. Browser checks exercised all six example statuses, keyboard controls, navigation to the support route, the original checklist and both comparison layouts from 320 to 1,280 CSS pixels. These are demo checks, not a usability study or production control assessment.
