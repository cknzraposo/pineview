---
name: quality-gate-audit
description: Audit a proposed service change, scenario, architecture or agent design against a standard set of readiness questions before treating it as complete. Use when a team wants a structured sense-check of a written proposal, not a code review. Flags missing evidence, ungrounded technology claims and unclear human accountability. Works in any domain, not only higher education.
---

# Audit a proposal against the quality gates

Use this skill to check a written proposal, not to write one. Give it the user's draft: a scenario, a hill record, an agent design or a project brief. This skill works in any domain and needs no repository files, tools or network access. Do not request confidential records; a redacted description is enough.

Eighteen questions decide whether a proposal is ready to treat as complete. A proposal can be strong on vision and still fail several of these; that is the point of running the audit before committing resources, not after.

## Workflow

1. **Read the proposal once for scope.** Identify what is actually being proposed: a service change, an agent, a pilot, an architecture. Note anything that reads as already decided or already working when it has not been tested.
2. **Work through all eighteen questions in order**, answering yes, no or partial for each, with the specific line or absence that supports the answer. Do not skip a question because an earlier one already looked weak.
3. **For every "no" or "partial," say what would need to change** to make it a "yes": a missing baseline, an unnamed owner, an unverified product claim, an undefined escalation path. Be specific enough that the proposal's author can act on it without guessing what was meant.
4. **Summarise the overall readiness.** State plainly whether the proposal is ready to proceed as a discovery exercise, a bounded prototype, or neither yet, and why. A proposal with excellent value framing but no measurement plan is not ready to pilot, regardless of how compelling the narrative is.

## The eighteen questions

1. Is the business problem clear without mentioning the proposed technology?
2. Is the intended outcome measurable, with a stated unit, denominator and population?
3. Is there an explicit baseline, or is "not established" honestly stated with a plan to get one?
4. Is the operating-model change explained: who does what differently, and who decides?
5. Are people, process, data, governance and technology all considered, not just the technology?
6. Is any agent's authority explicitly bounded: what it may read, draft, explain or do, and what it may not?
7. Is human accountability preserved for consequential decisions (eligibility, assessment, financial, safety, employment or similar)?
8. Does every named technology capability map to a stated requirement, rather than appearing because it exists?
9. Are benefits and costs treated realistically, with benefit types kept separate rather than merged into one number?
10. Are ongoing operational and consumption costs considered, not only build cost?
11. Are assumptions clearly labelled as assumptions, distinct from confirmed facts?
12. Is fictional, synthetic or illustrative data labelled as such, rather than implied to be a real result?
13. Are consequential decisions subject to appropriate control, review or override?
14. Can the proposed result actually be measured with the data and access described?
15. Is there enough evidence described to decide whether to scale, adjust or stop, or does the proposal only describe starting?
16. Does the proposal leave behind a reusable capability, pattern or piece of evidence regardless of outcome?
17. Is it clear what the next decision point is and what would trigger it?
18. Does the proposal connect back to the stated organisational or institutional goal, rather than standing alone as a feature?

If the proposal is for a narrower artefact than a full service transformation (for example, a single agent design or a single metric), answer each question as it applies to that scope and say so; do not mark a question "not applicable" without stating why.

## Output

Return:

1. **Scope:** One line naming what was audited.
2. **Answers:** All eighteen questions, each with yes/no/partial and the evidence or gap that supports the answer.
3. **What would change a "no" to a "yes":** A concrete, actionable list, ordered by which gap matters most to resolve first.
4. **Overall readiness:** One paragraph: ready to proceed as discovery, ready for a bounded prototype, or not yet ready and why. Do not inflate a weak proposal's readiness to be encouraging; a direct "not yet ready" with a clear reason is more useful than a soft "almost there."

## Check the audit itself

- Did every "yes" answer cite the specific evidence in the proposal, not just restate the question?
- Would the proposal's author know exactly what to add or change after reading this?
- Is the overall readiness judgement consistent with the individual answers, not more optimistic than they support?
- Were any gates skipped because the proposal "seemed fine" rather than because the gate's evidence was actually present?

## Example: a short proposal with a strong narrative and a weak evidence base

**Input:** "We want to roll out an assistant that drafts replies to student enquiries using our knowledge base. It should save staff significant time and improve the student experience."

- **Scope:** A single-feature proposal for a drafting assistant for student enquiry replies.
- **Selected answers (abridged):**
  - Q1 (problem without the technology): **Partial.** The proposal names a task (replying to enquiries) but not a specific friction (what currently goes wrong, for whom, how often).
  - Q2 (measurable outcome): **No.** "Significant time" and "improve the experience" are not measures. No unit, denominator or population is given.
  - Q3 (baseline): **No.** No current handling time, volume or quality figure is stated.
  - Q6 (agent authority bounded): **No.** "Drafts replies" is stated, but what it may read, whether it can send, and what happens on an uncertain match are not defined.
  - Q7 (human accountability): **Partial.** "Drafts" implies review, but no reviewer, approval step or override is named.
  - Q9 (benefits/costs separated): **No.** "Save significant time" is not classified as cashable, avoided cost or capacity released, and no cost is mentioned.
  - Q12 (data labelling): **Not applicable yet**, no example data is shown.
  - Q15 (evidence for a scale decision): **No.** The proposal describes a rollout, not a bounded test with a decision point.
- **What would change a "no" to a "yes":** Name the current friction and a measured or honestly "not established" baseline; define what the assistant may read, draft and send, and who reviews it; separate expected benefit types; replace "roll out" with a bounded test and a named decision point.
- **Overall readiness:** Not yet ready even for a bounded prototype. The proposal has a plausible direction but no measurable baseline, no bounded agent authority and no named reviewer, all of which are prerequisites before committing any build effort. Recommend reframing with the [problem-statement skill](../problem-statement/SKILL.md) and the [transformation-hill skill](../transformation-hill/SKILL.md) before resourcing it.

**Why it works:** It separates a compelling narrative from the specific evidence the proposal is missing, and gives the author a concrete next step rather than a vague "needs more detail."
