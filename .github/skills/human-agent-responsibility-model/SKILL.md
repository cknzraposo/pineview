---
name: human-agent-responsibility-model
description: Define or review the responsibility boundary between a person and an AI agent for a specific task, including what the agent may read, draft, explain or do, its authority limits, approval and escalation points, and accountable ownership. Use when scoping an agent before design or build, or when reviewing whether an existing agent proposal has a clear accountability boundary. Works in any domain, not only higher education.
---

# Define where human accountability ends and agent action begins

Use this skill before designing or building an agent, or to review an existing agent proposal that is vague about what the agent is actually allowed to do. It produces one artefact: a responsibility model naming exactly what a person decides, what an agent may do unsupervised, and the line between them. This skill works in any domain and needs no repository files, tools or network access. Do not request confidential records; a redacted task description is enough.

The core discipline: an agent may read, retrieve, draft, explain or summarise permitted information without necessarily needing per-action sign-off. An agent should not independently decide a consequential matter such as eligibility, an assessment outcome, a financial transaction, an employment action, a safety determination or a disciplinary consequence. Those stay with a named, accountable person. This distinction is the first thing to get right; everything else in the model follows from it.

## Workflow

1. **Name the task and its consequence.** What is the agent being asked to help with, and what happens if it gets this wrong? A wrong answer to "what's the office open today" has low consequence; a wrong answer that changes someone's entitlement, standing or safety has high consequence. The higher the consequence, the tighter the boundary must be.
2. **Separate the user's objective from the accountable owner's objective.** The person interacting with the agent wants their task done. The organisation accountable for the outcome may want something else preserved (consistency, compliance, fairness, auditability). Name both; they are not always the same person.
3. **Define the trigger.** What starts the agent's involvement: a person's request, a scheduled check, an event in another system? An agent that can trigger itself on a schedule needs tighter failure and monitoring controls than one only triggered by an explicit request.
4. **List available context and knowledge sources.** What is the agent allowed to see to do this task, and nothing more. Name the specific sources, not "relevant systems." If a source can go stale or be wrong, say what the agent must do when it cannot confirm currency.
5. **List permitted actions**, as concretely as possible: read, retrieve, summarise, draft, explain an existing record, recommend. **List prohibited actions** explicitly, especially anything that looks similar to a permitted one but crosses the line: sending versus drafting, deciding versus explaining, writing a new record versus reading one.
6. **Name the reasoning or orchestration responsibility.** If more than one agent or step is involved, who or what decides the sequence, and where does a person regain control if the sequence produces an unexpected result?
7. **Define human approval points.** For every action that is not purely informational, name who must approve it, under what authority, and what evidence they see before approving. "A person reviews it" is not sufficient; name the role and what they are actually reviewing.
8. **Define escalation conditions.** What triggers a handoff to a person instead of the agent continuing: missing information, conflicting sources, an exception outside normal rules, a request that implies urgency or risk, or the agent's own uncertainty.
9. **Define identity, permissions, memory and retention boundaries.** Does the agent act under its own identity or a delegated one? What data can it retain between interactions, for how long, and who can see or delete it?
10. **Define evaluation, monitoring, audit, failure and recovery behaviour.** How is the agent's output checked before and after deployment? What gets logged for audit? What happens when it fails (errors, bad input, unavailable source), and how does the task recover without silently producing a wrong answer?
11. **Define consumption and cost measures, and the accountable business owner.** Who owns the budget this agent consumes, and who is accountable if it produces a bad outcome, not just who sponsored building it?

Throughout, if the task turns out to concern a consequential institutional decision (admissions, academic progression, assessment, pastoral care or wellbeing, discipline, financial determination, employment, safety, or similarly weighted matters in another domain), say so explicitly and keep the final decision with a named accountable person regardless of how capable the agent appears.

## Output

Return these headings, in order, with concise, plain-language content:

1. **Task and consequence:** What the agent helps with and what is at stake if it is wrong.
2. **Objectives:** The user's objective and the accountable owner's objective, named separately.
3. **Trigger:** What starts the agent's involvement.
4. **Context and knowledge:** What it may see, and the currency/staleness rule.
5. **Permitted actions / Prohibited actions:** Two explicit lists.
6. **Orchestration:** Who or what sequences the work, and how a person regains control.
7. **Approval points:** Named role, what they review, what authority they exercise.
8. **Escalation conditions:** What triggers a handoff to a person.
9. **Identity, permissions, memory, retention:** Explicit boundaries for each.
10. **Evaluation, monitoring, audit, failure, recovery:** How quality and failure are handled.
11. **Consumption and ownership:** Who owns the cost and who is accountable for the outcome.
12. **Consequential-decision flag:** State plainly whether this task touches a consequential decision, and confirm the final call stays with a named person if so.

## Check the model

- Could someone unfamiliar with the project read this and know exactly what the agent is allowed to do without asking?
- Is there any permitted action that could plausibly produce a consequential effect without an approval point in front of it?
- Is "a person reviews it" ever used without naming the role and what they are reviewing?
- Does every escalation condition have a named destination, not just "escalate to a human"?
- If the task touches eligibility, assessment, discipline, safety, finance or employment, is the actual decision kept with a named person?

## Example: a drafting assistant for case replies

**Input:** "We want an agent that helps staff reply to course-change requests by drafting a response with the matched policy."

- **Task and consequence:** Drafting a reply to a course-change request. Getting it wrong means a staff member sends incorrect policy guidance, which could affect a student's enrolment; this is a moderate-to-high consequence task if the draft is sent without review.
- **Objectives:** The staff user wants to reply faster with the right clause attached. The service owner wants consistent, correct answers and an auditable trail of what was sent and why.
- **Trigger:** An explicit staff request to draft a reply to a specific case; no autonomous triggering.
- **Context and knowledge:** The case text and the current policy index only. The agent must state when the policy index was last updated and refuse to draft if it cannot confirm currency within an agreed staleness window.
- **Permitted actions:** Read the case, search the policy index, draft a reply, cite the matched clause, flag when no clause matches. **Prohibited actions:** Send the reply, modify the case record, access any other student's case, invent a clause when none matches.
- **Orchestration:** Single-step; no multi-agent sequencing. A person regains control at every draft by reviewing before send.
- **Approval points:** The assigned case officer reviews every draft against the case and the cited clause before sending; they can edit or reject it. No draft is sent automatically under any condition.
- **Escalation conditions:** No matching clause found; the case involves an exception to standard policy; the requester disputes a previous response; any indication of hardship or urgency. All route to the case officer's supervisor, not back through the agent.
- **Identity, permissions, memory, retention:** The agent acts under a service identity scoped to read case text and the policy index only. It retains no information between cases; each draft session is independent.
- **Evaluation, monitoring, audit, failure, recovery:** Drafts are sampled weekly against the source clause for accuracy before wider use. Every draft and its reviewing officer is logged. On failure to retrieve the policy index, the agent says so and the officer proceeds manually.
- **Consumption and ownership:** The processing team's service owner owns the cost and is accountable for reply quality and turnaround; a platform team owns the tool's uptime and policy-index freshness.
- **Consequential-decision flag:** This touches a student's enrolment status indirectly through case replies. The actual decision and the sent reply stay with the named case officer; the agent never decides or sends.

**Why it works:** It separates read/draft (permitted without per-instance sign-off) from send (never permitted), names a specific reviewing role rather than "a person," and keeps the consequential decision with a named accountable officer.
