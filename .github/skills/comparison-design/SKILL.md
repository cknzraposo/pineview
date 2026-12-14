---
name: comparison-design
description: Design a fair, repeatable comparison for one already-framed service question. Use when a team needs test cases, a denominator, guardrails and a decision rule before trying a change. Produces a test protocol, not a full transformation hill, observed results or a rollout decision.
---

# Design a comparison before collecting results

Start with a service question and at least one credible alternative. Ask for the missing choice if comparing the options would answer different questions. Use invented cases for rehearsal. Do not request private records. If the team has only a solution idea, use `problem-statement`; if it needs the wider operating model and investment proposal, use `transformation-hill` instead.

## Write the test protocol

1. **Decision and alternatives.** Name the person doing the task and who will use the findings. Describe current practice, the simplest credible improvement and the proposed change. Say which two options are being compared and what will stay the same.
2. **Cases and procedure.** Include a normal case and an exception. Use the same case mix, source version, instructions and scoring rule for both options. If seeing an answer would help on the next attempt, use equivalent cases and alternate the order. Specify what a tester does, where measurement starts and ends, and how someone else can repeat it.
3. **Score and guardrails.** Define the primary outcome, unit, denominator and window. Count unsuccessful and incomplete attempts. Name at least one quality or access constraint, the human fallback and relevant effort, including review and rework. Do not reward speed for an incorrect or unauthorised action.
4. **Decision rule.** Before running the comparison, agree who will interpret the evidence, what difference matters, and what would require refining or stopping. Keep the simpler option if it meets the need and the extra complexity brings no worthwhile benefit. If the baseline or target is unknown, mark it **not established**, say who should establish it and how, and do not claim a winner.

Return the four parts above as a protocol suitable for the team's decision and test record. Put any supplied evidence under its source and limits. Leave actual results blank if the test has not run. A prepared case can test the protocol; it cannot measure institutional benefit.

## Worked example: template or reviewed draft?

**Question:** Can Registry give learners the right next step with a maintained template as reliably as with a staff-reviewed draft, without moving extra work onto reviewers?

- **Compare:** A Registry officer uses the template or reviews a draft against the same approved course policy. Count routine enquiries and late supporting information in both options.
- **Run:** Give reviewers matched sets in alternating order. Score each response against the policy and the required human hand-off. Measure total staff and reviewer effort from opening the case to a checked answer or an identified exception owner; include corrections.
- **Score:** Correct next steps divided by all assigned cases in each set, including unfinished ones. An exception decided automatically or described as referred when it was not fails the guardrail, regardless of time saved.
- **Decide:** Actual baseline and worthwhile effort difference: **not established**. Ask the Registry owner to observe current handling and agree the quality floor and effort threshold with reviewers before the comparison. Actual results: **not run**. If neither option clears the guardrail, investigate the hand-off rather than choosing the faster option.

**Transfer check:** For first-day onboarding, compare maintained checklist instructions with a read-only status view, not with doing nothing. If learners can identify the correct next step with the checklist and the view adds no agreed benefit, keeping the checklist is a useful outcome.
