---
id: about
template: article
eyebrow: About this demo
title: An imagined university for exploring an agentic software factory.
description: Pine View is an open demonstration of a repeatable, governed path from a student or staff service problem to a tested change. It was built using the same approach it describes.
---

Pine View University is not a real institution. It is an imagined university in Aotearoa New Zealand, created as an open demonstration for university leaders, service teams, educators, AI enablement leads, architects and engineers.

## Why Pine View exists

Many institutions have tried isolated AI pilots. Fewer have a repeatable way to decide what to build, govern it, measure it and choose whether to scale, refine or stop. Pine View explores that repeatable way, often called an **agentic software factory**, using student and staff services as examples.

Pine View starts with the human problem. Agentic AI is one option to consider, not the goal.

## Two ways to read the factory

- **What an institution could set up.** A factory takes a service need through a governed cycle: define the problem, choose approved data and permissions, build, evaluate, approve, publish, observe, measure, then improve or retire. Each cycle leaves reusable patterns, controls and evidence for the next one. The [transformation showcase](#/explore) and [Agentic AI Pattern Library](#/pattern-library) show this cycle. [How do I do this?](#/pattern-library/build-guide) maps each stage to Microsoft platform capabilities.
- **How Pine View itself was built.** Product requirements documents and agent briefs went to GitHub Copilot agents. Repository instructions and reusable skills guided their work. Every change then went through a pull request with Copilot review, required automated tests and a build, and a human decision to merge before the site was published.

The combined idea: an agentic factory approach was used to build a showcase about how a university could run one.

## How this site was built

You can inspect each step in the [Pine View repository](https://github.com/cknzraposo/pineview):

1. **Specify.** Requirements and agent briefs live in the [prd folder](https://github.com/cknzraposo/pineview/tree/master/prd).
2. **Guide the agents.** [Repository instructions](https://github.com/cknzraposo/pineview/blob/master/.github/copilot-instructions.md) and [reusable skills](https://github.com/cknzraposo/pineview/tree/master/.github/skills) set expectations for content, accessibility and evidence.
3. **Build and review.** GitHub Copilot agents propose changes in pull requests. Copilot review gives advisory feedback.
4. **Check.** The [build workflow](https://github.com/cknzraposo/pineview/blob/master/.github/workflows/pages.yml) runs tests and builds the site. The default branch requires that check to pass.
5. **Decide and publish.** A person reviews the change and decides whether to merge. Only merged changes are published to this site.

## Start here

- **University and service leaders:** Open the [transformation showcase](#/explore) to see how one service at a time could change, and what evidence each decision needs.
- **Service teams and educators:** Follow the [student journey](#/journey-map), then try the [Student Guide](#/demo) and [colleague workspaces](#/staff).
- **AI enablement leads and architects:** Use the [Agentic AI Pattern Library](#/pattern-library) to compare simpler options, reusable designs and adoption decisions.
- **Architects and AI engineers building on Microsoft:** Read [How do I do this?](#/pattern-library/build-guide) for Microsoft Learn guides to each factory stage, from agent identity to evaluation, publishing and tracing.
- **Engineers:** Inspect the prepared code in the [Learning area](#/learn) and the [repository](https://github.com/cknzraposo/pineview).

## What Pine View is not

- It is not a real university. It does not accept applications, enrol students or issue qualifications.
- It does not run an AI factory, call AI models or connect to live university systems. The interactions are prepared, rules-based examples using example data.
- It does not report measured outcomes. Costs, benefits and figures are illustrative.
- Microsoft references describe technologies to evaluate, not an endorsement, validated integration or licensing entitlement.

Do not enter real personal, student, customer or research data. Read the full [demonstration disclaimer](https://github.com/cknzraposo/pineview/blob/master/DISCLAIMER.md).

## Collaborate

Pine View is open, and collaboration is welcome. You can:

- **Bring a challenge.** Share a student or staff service problem, and test it against the patterns using example data.
- **Frame a problem.** Use the [problem-statement skill](https://github.com/cknzraposo/pineview/blob/master/.github/skills/problem-statement/SKILL.md) to describe a need before choosing a solution.
- **Improve a pattern or scenario.** Follow the [GitHub collaboration guide](https://github.com/cknzraposo/pineview/blob/master/docs/github-collaboration-guide.md) to propose a change. You do not need write access.
- **Start a conversation.** [Open an issue](https://github.com/cknzraposo/pineview/issues) with feedback, questions or ideas.
