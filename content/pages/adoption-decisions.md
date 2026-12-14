---
id: adoption-decisions
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Decision guide
description: Write an evidence-based problem statement and a testable product requirements document, then decide what to try and whether to scale.
---

- [Run the Registry team exercise](#run-the-registry-team-exercise)
- [Problem-statement template](#problem-statement-template)
- [What a good problem statement looks like](#what-a-good-problem-statement-looks-like)
- [Choose the simplest viable option](#choose-the-simplest-viable-option)
- [Turn the problem into a PRD](#turn-the-problem-into-a-prd)
- [Early student journey MVP pattern](#early-student-journey-mvp-pattern)
- [Decide when to move forward](#decide-when-to-move-forward)

## Run the Registry team exercise

Anyone can facilitate. Bring a university leader, service owner, platform lead and AI engineering lead together, or use these questions on your own to identify whom to involve. Copy or download the blank **Decision and test record** above. Keep your local working copy private; use invented cases in the demo and in any public contribution.

**Predict before you look.** A learner asks to change course. In a second case, supporting information arrives late. Ask each person to write or say what the learner should get next, who decides and what must not happen. Then [try the Registry request and exception](#/registry). Did anyone expect a message to reach a staff member? Record what appeared on screen separately from what a working service would need to do.

1. **Agree on the change for people.** Ask the leader what outcome is worth investing in. Ask the service owner what the learner experiences today, what staff do and who owns the next step when the policy does not settle a case.
2. **Challenge the AI option.** Could a maintained response template do as well? Ask the platform lead which policy source is authoritative, who may see the case and who can stop the workflow. Ask the engineering lead how to test the draft and the exception against the template.
3. **Make a decision together.** Write down the comparator, measure, quality floor and next decision. Invite a reason **not** to proceed. Record unresolved disagreements, who will gather the missing evidence and who decides afterwards. Agreement on a test is enough; it is not approval to pilot.

You can run this exercise by hand. For prompts to facilitate it, design the comparison or report what a reviewer can repeat, choose a [Pine View skill](#/pattern-library/skills). Use the same decision record either way.

### A worked Registry record

- **Problem and owner:** A learner needs a correct next step without being passed around. The Registry service owner is accountable. It is not yet known how often the current service falls short.
- **Options:** Observe manual lookup, then compare a maintained template with a policy-grounded draft reviewed by staff. Keep both routine requests and exceptions in the comparison.
- **Value and baseline:** The invented example moves median handling time from 14 to 10 minutes with 18 of 20 first-pass quality checks in both cases. It does not measure learner wait, savings or the template's performance. Establish those baselines. Compare correct next steps, end-to-end staff and reviewer effort including rework, and cost per correctly resolved request over the same case mix.
- **Guardrail and test:** A routine request needs a checked source and a named reviewer. Late information goes to a person; no automatic sending or record changes. Rehearse both cases. A faster draft cannot compensate for worse advice or a missed exception.
- **Disagreement and next decision:** The sponsor sees potential capacity; the service owner suspects review could consume it. Investigate, do not pilot. Registry will baseline the template and reviewer effort; the platform lead will check source access; the engineering lead will prepare expected results. The sponsor and service owner revisit the choice with that evidence.

**Try the method elsewhere:** Pick a different invented service and fill in the same blank record without copying the Registry answer. In the [onboarding comparison](#/explore/onboarding), the read-only design adds only three illustrative percentage points over a static checklist against a five-point screen. Keeping the checklist is a legitimate result. To inspect the Registry design, [follow the requirement from policy to review](#/learn).

## Problem-statement template

Copy and complete these four prompts before discussing an architecture:

1. **Problem:** When [people] try to [goal] in [situation], they encounter [difficulty] and experience [observable consequence]. Record [evidence and who it covers] separately from [possible causes and unknowns].
2. **Stakeholders:** [Learners and frontline staff] experience or support the work; [service owner] decides. Consult [learner representatives, data owners and relevant governance or accessibility roles].
3. **Success:** Record [observable outcome], [how to compare it with the current experience], [baseline], [agreed target] and [guardrail and how to check it]. If the baseline or target is missing, say so and record how to establish it.
4. **Technology-neutral check:** Remove product names, models, agents and proposed solutions. Could a change to content, policy, staffing or process meet the need? If not, rewrite the statement.

### What a good problem statement looks like

**Weak brief:** "Deploy a chatbot to improve onboarding." This names a solution, but not the task that is failing, who is affected or what improvement would look like.

**Worked example with invented inputs:** The numbers below show how to read a discovery brief. They are not Pine View findings, recommended targets or the onboarding hill's baseline.

- **Problem:** Suppose 7 of 12 new students in an example walkthrough identified their first required orientation task without help. Some report different wording in the welcome email and timetable. This suggests a possible cause to test, not a finding about other intakes.
- **Stakeholders:** New students are affected, and orientation advisers support them. The onboarding service owner decides whether to proceed. Consult students using assistive technology and the owners of the welcome email and timetable.
- **Success:** Compare equivalent walkthroughs on current and revised instructions, using comparable participants and the same scoring rule. The example baseline is 7 of 12; the example target is at least 10 of 12 identifying the task without help. Check that the task is findable and understandable with a keyboard and a screen reader.
- **Technology-neutral check:** Aligning the email and timetable language or consolidating the instructions into one accessible checklist could address the need. The problem does not require either approach or an AI system.

**Another example: From interest to enrolment**

> Prospective students struggle to get from interest to enrolment because information is scattered, study choices are complex and help isn't there when they need it, while staff rely on manual workarounds. Success is more students converting faster, with confidence and less manual effort.

This is a technology-neutral starting point for discovery, not a finding about Pine View. Before turning it into a PRD:

- **Validate the friction:** Ask prospective students where they get stuck and observe which steps admissions and enrolment staff handle manually. Confirm who owns the decision across those teams.
- **Make success measurable:** For a defined group and intake, compare how many prospects enrol and how long it takes from a defined point of interest. Check whether students feel confident about their next step and how much staff time goes into manual workarounds. Establish baselines and agree targets before testing, without sacrificing accuracy or accessibility.
- **Keep options open:** Clearer programme information, easier access to advisers or simpler hand-offs could help without requiring an AI system.

**Review before handing it off:** Can you point to the evidence for the claim? Can someone compare the outcome with today's experience and check the guardrail? Would the statement still make sense if the proposed technology changed? If any answer is no, revise the statement or record the gap.

## Choose the simplest viable option

1. **Validate the need with the people affected.** Include representative learners, frontline staff and accessibility leads. Involve Māori data governance stakeholders where relevant.
2. **Compare viable options.** Start with service or content improvements, existing capabilities or deterministic rules. Consider bounded agentic assistance only when interpreting varied requests or synthesising permitted evidence could improve on those options.
3. **Limit autonomy.** Start with read-only information or drafts. Document what the system may access, where it must stop, who decides and how people get help.
4. **Record the decision.** Consider user value, strategic fit, measurability, costs and readiness. Name an accountable owner, document what remains unknown and agree when to revisit the decision. Benefits never offset failed privacy, access, safety or human-accountability checks.

## Turn the problem into a PRD

A product requirements document (PRD) turns a validated need into a bounded proposal someone can test. Keep the problem and its evidence separate from the selected approach. For a pilot, one page can be enough.

1. **Problem and owner:** Link the problem statement. Name the affected users, accountable service owner and unresolved evidence gaps.
2. **Outcome and measurement:** Record the baseline, comparison method, target and guardrails. Distinguish the pilot outcome from acceptance criteria: a feature can pass its tests without improving the outcome.
3. **Scope and options:** Define the task, users and exclusions. Record the simpler alternatives, what you will test first and why. If proposing AI, state what it must improve over the simpler option.
4. **Requirements and acceptance criteria:** Specify observable behaviour on the normal path and when information is missing, conflicting or unavailable. Record applicable accessibility, data access, human judgement and fallback boundaries.
5. **Readiness and decision:** List dependencies, risks, owners and what evidence would justify proceeding, revising or stopping. Keep unconfirmed assumptions visible.

### Worked PRD excerpt: First-week orientation

- **Scope and choice:** Test one read-only checklist for the first required orientation task in one intake. It gives students one place to verify the task. Compare it with an unchanged copy of the current instructions; aligning the existing wording alone is also a viable option. Do not collect student records, activate accounts or make decisions on a student's behalf.
- **Requirement 1:** Show the first required task and its authoritative source. **Acceptance:** Given an approved, current instruction, when a student opens the checklist, then the task is labelled and its source is linked. Verify that students can find and understand it using a keyboard and a screen reader.
- **Requirement 2:** Do not give an unverified instruction. **Acceptance:** Given no current instruction, or conflicting instructions, when the checklist is opened, then it says the task cannot be confirmed and provides the orientation contact rather than guessing.
- **Pilot decision:** The onboarding service owner confirms content ownership and a usable fallback before testing. Compare with the worked problem statement's baseline and target; passing the acceptance tests alone does not justify rollout. Keep the checklist without adding AI if it meets the outcome and guardrail. Revise or stop if it falls short.

For a fuller example with requirements and acceptance scenarios, see the [Early student journey MVP specification on GitHub](https://github.com/cknzraposo/pineview/blob/master/prd/prd07-early-student-journey-mvp.md).

## Early student journey MVP pattern

Use this pattern to test one improvement to study discovery, application navigation or staff case preparation. Learners may struggle to find the next step, and staff may spend time finding or reconciling information. Check where this actually happens using learner walkthroughs, enquiry reasons, application rework and staff task observations. Involve affected learners, frontline teams and accessibility representatives. Do not assume the problem is widespread or that AI is needed.

### Choose one independently testable slice

- **Discover and consider: Prospective Student Guide.** Compare knowledge-grounded guidance with improved catalogue filters and programme descriptions. Measure how often learners correctly identify relevant options and a next step. Use current approved public sources and optional session preferences only; cite the sources and offer an adviser route. Do not retain a prospect profile, use production student records or promise eligibility or admission.
- **Apply: Application and Admissions Navigator.** Compare authorised status explanation with clearer status labels and fixed next-step links. Measure how often applicants correctly identify an outstanding requirement or next action. Test with representative records first. Verify sign-in and record-level access, then read only permitted fields and apply maintained rules. Show source and freshness. Route disputes and discretionary cases to admissions; do not submit material, change records or decide eligibility.
- **Assess and offer: Staff Workflow Assistant.** Compare a human-reviewed draft for one routine preparation task with a structured manual evidence checklist. Measure median preparation time, including review effort, and track rework and missing evidence. Enforce staff and case access, cite the applicable policy, and label the draft and any gaps. An authorised reviewer checks the evidence and retains decision authority. Do not rank applicants, recommend admissions outcomes, send messages or write to systems in the initial slice.

Use the [architecture walkthroughs](#/pattern-library/patterns) and [lifecycle use cases](#/pattern-library/use-cases) to explore the underlying designs and Microsoft capability examples. The prepared Pine View examples use local rules and data. They do not prove an integration, access control, measured benefit or licensing entitlement, and the pattern does not require a specific product.

### Copy this decision record

Use the **Decision and test record** at the top of this page. In the repository, use the same [Markdown template](https://github.com/cknzraposo/pineview/blob/master/docs/decision-and-test-record.md). Start with one task and name who can make the decision. Keep untested controls, baseline gaps and estimates explicit, then use the [adoption gates](#decide-when-to-move-forward) to decide what happens next.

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
