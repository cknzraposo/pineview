# How Pine View would operate across hills

This is an illustrative operating and architecture model, not an installed environment. It accompanies the [portfolio decision register](../content/pages/transformation-portfolio.md) and its five canonical hill records.

## Starting point and accountable work

Pine View is an imagined university in Aotearoa New Zealand: 28,000 students, 3,200 staff, three campuses and online study. For the showcase, assume separate enrolment, learning, timetable, support and research systems with locally maintained instructions. These are context assumptions. Actual completion, quality, demand, repeat handling, spend and system readiness are **not established**. Use each hill's baseline plan, not an invented number, to decide what evidence to collect first.

| Decision or work | Service team owns | Central team or sponsor owns |
|---|---|---|
| Design the service | Service owner defines outcomes, the simplest comparator, hand-offs, staffing and the students or staff affected; frontline people resolve exceptions. | Sponsor sequences work and funds time for training, staffing and change; learner representatives help identify barriers. |
| Publish guidance and use data | A steward for each source defines authority, review dates and allowed use. Source owners correct records. | Data governance defines classification, approved retention and permissions. Include appropriate Māori data governance and community representation. |
| Use automation or an agent | A named owner defines the allowed task, source, authority, fallback and what a person must review. No agent owns admissions, academic, welfare, ethics, employment or financial decisions. | Platform and assurance teams review identity, isolation, audit, evaluation and rollback. Vendors or partners cannot expand scope without accountable approval. |
| Spend and change the service | Service owner measures capacity, support burden and outcomes. | Finance checks rates, allocation, consumption limits and funding. The sponsor can fund a bounded experiment, refine it, retain the simpler route, or stop. |
| Operate or suspend | Frontline staff use the manual route and report quality or access failures. | Security/privacy and accessibility leads can block release. Operations can disable an unsafe service and verify recovery before restoring it. |

## Shared capabilities and readiness

Readiness describes the work demonstrated, not institutional maturity scores. **Outlined** means the architecture and owner are named; **rehearsed** means the behaviour was exercised with example data. No capability is rated operational.

| Capability and owner | Illustrative readiness and evidence | Required before a live pilot |
|---|---|---|
| Identity and scoped access — identity lead and record owner | Rehearsed: onboarding denied fixture returns no record details. Public student support needs no sign-in and receives no onboarding state. | Verify subject and purpose at server and record boundaries, least privilege and isolation. Deny when identity or scope cannot be verified. |
| Trusted knowledge and data — publishing team and data steward | Rehearsed: [freshness rule](../src/status-evidence.ts) is used for both onboarding and the public support directory, with independent freshness limits. Research refuses to rely on working notes for policy. | Approve source authority, effective dates, retention and dispute handling. Discontinue uncertain guidance; give users a staffed path. |
| Read-only coordination and workflow — integration lead and process owner | Rehearsed: pending enrolment stops dependent confirmations; Registry requires local approval and routes exceptions to people. | Approve read scopes and interfaces, isolate systems of record, test outages and duplicates, and audit approved decisions. Fall back to the checklist or manual work when dependencies fail. |
| Agent inventory — service owner and central assurance | Outlined: no agents are deployed. Any future entry records objective, owner, identity, sources, tools, access, permitted and prohibited actions, reviewer, escalation, memory/retention, evaluation, monitoring, consumption and disable procedure. | Register and re-evaluate every scope, model or tool change. Refuse consequential action outside authority; disable on failed controls. |
| Evaluation and observability — service quality lead and operations | Rehearsed: executable state and cost checks and reviewer task scripts; no real telemetry. | Measure representative outcomes and failure rate. Alert on false readiness, policy errors, access incidents, equity/access barriers and spend. Retain only approved decision and incident data, investigate and fall back. |
| Governance and economics — sponsor, privacy/security leads, finance | Rehearsed: every hill has ownership, comparator, thresholds, uncertainty and a discovery decision. Teaching and research illustrate holding despite apparent gains. | Agree a cost envelope and capacity. Monitor unit cost and support hours by window; pause on budget or hard-control breach; govern privacy, accessibility and rollbacks before expanding. |

## Logical architecture and requirement trace

Read top to bottom for a future design, not as a mandatory technology stack. Trust and operations apply across all layers.

| Layer | Institutional requirement and first application |
|---|---|
| Experience | Onboarding, teaching, support, research and Registry expose a next action and an accessible path to a person. The executive portfolio shows evidence and what decision follows. |
| Copilots and agents | Optional; none in the current showcase. Consider draft-only assistance in teaching or Registry only when the reviewed template is insufficient. |
| Workflow | Onboarding and Registry demonstrate prerequisite checks and human review. Keep automations read-only or below a separate, attributable approval. |
| Knowledge | Support and research require known source owners, versions and an explicit fallback. Keep knowledge separate from restricted case or research records. |
| Data and analytics | Derive comparable measures from approved denominators and time windows; retain unsuccessful attempts. Use aggregation and disclosure controls for small groups. |
| Integration and APIs | Read only scoped fields needed for an approved step; record freshness and error state. Prefer existing interfaces over another platform. |
| Systems of record | Registry, timetable, course access, orientation and other services decide their own statuses. No example can write to them. |
| Identity and access | Student sign-in and record-level authorisation are distinct; public guidance does not get these permissions. |
| Trust and governance | Apply hard gates to privacy, accessibility, consequential decisions, audit and data stewardship. Reassess when reusing a pattern in another service. |
| Operations and economics | Monitor quality, support and cost. Review consumption budgets if an option incurs usage charges. An owner must be able to pause or revert. |

For example: **first-day readiness → incomplete hand-offs → onboarding → dependency check → service owner and Registry → scoped step status → read-only coordination → optional sign-in/flow mapping → cost per ready student → first-day readiness rate → [onboarding evidence](../scenarios/student-onboarding/evidence.yaml).** No agent is needed in that chain. The [source register](source-register.md) documents conditional Microsoft mappings for the sign-in, read-workflow, knowledge and review requirements. These are options, not entitlements; no product is required for the portfolio to run.

## Investment and governance decisions

For a real decision, review the primary outcome, quality and equity guardrails, cost per attempt and success, support burden and evidence confidence in the same window. Budget changes, build, upkeep, support, platform, and AI/usage separately. No hill has a monetary estimate or budget. The [round-dollar illustration](transformation-hills.md#value-and-economics) explains the calculation without pricing a service. If a future candidate introduces usage charges, name the billable unit, forecast volume and failure/retry allowance, assign a budget owner and meter against the cap. Pause on breach; do not assume licences or pricing.

Do not aggregate unlike outcome counts or overlapping benefits. Treat time returned to staff as capacity until finance validates a cashable change. Track service improvement and risk separately from avoided expenditure. Use the [adoption gates](agentic-patterns.md#decision-guide-for-adoption-at-scale) to decide whether to refine, defer, stop or fund a controlled comparison. In the portfolio, first investigate the static checklist and the maintained support directory. Teaching needs better draft quality and research needs better source coverage before further investment. Staff drafting needs staffed review capacity. The five hills share methods, not data access or approvals.
