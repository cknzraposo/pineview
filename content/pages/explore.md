---
id: explore
template: editorial
eyebrow: The Frontier University showcase
title: Improve one university service at a time
description: Start with a problem students and staff recognise, test a change to how the university works, and use the evidence to decide what to do next.
---

Pine View is an imagined university in Aotearoa New Zealand. For this showcase, assume 28,000 students, 3,200 staff, three campuses and online study. These are illustrative planning figures, not measured performance or a benchmark for other universities.

The aim is not to deploy more AI. It is to give students clearer next steps and give staff clear ownership of the work behind them. Each **transformation hill** tests one change against the current experience and a simpler alternative. The university compares outcomes, costs and risks before deciding whether to scale, refine, replace or stop.

[See the five hill decisions and what each one enables next](#/explore/portfolio).

## First hill: get new students ready to start

**Problem.** After accepting an offer, a new student may have to piece together enrolment, timetable, course access and orientation instructions from several services. If instructions conflict or ownership is unclear, students may miss a step and staff may have to reconstruct where the hand-off broke down.

**Baseline.** First-week readiness, repeat enquiries and staff handling time are not established. Before making a change, agree which steps count as essential and measure completion by the first scheduled teaching day for an intake of new students with accepted offers. Review where students get stuck and how staff handle repeat enquiries. The prepared demo does not supply these data.

**Outcome.** An illustrative target is a 10 percentage point increase, versus the baseline, in the share of new students who complete all agreed essential steps by that day. Treat the target as an assumption to agree before testing, not as a forecast or result.

**Proposed change.** If one service owner coordinates the hand-offs and every step has clear instructions and a named contact, more students should be ready on time. Compare an improved, accessible static checklist with a read-only view that can reflect which steps are confirmed, pending or unknown. Prefer the static checklist if it meets the need.

**Experience.** Students can see what to do and where to ask for help; staff can route unresolved steps to the right team. [Try the prepared onboarding checklist](#/onboarding) to see the student experience. Its browser-only checkboxes do not verify readiness or change any record.

[Compare the three onboarding approaches and their example readiness outcomes](#/explore/onboarding).

### How the work would change

**Operating model.** An onboarding service owner would be accountable for readiness across the intake, convene Registry, timetable, account access and orientation teams, and monitor hand-offs. Each team would remain responsible for its own status, how current it is and who handles exceptions.

**Human and agent responsibilities.** Neither option needs an agent to start. If approved guidance later proves useful, it may explain a confirmed next step or point to a staffed contact. People resolve missing or conflicting information; neither a checklist nor an agent confirms enrolment, activates accounts, decides eligibility or writes student records.

**Platform requirements.** Start with maintained instructions. A personalised view would additionally need authorised read-only statuses from the owning services, explicit dependencies and a freshness rule. Choose technology only after the requirement and the additional value are clear. Consult the [architecture patterns](#/pattern-library/patterns) for illustrative options; no university or Microsoft service runs in these demos.

### What would justify investing?

**Economics.** Estimate implementation and change effort, ongoing content maintenance, platform operation and support for each option. Compare cost per student who completes the essential steps; add usage and AI cost per successful outcome only if AI is proposed. Fewer repeat enquiries could release staff capacity, but that is not a cash saving. Costs and benefits are not established.

**Controls.** A future read-only view must verify record access, withhold inaccessible details, and never mark a missing, stale or conflicting step as complete. Keep an accessible staffed route that works even if a service is unavailable. Test that nobody is shown as ready with an unresolved essential step, and that task success does not worsen for the accessibility groups assessed.

**Evidence.** The prepared comparison exercises unavailable and conflicting statuses. It does not measure institutional outcomes. For any separately approved pilot, compare readiness using the same definitions over an intake and review repeat contacts, support workload and accessibility alongside the primary outcome. The service owner would own this evidence; confidence in the target remains low.

**Decision: discovery only.** Establish the baseline, name the owners and agree thresholds and a cost envelope before requesting pilot approval. If the static option meets the need, keep it; if neither option improves readiness within the controls and cost envelope, refine or stop. No rollout is justified by the demo.

**Next hill.** If the change proves useful, carry the status, ownership and fallback rules into [student support](#/support) so students can find the right person after teaching starts. That is a candidate for discovery, not an approved rollout.

## Explore related experiences and patterns

- [Explore the student journey](#/journey-map) from study discovery to lifelong learning, including stages without a prepared example.
- [Explore colleague workspaces](#/staff) for teaching, research and registry, or use the presenter tools to walk through connected experiences.
- [Open the Agentic AI Pattern Library](#/pattern-library) to compare simpler options, reusable designs and adoption decisions.

## Related example: choosing what to study

Comparing programme information across disconnected pages can leave learners unsure of their options. The [prepared Student Guide](#/demo) uses a curated example catalogue to suggest options and show its sources. Advisers remain responsible for advice, eligibility and exceptions. A connected design would need to separate user and software identities, grant only the access each needs, and hand off to a person without guessing. No relationship-management system or other service is connected.

The comparison and evaluation examples below belong to this study-discovery example. They illustrate what to test, not results from an AI model or proof that controls work. Before a pilot, establish learner confidence and conversion baselines; then review answer quality, adoption, risk, cost and adviser feedback before making a decision.
