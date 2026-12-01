---
id: adoption-decisions
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Decision guide
description: Describe the problem without naming a solution, then use evidence to decide what to try and whether to scale.
---

- [Problem-statement template](#problem-statement-template)
- [Choose the simplest viable option](#choose-the-simplest-viable-option)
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
