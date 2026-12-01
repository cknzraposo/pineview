---
id: adoption-decisions
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Decision guide
description: Describe the problem without naming a solution, then use evidence to decide what to try and whether to scale.
---

- [Problem-statement template](#problem-statement-template)
- [Choose the simplest viable option](#choose-the-simplest-viable-option)
- [Early student journey MVP pattern](#early-student-journey-mvp-pattern)
- [Decide when to move forward](#decide-when-to-move-forward)

## Problem-statement template

Copy and complete these four prompts before discussing an architecture:

1. **Problem:** When [people] try to [goal] in [situation], [current difficulty] causes [observable consequence]. We know this from [evidence]; we still need to verify [unknowns].
2. **Stakeholders:** [Learners and frontline staff] experience or support the work; [service owner] decides. Consult [learner representatives, data owners and relevant governance or accessibility roles].
3. **Success:** [Observable user or service outcome] should improve against [baseline and comparison method] without worsening [quality, equity, accessibility or other guardrail]. Record the measure, evidence source and owner; agree a target before testing.
4. **Technology-neutral check:** Remove product names, models, agents and proposed solutions. Could a change to content, policy, staffing or process meet the need? If not, rewrite the statement.

**Instead of:** "Deploy a chatbot to improve onboarding."

**Write:** "New students may receive conflicting first-week instructions and be unsure what to do next. Verify this with new students, orientation staff and service owners. Success means more students correctly identify their next step without more missed requirements or poorer access. The baseline and target are not yet established."

## Choose the simplest viable option

1. **Validate the need with the people affected.** Include representative learners, frontline staff and accessibility leads. Involve Māori data governance stakeholders where relevant.
2. **Compare viable options.** Start with service or content improvements, existing capabilities or deterministic rules. Consider bounded agentic assistance only when interpreting varied requests or synthesising permitted evidence could improve on those options.
3. **Limit autonomy.** Start with read-only information or drafts. Document what the system may access, where it must stop, who decides and how people get help.
4. **Record the decision.** Consider user value, strategic fit, measurability, costs and readiness. Name an accountable owner, document what remains unknown and agree when to revisit the decision. Benefits never offset failed privacy, access, safety or human-accountability checks.

## Early student journey MVP pattern

Use this pattern to test one improvement to study discovery, application navigation or staff case preparation. Learners may struggle to find the next step, and staff may spend time finding or reconciling information. Check where this actually happens using learner walkthroughs, enquiry reasons, application rework and staff task observations. Involve affected learners, frontline teams and accessibility representatives. Do not assume the problem is widespread or that AI is needed.

### Choose one independently testable slice

- **Discover and consider: Prospective Student Guide.** Compare knowledge-grounded guidance with improved catalogue filters and programme descriptions. Measure how often learners correctly identify relevant options and a next step. Use current approved public sources and optional session preferences only; cite the sources and offer an adviser route. Do not retain a prospect profile, use production student records or promise eligibility or admission.
- **Apply: Application and Admissions Navigator.** Compare authorised status explanation with clearer status labels and fixed next-step links. Measure how often applicants correctly identify an outstanding requirement or next action. Test with representative records first. Verify sign-in and record-level access, then read only permitted fields and apply maintained rules. Show source and freshness. Route disputes and discretionary cases to admissions; do not submit material, change records or decide eligibility.
- **Assess and offer: Staff Workflow Assistant.** Compare a human-reviewed draft for one routine preparation task with a structured manual evidence checklist. Measure median preparation time, including review effort, and track rework and missing evidence. Enforce staff and case access, cite the applicable policy, and label the draft and any gaps. An authorised reviewer checks the evidence and retains decision authority. Do not rank applicants, recommend admissions outcomes, send messages or write to systems in the initial slice.

Use the [architecture walkthroughs](#/pattern-library/patterns) and [lifecycle use cases](#/pattern-library/use-cases) to explore the underlying designs and Microsoft capability examples. The prepared Pine View examples use local rules and data. They do not prove an integration, access control, measured benefit or licensing entitlement, and the pattern does not require a specific product.

### Copy this decision record

1. **Problem and evidence:** Who is affected, what are they trying to do, where does the current process fail, and what evidence is still missing?
2. **Slice and comparator:** Which single task will we test, what simpler option will we compare it with, and what data and actions are out of scope?
3. **Owners and controls:** Who owns the service, content, process and technical delivery? Record approved sources, freshness, access scope and minimum data and retention. Name the responsible human decision-maker and an accessible fallback. Clarify incomplete requests; withhold unsupported, stale, conflicting or unauthorised information and route users to the appropriate team rather than guessing.
4. **Outcome and guardrails:** Record the baseline, comparison method, representative cohort and locally agreed target before testing. Check accuracy, access, accessibility and staff review burden alongside the outcome. Include unsupported questions, denied access, stale records and missing evidence as applicable. Baselines and targets are not supplied by the pattern.
5. **Decision and next review:** Record the evidence, remaining gaps, accountable owner and next review trigger. Keep the simpler option if it meets the need; otherwise proceed, revise, defer or stop using the [adoption gates](#decide-when-to-move-forward).

Answering and guiding, personalising, taking controlled actions and selectively automating are different levels of scope, not a required sequence. Start at the lowest level that solves the local problem. Consider writes or extensions into enrolment and onboarding only after separate evidence and approval; no progression transfers another service's permissions or decision authority.

For the discovery template, problem statements, strawman and draft requirements, see the [Early student journey supporting documents on GitHub](https://github.com/cknzraposo/pineview/blob/master/docs/agentic-patterns.md#early-student-journey-mvp).

## Decide when to move forward

### Discovery to prototype

The service owner confirms the need, compares simpler alternatives and agrees a baseline and success measure. Prototype with approved or representative data and a bounded task.

### Prototype to pilot

The service and technical owners check feasibility, quality, permissions, fallback and meaningful human review. Obtain the required data-owner, privacy, security and governance approvals. Define a representative, accessible cohort, service support and a cost envelope.

### Pilot to production

Show actual outcomes against the comparator, not just usage. Check accessibility and equity, reviewer load, reliability and cost per successful task. Confirm funding, operational ownership, incident response and tested rollback before approval.

### Production to scale

Show that value and service reliability hold at observed demand. Plan for peak use, ongoing costs, support, training and change. Test the approach with the new population, data and policies before expanding; one pilot does not authorise wider use.

### Operate, optimise or retire

Monitor outcomes, failures, access incidents, equity, review load and spend. Re-evaluate meaningful changes and keep an accessible fallback. Suspend or roll back unsafe changes; when retiring a service, route users to a maintained alternative and remove access and data under approved retention rules.

**Proceed** only to the next justified stage. **Revise** when a gap can be addressed, **defer** when prerequisites are missing, **stop** when value or safety rules the approach out, and **retire** when an active service cannot remain useful or safe.

Use the [student lifecycle candidates](#/pattern-library/use-cases) to see how these decisions vary by experience.
