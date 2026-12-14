---
id: skills-library
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Skills library
description: Choose a portable skill to frame a service problem, run a workshop, compare alternatives or report what you checked.
---

## Why this exists

A learner asks Registry to change a course. Before anyone builds a drafting assistant, staff need to know where the learner gets stuck, whether a clearer template would help and who handles a late request. Each skill below helps someone do one part of that work. You can read its guide here without downloading anything.

Pine View's **agentic factory** is the repeatable way a team moves from a service question to a tested change. It borrows a habit from [gstack](https://github.com/garrytan/gstack/tree/48c50b7acc02a3e524ba11b6b1266d9809290f34): question the brief, examine the plan from different roles, then give the reviewer evidence they can check. Here, colleagues take those roles. A skill helps them prepare questions, design a test or organise notes; it cannot speak for learners or decide whether a service should change. No gstack installation is needed.

## What's here

- [Frame a problem](#frame-a-problem) if someone has proposed a tool before describing the need.
- [Facilitate a service workshop](#facilitate-a-service-workshop) if colleagues disagree about what should happen.
- [Write a transformation hill](#write-a-transformation-hill) if you need to choose one service change worth testing.
- [Design a comparison](#design-a-comparison) if you know the question but not how to test the alternatives fairly.
- [Define a human-agent responsibility model](#define-a-human-agent-responsibility-model) if a proposed assistant might cross a decision boundary.
- [Map and verify a Microsoft capability](#map-and-verify-a-microsoft-capability) if you have a requirement but need to check product fit.
- [Audit against the quality gates](#audit-against-the-quality-gates) if a written proposal is ready to challenge.
- [Report review evidence](#report-review-evidence) if you have results and someone else needs to reproduce them.

## How to use one

Pick a guide and try its example with invented notes. To use it with an assistant, download the matching `SKILL.md` below and place it in a folder named for the skill in your tool's supported skills location, or copy the whole folder from GitHub. Only the Microsoft capability skill requires a connection to the Microsoft Learn MCP server to verify its claims.

- **GitHub Copilot in VS Code:** Open any repository and start a chat with a skills-compatible harness. Select the skill from the slash menu and add your context, for example: `/transformation-hill Draft a hill for reducing timetable-clash enquiries in week one.` See [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills).
- **GitHub Copilot CLI:** From a repository containing the skill folder, run `copilot skill list` to confirm discovery, then ask Copilot to use the named skill with your notes.
- **Another harness:** Copy the skill's folder to a discovery location supported by your [Agent Skills](https://agentskills.io/specification)-compatible harness. If it does not support skill discovery, attach or paste the `SKILL.md` instructions and ask the agent to apply them to your notes.

## Use them in sequence

The guides follow one Registry case so you can see how the work passes from one person to another. Start where your team is stuck. Keep the outputs together in the [decision and test record](#/pattern-library/decision-guide); you do not need eight separate documents.

### Frame a problem

Use this when the brief starts with a purchase or a build. Describe who is trying to do what, what gets in their way and how you know. Separate observations from suspected causes.

**Try it:** “Our brief says ‘build a course-change chatbot’. A learner needs to know what to do when a deadline has passed. Help me frame the problem without assuming a chatbot or claiming we know how often this happens.”

**What happens next:** Take the problem statement, affected roles and proposed measure to Registry staff and learners. Ask whether it describes their experience before using it as a design brief. [Get the problem-statement instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/problem-statement/SKILL.md).

### Facilitate a service workshop

Use this when people have different expectations of the same service. Give the facilitator a routine case, an exception and the roles to invite. Ask each person to predict the result **before** showing the [Registry walkthrough](#/registry).

**Try it:** “Prepare questions for a university leader, Registry officer, platform lead and engineering lead. For each case, what should the learner receive, who decides, and what must not happen? No participants have responded yet.”

**What happens next:** Compare the predictions with what the group sees. If someone expected the late request to reach an officer, record the difference: seeing a message is not receiving a referral. Assign someone to check the real hand-off. With no participants, the output is an agenda, not feedback. [Get the service-workshop instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/service-workshop/SKILL.md).

### Write a transformation hill

A **hill** is one bounded service change with a decision at the end. Use this when the team knows the problem but needs to agree what would change for people, who would own the work and what would justify the effort.

**Try it:** “Use our Registry problem statement to scope one change to routine course enquiries. Compare a maintained response template with staff-reviewed drafting. Include reviewer workload and what would make us stop. We have no measured baseline.”

**What happens next:** The service owner takes the hypothesis, baseline gaps, costs and guardrails into planning. If review just shifts work to another team, refine the hill or keep the template. The hill describes a testable proposal, not permission to pilot. [Get the transformation-hill instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/transformation-hill/SKILL.md).

### Design a comparison

Use this when a team has a specific question and needs a test another person can run. Supply the two options, a common set of cases and what counts as a correct next step. Agree the scoring rule **before** seeing any results.

**Try it:** “Compare the template with the reviewed draft on routine requests and late information. Count correct next steps out of all assigned cases, including unfinished ones. How should we count reviewer time and a missed exception?”

**What happens next:** Give the protocol to the people running the comparison. A fast answer that decides a late case without an officer fails the guardrail. Leave results blank until the test runs. A simpler option can win, as the [onboarding comparison](#/explore/onboarding) illustrates. [Get the comparison-design instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/comparison-design/SKILL.md).

### Define a human-agent responsibility model

Use this if the proposal includes an assistant. Reading a policy, preparing a draft, sending a reply and deciding an exception need different permissions. Name the source owner, reviewer and person responsible when the workflow stops.

**Try it:** “For the course-change case, separate what an assistant may read or draft from what a Registry officer must decide. What happens if the policy is stale or no reviewer is available?”

**What happens next:** Give the agreed boundaries to the designer and tester. They should be able to check that an unreviewed draft cannot be sent and that a late case stays with an officer. A document is not an enforced control. If a maintained template does the job without an agent, skip this skill. [Get the human-agent-responsibility-model instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/human-agent-responsibility-model/SKILL.md).

### Map and verify a Microsoft capability

Use this only after the team has named a platform requirement. Give the platform lead the requirement, audience and constraints. The skill needs an assistant connected to Microsoft Learn through MCP to check current official documentation. If it cannot query Learn, stop and mark the claim unverified.

**Try it:** “Registry needs a draft to cite an approved policy clause and stop when no clause matches. Check whether a Microsoft option meets that requirement. Separate documented behaviour from any licence or configuration we would need to confirm.”

**What happens next:** The platform lead brings dated sources, conditions and a proposed test back to the service owner. Compare the candidate with a maintained policy index before committing. A documented feature does not establish entitlement or show that the local service works. [Get the microsoft-capability-mapping instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/microsoft-capability-mapping/SKILL.md).

### Audit against the quality gates

Use this to challenge a **written proposal** before committing resources. Give it the actual hill or design, not just its title. The audit checks eighteen readiness questions and points to evidence or a gap for each answer.

**Try it:** “Review this Registry proposal. It names a staff reviewer but gives no baseline for rework and no owner for late cases. Which gates are supported, and what would change a partial or negative answer?”

**What happens next:** The proposal owner assigns the missing checks or reduces scope. A proposal may be ready for discovery but not for a pilot. This is not a code review and does not approve funding, deployment or merge. [Get the quality-gate-audit instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/quality-gate-audit/SKILL.md).

### Report review evidence

Use this **after** a walkthrough or test. Give the reviewer the starting case, steps, expectation and actual notes. The skill turns those into a short account of what another person can repeat, including what was not checked.

**Try it:** “My notes say the routine approval disappeared when I switched to late supporting information. I didn't try the staff-decision control. Write a review note that distinguishes my observation from the next check.”

**What happens next:** A reviewer repeats the case and records any mismatch. The note can support a pull request; it cannot establish that an officer received a referral or approve a release. If all you have is a passing build, report that and mark browser behaviour not tested. [Get the review-evidence instructions](https://github.com/cknzraposo/pineview/blob/master/.github/skills/review-evidence/SKILL.md).

## Keep the design separate from the demo

Trying the Registry example can show what the page does with prepared data. It cannot tell a team how often learners receive incorrect advice or whether staff spend less time on rework. Those are local questions for learners, staff and the accountable owner, not conclusions a skill can supply.

Return to the [library overview](#/pattern-library) to find a use case or compare an architecture pattern, or open the [decision guide](#/pattern-library/decision-guide) to turn a finished problem statement into testable requirements.
