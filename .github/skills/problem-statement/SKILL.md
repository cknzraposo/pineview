---
name: problem-statement
description: Draft, review or rewrite a technology-neutral problem statement for an initiative. Use for discovery, use-case intake, or when a proposal starts with a solution such as an agent, chatbot or product. Identify the problem, stakeholders, measurable success and evidence gaps before choosing how to address it.
---

# Frame a problem before choosing a solution

Use the user's notes, existing statement or proposal. This skill works in any domain and does not require repository files, tools or network access. Return the draft in chat unless the user asks to save it. Do not request confidential records or identifying details; a redacted description or aggregate evidence is enough.

## Workflow

1. **Define the problem.** Identify who is affected, what they are trying to do, when or where they encounter friction, and the observable consequence. Say what was observed, how it was observed and for whom, where known. Separate that evidence from reported explanations or untested causes. For a solution-first request, keep the proposal out of the statement and ask what outcome it is meant to improve.
2. **Identify stakeholders.** Name the affected groups, people doing or supporting the work, accountable decision owner and relevant roles to consult. Distinguish who decides from who supplies evidence or does the work. Describe roles rather than inventing names or assignments. Flag an unknown owner as not yet confirmed.
3. **Describe success.** Name an observable user or service outcome and how to measure it against the current experience. Include at least one guardrail that must not worsen and how to check it. Distinguish the baseline, comparison method and agreed target. For a count or rate, preserve the population, denominator and time window when supplied. If a baseline or target is missing, mark it as unconfirmed and propose how to establish it. Never invent results, numbers or targets, and do not treat deployment or usage as proof of success.
4. **Check for solution bias.** Remove products, models, agents and proposed mechanisms from the statement. Ask whether a change to content, policy, staffing or process could plausibly address the same problem. If the wording rules out those alternatives, rewrite it. A technical constraint can be captured separately if it matters later; this skill does not select an architecture or decide to build.

If essential facts are missing, ask the few questions that most affect the statement. Do not ask for details already provided. If the user wants a first pass without questions, draft from what is known, label hypotheses and mark missing evidence, baselines, targets and ownership as unconfirmed. When reviewing an existing draft, briefly identify its most important gap before offering the rewrite.

## Output

Return these four headings with concise, plain-language content:

1. **Problem** — Affected people, goal, situation, friction, consequence and supporting evidence or the evidence still needed.
2. **Stakeholders** — Affected groups, frontline or delivery roles, accountable owner and relevant people to consult.
3. **Success** — Outcome, measure and comparison method, baseline and target status, and a guardrail.
4. **Technology-neutral check** — Confirm that no solution is assumed and name a plausible alternative intervention only to demonstrate that the wording leaves choices open. If a necessary fact is unknown, flag it in the relevant section rather than guessing.

## Check the draft

- Could a reader tell who is struggling, with what task, and what happens as a result?
- Are observations, possible causes and unknowns distinguishable? Is the claim no broader than the evidence?
- Could the decision owner compare the outcome with today's experience and check the guardrail?
- Does the problem still make sense if you remove the proposed technology? Could a simpler change address it?

If the statement will feed a product requirements document (PRD), carry forward the evidence, unknowns, owner, outcome and guardrails. Keep solution choices and acceptance criteria separate from the problem statement.

## Example: Solution-first brief with no evidence

**Input:** "Deploy a chatbot to improve onboarding."

- **Problem:** New students may receive conflicting first-week instructions and be unsure what to do next. Verify this with student walkthroughs and orientation enquiries; the cause and frequency are not yet established.
- **Stakeholders:** New students, orientation and accessibility staff, and the teams that own first-week instructions. Confirm who owns the onboarding service decision.
- **Success:** More students correctly identify their next step in representative tasks compared with today's instructions, without more missed requirements or poorer access. The baseline and target are not yet established.
- **Technology-neutral check:** The statement assumes no solution. Clearer instructions or changes to orientation hand-offs could also address it.

**Why it works:** It replaces a proposed deliverable with a learner task and a way to investigate it. It does not claim that conflicting instructions are proven or that a chatbot would help.

## Example: A brief with a measured baseline

**Illustrative input, not institutional findings:** In a walkthrough using current first-week instructions, 7 of 12 new students from one intake identified their first required orientation task without help. Several participants mentioned different wording in their welcome email and timetable. The onboarding service owner set a pilot target of at least 10 of 12 comparable participants identifying the task without help. The owner asked the team to check keyboard and screen-reader access.

- **Problem:** New students using current first-week instructions may not identify their first required orientation task without help. In one intake's walkthrough, 7 of 12 succeeded. Some participants cited inconsistent wording; the walkthrough does not establish that it caused the difficulty or that other intakes face the same problem.
- **Stakeholders:** New students are affected; orientation advisers support them. The onboarding service owner decides whether to proceed. Consult students using assistive technology and the teams that own the welcome email and timetable.
- **Success:** Compare equivalent walkthroughs with the current and candidate instructions, using comparable participants and the same unaided scoring rule. The observed baseline is 7 of 12; the illustrative pilot target is at least 10 of 12. Verify that students can find and understand the task using a keyboard and a screen reader.
- **Technology-neutral check:** Aligning the language across the welcome email and timetable or providing one accessible checklist could address the need. Neither approach is a requirement.

**Why it works:** It preserves the evidence and its limits, separates the observed baseline from the agreed target, and gives the owner a way to judge improvement without prescribing a solution.
