# Frontier University transformation completion plan

This plan turns the [repository assessment](repository-assessment-and-transformation-plan.md) into a delivery sequence. It uses the P0 to P4 backlog to cover all six build phases in the Frontier University Agent Brief. The goal is a complete, evidence-led **showcase**, not a deployment or a claim that a real university has improved.

## Status and critical path

| Priority | Brief phase | Starting status | Completion milestone |
|---|---|---|---|
| P0 - Foundation | 1: Foundation | Implemented | The outcome-led overview, fictional institutional context and [common hill record](transformation-hills.md) remain the entry point and authoring contract. |
| P1 - Reference slice | 2: Reference vertical slice | Implemented for the showcase | The [onboarding hill](../scenarios/student-onboarding/scenario.md) remains the reference, with a working [comparison](../content/pages/onboarding-comparison.md) and a discovery-only decision. Its real-world evidence gaps stay visible. |
| P2 - Validate and share | 3: Validate pattern; groundwork for 4 | Implemented and rehearsed | Audit onboarding against all 18 quality gates; prove the smallest shared contract against onboarding and one student-support case. |
| P3 - Expand and connect | 4: Expand; 5: Transformation narrative | Implemented and rehearsed | All five portfolio hills can be followed from outcome to decision. The institutional views explain what is shared, what stays local and what the next investment depends on. |
| P4 - Refine and verify | 6: Final validation; verify phase 5 | Rehearsed; acceptance open | Executive and technical reviewers, a standalone screen-reader walkthrough and the maintainer's release decision are still needed. See the [validation and release record](frontier-showcase-validation.md). |

**Critical path:** P1 closeout, then P2 contract validation, then P3 student success, then the remaining P3 hills and institutional views, then the P4 release gate. After student success validates the pattern, teaching, research and staff services can be developed independently. Assemble the full portfolio narrative after their decision records exist. Run lightweight quality checks with each increment; do not defer them all to P4.

## P2 - Validate the reference and prove reuse

1. **Close the P1 showcase gate.** Record the brief's 18 quality gates against onboarding. For each, cite the artifact or test that supports it, or record the unresolved showcase gap and fix it. Record institutional evidence still needed as a separate status, never as a pass. Confirm the current instructions, static checklist and read-only comparison still work on the Pages project base.
2. **Prove one reusable contract.** Use the onboarding case and one prepared student-support hand-off to validate statuses, source/freshness, owning team, and what the user sees when data is missing, stale, conflicting or denied. Prove the fallback in both contexts. Keep support guidance public and separately scoped; do not carry onboarding records, permissions or inferred student risk into support. Extract common code only when both cases actually use the same behaviour; otherwise reuse the documented contract.
3. **Record the shared capability boundaries.** For identity and least privilege, approved knowledge and data stewardship, read-only integration, agent inventory and ownership, evaluation and observability, governance and FinOps, record: requirement, accountable role, example evidence, failure/fallback, and what would require a live environment. Start with one shared capability map; do not provision services or create a generic orchestration or policy layer.
4. **Make evidence and economics comparable.** Reuse the hill record to define measure IDs, units, cohorts, confidence and decision states. Identify one-off, ongoing, usage, support and cost-per-outcome evidence to collect. Keep round-dollar illustrations separate from hills and decisions. For a real paid option, require an approved spending cap, breach response and owner. Verify a denied-access case, a fallback case, a metric denominator and a decision threshold.

**Exit:** Onboarding passes the applicable showcase gates; the second case proves reuse without inheriting access or authority; every shared capability has an accountable role and a labelled local-versus-live boundary. The service and control owners are illustrative in the demo; the repository maintainer accepts the increment.

## P3 - Complete the portfolio and connect the hills

For each hill, publish a [common hill record](transformation-hills.md), evidence and commercial assumptions as applicable, and a linked prepared experience. Compare current practice with a credible simpler option. Show at least one failure or exception and its human path. Finish the record, interaction and validation for a hill before calling it complete.

| Hill | Reuse and scope | Main measure and hard boundary |
|---|---|---|
| **Student onboarding** | Keep the reference slice and expose its reusable status and staffed fallback in the portfolio. | Readiness by first teaching day. No false readiness or unauthorised disclosure. |
| **Student success** | Extend the [support](../content/pages/support.md) and [student workspace](../content/pages/student.md) examples with approved navigation and a staff-led hand-off. Start with public, non-sensitive support guidance. | Correct contact reached on representative tasks. No student risk scoring, welfare diagnosis, adverse action or delay to urgent help. |
| **Teaching and learning** | Build on the [Teaching Studio](../content/pages/teaching.md). Compare a maintained template and an assisted draft using approved course material. | Time to a usable draft with an academic and accessibility rubric. Educators decide, publish and assess. |
| **Research services** | Build on the [research workspace](../content/pages/research-workspace.md). Start with versioned policy or funding guidance and route exceptions to research staff. | Correct source and next step for representative queries. No funding, ethics or compliance decision by a tool. |
| **Staff service delivery** | Build on the [Registry Assistant](../content/pages/registry.md) with one bounded service request and a human-reviewed hand-off. Keep HR, finance and procurement expansion out of the first slice. | Handling time and rework per request. A named reviewer owns any approval, policy exception or record change. |

Keep the [ten-stage student lifecycle](student-experience-use-cases.md) intact. Link every stage to its applicable hill or explicitly label it as an adjacent concept with a discovery question. Do not turn each lifecycle stage into a new build commitment. Preserve the Student Guide and Application Navigator whether or not they become separate hills.

**Institutional views, after the hill records exist:**

- **Operating model and readiness:** show service ownership, central versus local decision rights, funding, staffing and change, data stewardship and control ownership. Add an illustrative institutional baseline and capability maturity/readiness assessment; mark unmeasured service baselines as *not established*.
- **Architecture and governance:** show how experience, agents where justified, workflow, knowledge, data, integration, systems of record, identity, trust, and operations/economics connect. Link each material component to a hill requirement or control. Include authority and rollback, including where a shared pattern does not carry forward another team's permissions.
- **Executive portfolio and roadmap:** use the existing transformation route to expose the decision, evidence confidence, costs, risks, reusable capabilities and next hill for each scenario. Distinguish forecast from observed results and capacity from cashable benefit. Do not sum unlike outcomes or double count shared costs. Show an example of a hill being refined, deferred or stopped when evidence fails, rather than a roadmap where every option scales.

**Exit:** Five canonical hill records and their linked experiences pass the showcase checklist. An executive can follow how a decision affects the next investment; a technical reviewer can trace it to requirements, sources and controls. Peer-review each scenario's scope, evidence labels and human authority before portfolio integration.

## P4 - Validate the complete showcase

| Check | Evidence required to release the showcase |
|---|---|
| Executive and technical walkthroughs | Run both walkthroughs with suitable reviewers. An executive can find the problem, baseline status, outcome, cost, risk, decision and next hill. A technical reviewer can trace a requirement to its data, authority, architecture, evidence and fallback. Record what reviewers could not find or misinterpreted; fix material issues and repeat. If representative reviewers are unavailable, label a rehearsal as such, not validation. |
| Accessibility and responsiveness | Exercise the critical paths with keyboard and a screen reader; verify focus, status announcements, contrast, mobile reflow and 200% zoom. Fix blocking issues and document any remaining limits. |
| Governance, privacy and responsible AI | Verify the boundary between simulation and enforcement, lack of real data, human control of consequential decisions, accessible fallback, and retention/audit requirements for any future pilot. A favourable value score cannot waive a hard control. |
| Product and economic evidence | Recheck every material Microsoft claim via the [official evidence workflow](../prd/prd05-mcp-ms-learn.md). Check that dollar figures are round illustrations only, not option estimates or thresholds. Clearly label usage, entitlement or pricing that is not validated. |
| Regression and release | Run `npm test` and the `/pineview/` Pages build. Smoke-test registered routes and project-base assets; walk through the original Student Guide, checklist, presenter flows and pattern library. Produce a release summary with test evidence, open limitations and ship/hold decision. The maintainer owns release; no deployment or approvals are implied by this plan. |

**Exit:** Every applicable showcase quality gate has evidence, no blocking defects remain, and the maintainer signs off the release decision. A completed showcase can still contain hills in discovery, refine or stop. It must not present them as approved pilots or measured institutional successes.

## Separate live-pilot approval

Do not make live access a dependency for finishing the fictional showcase. If an institution sponsors a pilot later, its service owner first establishes a real baseline and comparison cohort; confirms staffed capacity and accessibility with representative users; obtains data, privacy, security and funding approvals; and validates server-side access, monitoring and rollback. Only the institution can approve a pilot. Scaling requires a separate decision based on measured results, controls and observed costs. Keep missing evidence visible instead of filling the gap with a fixture.

**Next:** use the [validation and release record](frontier-showcase-validation.md) to complete P4 acceptance. Do not start a live pilot or add platform dependencies as part of showcase release.
