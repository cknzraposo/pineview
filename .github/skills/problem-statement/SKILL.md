---
name: problem-statement
description: Draft, review or rewrite a technology-neutral problem statement for an initiative. Use for discovery, use-case intake, or when a proposal starts with a solution such as an agent, chatbot or product. Identify the problem, stakeholders, measurable success and evidence gaps before choosing how to address it.
---

# Frame a problem before choosing a solution

Use the user's notes, existing statement or proposal. This skill works in any domain and does not require repository files, tools or network access. Return the draft in chat unless the user asks to save it. Do not request confidential records or identifying details; a redacted description or aggregate evidence is enough.

## Workflow

1. **Define the problem.** Identify who is affected, what they are trying to do, when or where they encounter friction, and the observable consequence. Separate reported facts from possible causes and untested assumptions. For a solution-first request, keep the proposal out of the statement and ask what outcome it is meant to improve.
2. **Identify stakeholders.** Name the affected groups, people doing or supporting the work, accountable decision owner and relevant roles to consult. Describe roles rather than inventing names or assignments. Flag an unknown owner as not yet confirmed.
3. **Describe success.** Name an observable user or service outcome and how to measure it against the current experience. Include at least one guardrail that must not worsen, such as accuracy, accessibility, fairness or staff workload. Distinguish the baseline, proposed measure and agreed target. Never invent results, numbers or targets, and do not treat deployment or usage as proof of success.
4. **Check for solution bias.** Remove products, models, agents and proposed mechanisms from the statement. Ask whether a change to content, policy, staffing or process could plausibly address the same problem. If the wording rules out those alternatives, rewrite it. A technical constraint can be captured separately if it matters later; this skill does not select an architecture or decide to build.

If essential facts are missing, ask the few questions that most affect the statement. Do not ask for details already provided. If the user wants a first pass without questions, draft from what is known, label hypotheses and mark missing evidence, baselines, targets and ownership as unconfirmed. When reviewing an existing draft, briefly identify its most important gap before offering the rewrite.

## Output

Return these four headings with concise, plain-language content:

1. **Problem** — Affected people, goal, situation, friction, consequence and supporting evidence or the evidence still needed.
2. **Stakeholders** — Affected groups, frontline or delivery roles, accountable owner and relevant people to consult.
3. **Success** — Outcome, measure and comparison method, baseline and target status, and a guardrail.
4. **Technology-neutral check** — Confirm that no solution is assumed and name a plausible alternative intervention only to demonstrate that the wording leaves choices open. If a necessary fact is unknown, flag it in the relevant section rather than guessing.

## Example

**Input:** "Deploy a chatbot to improve onboarding."

- **Problem:** New students may receive conflicting first-week instructions and be unsure what to do next. Verify this with student walkthroughs and orientation enquiries; the cause and frequency are not yet established.
- **Stakeholders:** New students, orientation and accessibility staff, and the teams that own first-week instructions. Confirm who owns the onboarding service decision.
- **Success:** More students correctly identify their next step in representative tasks compared with today's instructions, without more missed requirements or poorer access. The baseline and target are not yet established.
- **Technology-neutral check:** The statement assumes no solution. Clearer instructions or changes to orientation hand-offs could also address it.
