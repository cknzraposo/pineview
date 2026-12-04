---
id: skills-library
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Skills library
description: Portable, no-code skills a practitioner can run in any Agent Skills-compatible harness to frame a problem, write a transformation hill, scope an agent's authority or audit a proposal before committing resources.
---

## Why this exists

A pattern in this library describes a design; a hill record describes one institution's change. A **skill** is different again: a reusable judgement procedure you can hand to an AI assistant in your own harness, on your own problem, with no Pine View files, credentials or university system access required. It does the same job a trained analyst or facilitator would do by hand: ask the right questions in the right order, flag the gaps, and refuse to invent evidence that is not there.

These five skills follow the same discipline this whole showcase insists on: a technology-neutral problem before a solution, a measurable baseline before a target, bounded agent authority before autonomy, a verified capability before a commitment, and an honest gap list before a go/no-go decision. Use them in sequence, or take only the one you need.

## What's here

- **[Frame a problem](https://github.com/cknzraposo/pineview/blob/master/.github/skills/problem-statement/SKILL.md).** Draft or review a technology-neutral problem statement: who is affected, what observable success looks like, and whether the brief already assumes a solution it shouldn't.
- **[Write a transformation hill](https://github.com/cknzraposo/pineview/blob/master/.github/skills/transformation-hill/SKILL.md).** Turn a validated problem into a full hypothesis: baseline, outcome, operating-model change, human-agent model, platform, economics, controls, evidence and a scale-or-stop decision.
- **[Define a human-agent responsibility model](https://github.com/cknzraposo/pineview/blob/master/.github/skills/human-agent-responsibility-model/SKILL.md).** Scope exactly what an agent may read, draft, explain or do, where a named person must approve or decide, and how it fails safely.
- **[Map and verify a Microsoft capability](https://github.com/cknzraposo/pineview/blob/master/.github/skills/microsoft-capability-mapping/SKILL.md).** Match a platform requirement to a specific Microsoft capability, check every claim against current official documentation through the Microsoft Learn MCP server, and get an evaluation plan with an honest decision. Needs an MCP-aware harness connected to Microsoft Learn; it does not work from training data alone.
- **[Audit against the quality gates](https://github.com/cknzraposo/pineview/blob/master/.github/skills/quality-gate-audit/SKILL.md).** Check a written proposal, scenario or agent design against eighteen readiness questions and get a concrete, ranked list of what is missing.

## How to use one

Download the skill below, or copy its folder straight from GitHub. Four of the five need nothing but your own notes: no Pine View files, service credentials or university system access. The exception is **map and verify a Microsoft capability**, which needs your harness connected to the Microsoft Learn MCP server (`https://learn.microsoft.com/api/mcp`, no authentication, no cost) so it can check claims against current documentation instead of guessing from training data.

- **GitHub Copilot in VS Code:** Open any repository and start a chat with a skills-compatible harness. Select the skill from the slash menu and add your context, for example: `/transformation-hill Draft a hill for reducing timetable-clash enquiries in week one.` See [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills).
- **GitHub Copilot CLI:** From a repository containing the skill folder, run `copilot skill list` to confirm discovery, then ask Copilot to use the named skill with your notes.
- **Another harness:** Copy the skill's folder to a discovery location supported by your [Agent Skills](https://agentskills.io/specification)-compatible harness. If it does not support skill discovery, attach or paste the `SKILL.md` instructions and ask the agent to apply them to your notes.

## Use them in sequence

1. **Frame the problem.** Start here even if you already have a proposed solution in mind; the skill will ask you to set it aside and name the actual friction, stakeholders and measurable success first.
2. **Write the hill.** Once the problem and baseline are solid, use this skill to produce the full transformation hypothesis, including the operating-model change and the evidence that would justify scaling it.
3. **Scope the agent, if one is involved.** Where the hill proposes any automation or AI assistance, use this skill to draw the line between what the agent may do unsupervised and what a named person must approve or decide. Skip this step entirely if no agent is proposed.
4. **Map and verify the platform requirement, if the hill names one.** Before committing to a specific Microsoft capability in the design, check what it actually does, whether your licence tier includes it, and what would disqualify it, using current documentation rather than assumption. Skip this step if the hill needs no named platform capability.
5. **Audit before committing resources.** Run the finished proposal, whatever stage it reached, against the eighteen quality gates. Treat every "no" as a concrete task, not a reason to abandon the idea.

Try the worked examples inside each skill file before running your own case; each one shows a weak input turned into a structured output, so you can see what "done" looks like before you start.

## Keep the design separate from the demo

These skills produce written artefacts: problem statements, hill records, responsibility models, capability evaluations, audit reports. None of them connects to a model, a university system or Pine View's own data beyond the Microsoft Learn documentation the capability-mapping skill explicitly queries. Running a skill does not create, deploy or operate an agent; it only helps a person decide whether one is justified and what it should be allowed to do.

Return to the [library overview](#/pattern-library) to find a use case or compare an architecture pattern, or open the [decision guide](#/pattern-library/decision-guide) to turn a finished problem statement into testable requirements.
