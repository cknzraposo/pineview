---
name: transformation-hill
description: Draft or review a transformation hill, a bounded change to a service tested against a measurable outcome and the simplest credible alternative. Use after framing a problem, when a team needs to turn a validated need into a testable hypothesis with a baseline, an operating-model change, a human-agent model and a scale-or-stop decision. Works in any domain, not only higher education.
---

# Write a transformation hill, not a pilot pitch

A transformation hill is a bounded improvement to a service, measured against how it works today, with an explicit decision point for what happens next. It is the unit of change this skill produces: not a product pitch, not an open-ended programme, and not a claim that something already works.

Use the user's notes, an existing problem statement or a proposal. This skill works in any domain and needs no repository files, tools or network access. If a problem statement already exists, use it as the problem and baseline sections rather than re-deriving them; the [problem-statement skill](../problem-statement/SKILL.md) produces exactly that input. Do not request confidential records or identifying details; a redacted description or aggregate evidence is enough.

## Workflow

1. **Problem.** Who is affected, where the existing journey breaks down, suspected causes and constraints. The problem must make sense without mentioning any particular technology. If a problem statement was supplied, carry it forward rather than rewriting it.
2. **Baseline.** Name the comparator, cohort, measurement window, source and confidence for the relevant volume, time, cost, quality, capacity, experience, risk or rework measure. Mark anything not yet measured as **not established** rather than inventing a figure.
3. **Outcome.** State the measure, its denominator and unit, the baseline value, the target or guardrail, the accountable owner and the measurement window. Separate the primary outcome from any secondary measures that must not get worse.
4. **Proposed change.** Write a testable hypothesis in the form: if the service changes **X**, enabled by **Y**, then **Z measurable outcome** should improve, subject to **these assumptions and controls**. State the simplest credible alternative explicitly and why it was not chosen, or choose it instead.
5. **Experience.** Describe what changes for the people affected, before and after, including what happens when information is incomplete, when access requirements are not met, and the path to a person if the change does not apply.
6. **Operating model.** Identify changes to roles, ownership, decision rights, process, funding, service standards and the line between centrally shared and locally owned responsibility.
7. **Human-agent model.** If no automation or agent is involved, say so and move on. If one is, name who initiates the work, who decides, what the agent may read, draft, explain or do, its permitted tools, identity and permissions, memory and retention boundaries, approval and escalation points, failure and recovery behaviour, and who is accountable for its outcomes. Treat a consequential decision (eligibility, assessment, financial, employment, safety or similar) as requiring a human decision-maker, not an agent one. The [human-agent-responsibility-model skill](../human-agent-responsibility-model/SKILL.md) produces this section in more depth when the pattern is non-trivial.
8. **Platform.** Required data and knowledge, the authoritative system and its owner, freshness and retention rules, interfaces and dependencies, identity and access, and any enabling technology. For a named vendor capability, state the requirement it addresses, the architectural role, available alternatives, limitations and what evidence would confirm the claim.
9. **Economics.** Separate implementation, change and ongoing operating cost from the benefit. Classify each benefit as cashable, avoided cost, capacity released, service or quality improvement, risk reduction, or strategic capability created. Do not convert time saved into cash without a credible mechanism for redeploying or removing that capacity.
10. **Controls.** Data protection, privacy, security, accessibility, safety, auditability, evaluation and monitoring, and an owner for each. State what stops the change or triggers a fallback to the previous way of working.
11. **Evidence and decision.** Name the comparator, collection method, confidence level, remaining uncertainty and what the demo or pilot cannot establish. Record the decision as scale, refine, stop, replace, or remain in discovery, with the rationale and the evidence that would change it.
12. **Next hill.** Name the reusable capability this hill leaves behind and which subsequent problem it could help address, if the evidence supports continuing.

If a required fact is missing, mark it **not established** with an owner and a way to resolve it rather than inventing a plausible number. Never convert an assumption, illustrative design or synthetic example into an implied fact.

## Output

Return the twelve headings above, in order, each with concise, plain-language content. Where a section does not apply (for example, no agent is involved), say so explicitly rather than omitting the heading.

## Check the draft

- Does the problem still make sense without naming a specific product or technology?
- Is every measure tied to a denominator, population and time window, or marked not established?
- Could the accountable owner compare the outcome with today's baseline and recognise a guardrail breach?
- Is the simplest credible alternative named, not only the proposed change?
- Is a human accountable for every consequential decision, with an agent's authority explicitly bounded?
- Are benefit types kept separate, with no benefit assumed to be cashable by default?
- Does the hill leave behind something reusable regardless of whether it scales?

## Example: a service problem turned into a hill

**Input:** "Staff handling course-change requests spend most of their time finding the right policy clause. We want to see if drafting help would speed this up."

- **Problem:** Staff processing a course-change request must locate the applicable policy clause before drafting a reply, and inconsistent case notes mean the same question is sometimes answered differently. Affects the processing team and, indirectly, requesters waiting longer than necessary. Verify this with a sample of recent cases; the current split between lookup time and drafting time is not yet measured.
- **Baseline:** Not established. Propose timing a sample of 20 representative requests from the last month, recording lookup time, drafting time and total handling time separately.
- **Outcome:** Reduce average handling time per request without increasing the rate of requests needing correction or escalation after a reply is sent. Target not yet set; agree it after the baseline sample.
- **Proposed change:** If staff receive a drafted reply with the matched policy clause attached, then handling time per correctly resolved request should fall, subject to the draft being reviewed and edited by a person before sending, and the policy index staying current. Simpler alternative: a searchable, well-tagged policy index without drafting assistance. Compare both against the baseline before choosing.
- **Experience:** A staff member opens a request, sees a draft with its supporting clause, edits or rejects it and sends it. When no matching clause exists, the draft tool says so and keeps the request with the staff member. A requester notices no process change except turnaround time.
- **Operating model:** The processing team retains the decision and the send action. A policy owner remains responsible for keeping the index current. No change to who is accountable for a reply's accuracy.
- **Human-agent model:** The drafting tool reads the request and the policy index; it drafts a reply and matched clause, nothing more. It cannot send a reply or update a case record. A staff member reviews, edits and sends every draft. Escalate to a policy owner when no clause matches or the request involves an exception. No consequential decision is delegated to the tool.
- **Platform:** Requires an up-to-date, structured policy index owned by the policy team, and read access to the request text. No student or case data is retained by the tool beyond the single request being drafted.
- **Economics:** Implementation cost of building and reviewing the draft tool; ongoing cost of keeping the policy index current. Benefit is a service-quality improvement (faster, more consistent replies) and possibly capacity released, but only cashable if the team's staffing plan is explicitly adjusted; that mechanism is not yet agreed.
- **Controls:** Access to request content restricted to authorised staff. The draft is labelled as a draft, not a decision. A missing or stale policy index must stop the draft, not produce an unsupported answer.
- **Evidence and decision:** Compare timed samples with and without drafting help on the same case mix. Decide to pilot only if handling time improves without a rise in correction or escalation rate, and staff confirm the draft can be overridden without undue effort.
- **Next hill:** If this works, the reusable capability is a maintained policy index with citation, which the next hill (for example, a different request type handled by the same team) could reuse directly.

**Why it works:** It keeps the decision and the send action with a person, separates the measured claim from the illustrative one, and names what would make the team stop rather than scale.
