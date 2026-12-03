# Frontier University showcase validation and release decision

**Review date: 2 December 2026.** This is a repository and browser rehearsal against the [completion plan](transformation-completion-plan.md), not a representative usability study or a live-pilot approval.

## P1 closeout: all 18 quality gates

| Brief gate | Showcase evidence | What remains for an institution |
|---|---|---|
| 1. Technology-neutral problem | The [onboarding record](../scenarios/student-onboarding/scenario.md#problem) starts with difficult hand-offs and unreliable instructions. | Confirm causes with students and frontline staff. |
| 2. Measurable outcome | Readiness by first teaching day is defined over all eligible offer holders; the screen is +10 points versus current. | Agree the applicable cohort and thresholds. |
| 3. Explicit baseline | Current instructions are the comparator; 132/200 is labelled as an invented example. The actual baseline is not established. | Measure a representative intake. |
| 4. Operating-model change | An onboarding owner coordinates named service teams; owning teams resolve exceptions. | Assign staff and confirm capacity. |
| 5. People, process, data, governance and technology | The [readiness design](../scenarios/student-onboarding/scenario.md#platform) separates service sources, identity and access, and read-only workflow. | Validate source quality, policy and usability. |
| 6. Bounded agent authority | No agent, writes, automated referral, model or private inputs in the demo; any future guidance would be scoped separately. | Re-evaluate authority if an agent is introduced. |
| 7. Human accountability | Named roles for readiness, exception handling, oversight and the sponsor's decision. | Obtain accountable approvals. |
| 8. Requirement-linked Microsoft mappings | The [evidence record](../scenarios/student-onboarding/evidence.yaml) ties application sign-in and approved reads to conditional options. | Confirm availability, configuration, alternatives and commercial fit. |
| 9. Realistic costs and benefits | The [comparison](../content/pages/onboarding-comparison.md) explains how separate setup and running costs would be counted, including unsuccessful attempts. The dollar illustration is not a hill estimate. | Measure staff effort and actual costs. |
| 10. Consumption and operation | Support, upkeep and platform running costs are evidence to collect. No AI is used. | Meter and assign a budget owner if introducing paid use. |
| 11. Visible assumptions | Cohorts, freshness and readiness screens are labelled illustrative. Dollar examples do not inform decisions. | Validate assumptions and uncertainty. |
| 12. Invented data labelled | The comparison and evidence record distinguish fixtures from results. | Do not use the figures as benchmarks. |
| 13. Consequential decisions controlled | [Tests](../src/onboarding.test.ts) exercise denied access, stale status and blocked dependencies. Students see a staffed route. | Prove access server-side, test actual hand-offs and approve rollback. |
| 14. Result can be measured | Outcome, task success, repeat contacts, workload, accessibility and cost definitions have owners and windows. | Collect comparable results including unsuccessful attempts. |
| 15. Evidence supports a next decision | Only a **discovery** decision is supported: investigate the simpler static checklist; do not approve a pilot. | Real baseline, funded support and signed-off controls are missing. |
| 16. Reuse demonstrated | The shared [freshness rule](../src/status-evidence.ts) powers onboarding and a separate public support fallback. | Audit new source access and ownership; never inherit permissions. |
| 17. Next hill is clearer | Student success uses the same evidence boundary with no personal record transfer. | Verify maintained public entries with Student Support. |
| 18. Supports the transformation thesis | The portfolio starts with needs and comparators; teaching and research show why an option may not proceed. | Gather service evidence before expanding scope. |

This closes the **reference-slice rehearsal**, including an explicit evidence gap at gate 15 for any decision beyond discovery. It does not convert an institutional gap into a pass.

## P2 and P3 delivered

- Onboarding owns record scope and prerequisite order. The public [support hand-off](../src/support-directory.ts) uses its own source, owner and freshness limit. Only the decision about whether dated evidence is usable is shared. Automated checks and browser rehearsal cover current, stale, absent and conflicting directory entries, and the denied onboarding read.
- All five hills have canonical scenarios, evidence labels, issue-handling paths, cost and success measures, named human roles, and a next decision. The [institutional model](frontier-institutional-model.md) links those to readiness, architecture, assurance and economics. No scope or approval transfers between hills.
- The [round-dollar example](transformation-hills.md#value-and-economics) illustrates unit-cost arithmetic only. Investigate workload and costs before a pilot; there are no hill-level estimates, budgets or cash savings.

## P4 release rehearsal

| Track | Result |
|---|---|
| Executive walkthrough | Opened all five decision entries and their measures, cost and hand-off details. Verified the static checklist is investigated, draft quality blocks teaching, and a small gain does not justify research expansion. |
| Technical walkthrough | Followed portfolio to sourced workflow patterns and the lifecycle map; exercised denied onboarding, a stale/missing/conflicting support entry, missing research policy, teaching revision, and the Registry exception path. |
| Accessibility | Keyboard paths, control names and status semantics checked in the browser accessibility tree. Fixed focus loss on hash navigation. Reflow checked at 320, 640 and 1,280 CSS pixels, plus a 200% zoom rehearsal of the portfolio. Verified light/dark text and scoped focus contrasts for the portfolio. This is not a full WCAG assessment or a standalone screen-reader session. |
| Regression | 26 automated tests and a `/pineview/` production build passed. All 26 routes opened under the project base; presenter launch and stage jump, guide matching, existing checklist progress and pattern-library navigation passed. |
| Product and economic evidence | Rechecked the Foundry IQ and human-review guidance with Microsoft Learn MCP; reviewed current registered sources and case mappings under the [freshness rules](../prd/prd05-mcp-ms-learn.md#11-source-freshness). Previously verified onboarding sources remain in date. No licence, price, paid consumption or deployment claim was inferred. Readiness tests cover denominators and thresholds; cost figures are kept out of decisions. |
| Governance and privacy | Prepared records only; no agent, authentication, writes, actual messages or telemetry. Roles retain decisions; a failing case has a named staffed path, and urgent help does not depend on the navigator. Live controls remain unverified. |

**Release recommendation: ready for maintainer review as a fictional showcase.** No deployment or maintainer sign-off was performed. Before treating P4 as fully accepted, collect executive and technical reviewer feedback, run a standalone screen-reader walkthrough across the key paths, fix any material issues and record the maintainer's ship/hold decision. The requirements for a separate, institution-approved pilot remain unchanged.

## Registry blueprint: can another team use it?

**Before-state:** Use the [frozen GitHub revision](https://github.com/cknzraposo/pineview/tree/60f48a1) for the original README and a local Pages-base build of that revision for the original site. The initial reviewer found that Explore and Portfolio opened with the same five entries; the general build guide and onboarding decision record existed, but did not take a team from Registry's request to a shared decision. This was an inspection, not a participant baseline. No before/after improvement has been measured.

**Implementation rehearsal, 4 December 2026:** On a local `/pineview/` production build, keyboard navigation from the showcase reached Registry. The routine flag required explicit approval and applied once. Changing to an exception removed that action and exposed the staff-decision message. The decision guide's workshop heading received focus from its section link; the selectable blank record and downloaded Markdown both included the disagreement prompt. The Registry trace reached the build guide and returned to the decision record. The portfolio showed five comparisons and linked to the Registry brief without horizontal overflow in the narrow viewport tested. The decision guide was also exercised at 200% CSS zoom. The onboarding denial still withheld details. All 30 automated tests passed. These checks do not test a live workflow, a screen reader or a team's ability to reach consensus.

**Representative acceptance protocol (pending):** Use equivalent invented prompts on the before- and after-states. Give some participants the README and others the university homepage; alternate the starting surface across sessions. Do not direct them to a route. Record role, starting surface, unaided completion or point of failure, takeaway, incorrect inference and suggested correction, without identifying people or institutions.

| Practitioner | Individual task and contribution to draft |
|---|---|
| University leader | Explain the change for the learner and for staff, distinguish a hypothesis from a result, and contribute one measurement that could change the investment decision. |
| Service owner | Compare the maintained template with reviewed drafting; name the staffed exception path and contribute an improvement to the comparator or hand-off. |
| Technology platform lead | Identify the source, access boundary and who decides; distinguish the local flag from a real control. Contribute one missing prerequisite. |
| AI engineering lead | Rehearse the routine and exception paths, trace one conditional implementation option and contribute a representative failure case with its expected result. |

**Transfer gate:** Ask a mixed-role group to apply the blank record to a different invented service without the author facilitating. Inspect the resulting record: does it name the learner or staff outcome, simpler comparator, owner, human boundary, measurable test and next decision? Capture dissent and assign any missing evidence rather than treating silence as assent. Drafting a contribution is enough; do not require anyone to publish an issue.

**Accessibility and release gates:** Run a separate standalone screen-reader and keyboard walkthrough from both entry points. Check route and heading focus, the named review controls, exception announcement, staffed fallback, and copy/select/download alternatives. Repeat narrow reflow and 200% browser zoom with those tasks. Record pass, blocked or not tested separately for each role, surface and gate; correct blockers and repeat before the maintainer records ship/hold. Representative baseline and follow-up, cross-role transfer, standalone screen-reader testing and the maintainer decision are **pending**. A completed build, a published page or agreement to explore is not pilot approval.
