# Student onboarding: ready for the first teaching day

**Hill ID:** `student-onboarding`. **Institutional outcome:** more new students ready on time without false assurance or extra barriers. **Journey:** accept an offer → choose and register courses → onboard and orient → learn and engage. **Process:** collect and clarify the prerequisites for starting study. **Accountability:** onboarding service owner (illustrative role). **Decision:** discovery only.

Try `#/explore/onboarding` to [compare three approaches](../../content/pages/onboarding-comparison.md) and `#/onboarding` to [walk through the existing student checklist](../../content/pages/onboarding.md). The [evidence record](evidence.yaml) separates fixture checks, assumptions and conditional product mappings from missing institutional evidence.

## Problem

After accepting an offer, students may have to reconcile course registration, enrolment completion, timetable, course access and orientation instructions across email, the portal and welcome pages. Unclear sequencing, inconsistent information and unclear ownership are plausible causes, not established findings. Students can miss a prerequisite; Registry and support staff can spend time reconstructing the hand-off. Scope is first-time entrants with an accepted offer up to their first scheduled teaching day. Admissions and eligibility decisions, payments, identity verification, account provisioning and official record changes stay out of scope.

## Baseline

Actual volume, readiness, repeated contacts, staff effort, cost, accessibility and error rates are **not established**. The onboarding service owner would agree definitions with the owning teams, then baseline a representative intake using approved aggregate records, staff contact logs and accessible task walkthroughs. Use all in-scope offer holders as the denominator, not only people who opened the checklist; keep unresolved or missing confirmations in that denominator. Document coverage and handling of late entrants or deferred starts before comparison. The prepared current-instructions example uses 132 of 200 ready (66%); it is an invented input, not a benchmark.

## Outcome

| Measure | Definition | Proposed screen and owner |
|---|---|---|
| On-time readiness | In-scope offer holders whose five essential steps (course registration, enrolment completion, timetable, course access and orientation) were verified complete by their first scheduled teaching day, divided by all in-scope offer holders in the intake. | At least +10 percentage points versus current; the read-only design also needs at least +5 points versus the improved static checklist. Onboarding service owner. |
| Repeat contacts and handling | Contacts on an already-raised readiness issue per 100 offer holders; staff support and escalation hours per intake. Monitor assisted and self-service routes. | No increase in combined support workload without an explicit staffed and funded plan. Student support lead. |
| Accuracy and access | Incorrect ready indications and unauthorised disclosures during the same window and during case-based testing. | Zero tolerated. Service owner and security/privacy leads. |
| Access to help | Task success and ability to reach a staffed route across agreed access needs, channels and study modes. | No deterioration against the comparator for any assessed group. Accessibility lead and learner representatives. |
| Cost to serve | Recurring cost per ready student, including support effort and the costs of unsuccessful journeys. | Not established; finance would validate unit costs and agree a budget before a pilot. |

Use the same definitions over a baseline and comparison intake, or contemporaneous comparable groups if feasible. Agree cohort sizes, uncertainty reporting and interpretation of missing data up front. Confidence is low until population coverage and differences between groups have been assessed.

## Proposed change

If one owner coordinates hand-offs and every step has clear instructions, dependency rules and a staffed route, more students should complete preparation on time. Compare three options: **A**, current distributed instructions; **B**, an improved accessible static checklist with team ownership; **C**, a read-only readiness view using authorised service statuses. Test B first; C must earn the extra integration and assurance burden. No agent is required.

## Experience

The [comparison](../../src/features/OnboardingComparison.tsx) presents all three options for the same prepared situation and allows a visitor to switch between confirmed, registration needing changes, enrolment pending, stale, unavailable, conflicting and denied examples. A and B have no personal status; C points to the owner of the first unresolved step. Students can reach the [support route](../../content/pages/support.md) even when records are withheld. The example does not send a referral or change the [presenter checklist](../../src/features/OnboardingChecklist.tsx). Staff would verify the reported problem in their own service, give an accessible alternative and resolve or reassign it without expecting a student to mediate between teams.

## Operating model

| Role | Authority and hand-off |
|---|---|
| Onboarding service owner | Owns the intake outcome, sequence, support commitments and incident triage. Agrees the pilot and rollback proposal with the service teams and reviews it with the sponsor. |
| Registry, timetable, account access and orientation owners | Own their status definitions, accuracy, updates and exceptions. Registry confirms course registration, then enrolment completion, before timetable and course-access statuses are relied on. Orientation can proceed independently. |
| Student support | Owns the staffed first contact and referral path when a student cannot access a record or reach the owning team. Staff use approved internal channels rather than asking students to share documents in a demo. |
| Platform, data, privacy, security and accessibility leads | Own shared access and evidence standards, verify the integration and fallback, and can block progression when controls fail. Respect applicable Māori data governance and seek representative learner input. |
| Sponsor and finance partner | Sponsor approves the investment and scope; finance validates workload, funding, actual rates and cost ceilings. No projected capacity reduction is banked as savings. |

## Human-agent model

There is **no agent, model, memory, tool execution, automated referral or write authority**. A student opens the view; deterministic logic interprets only current, scoped step statuses. The responsible service team verifies exceptions in its own system. If optional explanation is ever proposed, previously approved guidance and a permitted status could supply context for explaining a next step, not deciding whether it was completed. Capture authority, identity, inputs, retention, cost ceiling, fallback and evaluation in a separate approval before testing any agent.

## Platform

| Requirement | Illustrative design and prerequisites |
|---|---|
| Maintain and verify service instructions | Service owners version the five instructions and staffed routes in approved institutional content. This suffices for B; no identity or connector is needed to read the public checklist. |
| Scope reads to the authenticated student in C | A service-side access decision must precede any status read and be rechecked at the record boundary. Evaluate the existing campus sign-in first. [Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) is an application sign-in option, subject to tenant and student-account fit; it does not confer record-level access. |
| Coordinate statuses without changing source records | Consider existing campus APIs and the simplest read orchestration first. A [Power Automate cloud flow](https://learn.microsoft.com/en-us/power-automate/overview-cloud) is a conditional option for coordinating approved read actions, subject to actual connectors, authentication, rate limits, licensing and data handling. No flow is implemented or assumed available. |
| Detect incomplete or unreliable records | The proposed read contract contains scoped subject, step, status, source and recorded time. Registry (registration and enrolment), timetable, course access and orientation services remain authoritative. Treat no status, multiple records or an invalid/stale timestamp as unknown. The demo uses a 24-hour freshness assumption. No identity data is present in its fixtures. |
| Measure and operate the service | Owners retain a minimal, access-controlled audit trail for access decisions, data staleness and errors in a live pilot. Agree retention and deletion before handling any records. Use aggregate reporting with disclosure controls for small groups; do not copy logs or source records into the showcase. |

No licence, tenant configuration or vendor pricing has been validated for this scenario. The [licensing record](licensing.yaml) keeps the illustrative EES context separate from unverified entitlements for students and staff. The mapped capabilities remain optional; the example runs entirely in the browser.

## Economics

Actual costs are **not established**. Finance would measure setup and change separately from upkeep, support and platform operation. Recurring cost per ready student includes the running costs of the whole intake, even if a student is not ready. No AI is used in the example. The [round-dollar illustration](../../docs/transformation-hills.md#value-and-economics) explains the calculation; it is not an estimate for any onboarding option.

| Benefit type | Treatment |
|---|---|
| Capacity released | B and C illustrate 10 and 12 fewer support hours per intake versus A, before accounting for added upkeep. The support lead would validate and repurpose time for complex cases. |
| Service quality | Illustrative +11 points for B and +14 for C versus A. The service owner must establish any real improvement. |
| Risk reduction and strategic capability | Explicit hand-offs, no false readiness in evaluated fixture cases, and a reusable dependency, freshness and fallback contract. Their real-world value is not quantified. |
| Cashable benefit and avoided cost | Neither assumed. No headcount reduction, expenditure avoidance, retention or revenue gain is credited. |

## Controls

| Hard gate | Prepared check | Before a live pilot |
|---|---|---|
| Record access | Denied case returns no step details or readiness flag. All browser fixtures are public invented data; this is not authentication. | Security/privacy leads verify server-side scope and deny, isolate, log and investigate unauthorised access. Do not expose details on denial. |
| Accurate readiness | Pending course registration blocks enrolment completion; pending enrolment blocks timetable and course access. Stale, unavailable or conflicting statuses cannot count as confirmed. | Service owners agree source authority, freshness and discrepancy handling; test outages, stale feeds and false confirmations. Disable the personalised view and fall back to B and staffed help if the contract fails. |
| Accessible human route | Text labels, semantic lists, keyboard status selection and a staffed-support link visible even when record access is denied. | Accessibility lead evaluates keyboard, assistive technology and supported access needs with representative participants. Test successful staffed hand-off and stop if any assessed group loses access. |
| Audit, retention and spend | No credentials, real records, telemetry or paid calls. | Data and service leads approve logging, access, retention, alerting and rollback. Finance reviews intake cost and support effort; pause expansion on a breach. |

## Evidence

The comparator counts and support hours are synthetic inputs. The [automated tests](../../src/onboarding.test.ts) exercise control outcomes, readiness rates and selection thresholds; they do not prove accessibility at population level, authorisation or service impact. The service owner would collect the baseline and commission matched walkthroughs with offer holders and staff, including disabled students, online students and students who cannot sign in. Use task success, route-to-human success, handling time and exception load alongside administrative readiness data; record cohort size, uncertainty, limitations and any unresolved quality gate. Do not promote fixture results to institutional evidence.

## Decision

**Discovery only.** In the illustrative numbers, B improves by 11 points. C improves by 14 points versus current but only 3 points versus B, below its incremental screen. This points to testing B first, not to an approved pilot or a claim that C cannot work. No dollar example informs the decision. The onboarding service owner sponsors the next review once the baseline, cost envelope and appropriate cohort evidence exist. The sponsor may authorise a bounded pilot only after the control owners sign off and a staffed rollback is in place. Refine or stop when evidence is weak or guardrails fail; consider C only if it can meet both improvement screens with verified access, fallback and cost. Decide on wider scale only after measured pilot results and a separate funding decision.

## Next hill

If proved useful, carry service ownership, step-status definitions, stale-state handling and a staffed fallback into the student-support hill. Student support would own the next outcome; data access and authority must be approved again for that context. Do not infer individual student risk from onboarding fixtures or readiness results.
