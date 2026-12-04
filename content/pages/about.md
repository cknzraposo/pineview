---
id: about
template: article
eyebrow: About this demo
title: An imagined university for exploring an agentic software factory.
description: Pine View is an open demonstration of a repeatable, governed path from a student or staff service problem to a tested change. It was built using the same approach it describes.
---

Pine View University is not a real institution.
Pine View University is an imagined university in Aotearoa New Zealand and a hands-on showcase for improving student and staff services. It starts with how a service works today, tests a bounded change to roles and processes, and asks whether the outcome, cost and risk justify the next investment. It has been created as an open demonstration for university leaders, service teams, educators, AI enablement leads, architects and engineers.

## Why Pine View exists

Many institutions have tried isolated AI pilots. Fewer have a repeatable way to decide what to build, govern it, measure it and choose whether to scale, refine or stop. Pine View explores that repeatable way, often called an **agentic software factory**, using student and staff services as examples.

Pine View starts with the human problem. Agentic AI is one option to consider, not the goal.

## Two ways to read the factory

- **What an institution could set up.** A factory takes a service need through a governed cycle: define the problem, choose approved data and permissions, build, evaluate, approve, publish, observe, measure, then improve or retire. Each cycle leaves reusable patterns, controls and evidence for the next one. The [transformation showcase](#/explore) and [Agentic AI Pattern Library](#/pattern-library) show this cycle. [How do I do this?](#/pattern-library/build-guide) maps each stage to Microsoft platform capabilities.
- **How Pine View itself is maintained.** Product requirements and repository instructions guide contributors and GitHub Copilot agents. In the current workflow, Copilot feedback is advisory, tests and a build check the proposed change, and a person decides whether to merge. The [build-guide change](https://github.com/cknzraposo/pineview/pull/15) and its separate [publication run](https://github.com/cknzraposo/pineview/actions/runs/47018094661) show one example.

The combined idea: an agentic factory approach was used to build a showcase about how a university could run one.

## How this site was built

You can inspect each step in the [Pine View repository](https://github.com/cknzraposo/pineview):

1. **Specify.** Requirements and agent briefs live in the [prd folder](https://github.com/cknzraposo/pineview/tree/master/prd).
2. **Guide the agents.** [Repository instructions](https://github.com/cknzraposo/pineview/blob/master/.github/copilot-instructions.md) and [reusable skills](https://github.com/cknzraposo/pineview/tree/master/.github/skills) set expectations for content, accessibility and evidence.
3. **Build and review.** GitHub Copilot agents propose changes in pull requests. Copilot review gives advisory feedback.
4. **Check.** The [build workflow](https://github.com/cknzraposo/pineview/blob/master/.github/workflows/pages.yml) runs tests and builds the site. The default branch requires that check to pass.
5. **Decide and publish.** A person reviews the change and decides whether to merge. Only merged changes are published to this site.

## Start here

Anyone can [experience the Registry request](#/registry), [run the team exercise](#/pattern-library/decision-guide) and [follow the technical trace](#/learn). Bring a different question to the same decision:

- **University leader:** Which learner or staff outcome would justify investment? [Compare the five service decisions](#/explore/portfolio).
- **Service owner:** Would a maintained template work as well? [Agree on the comparator, staffing and next decision](#/pattern-library/decision-guide).
- **Technology platform lead:** Which source can be trusted, who may see the case and who handles an exception? [Trace the review boundary](#/pattern-library/patterns/human-reviewed-workflow).
- **AI engineering lead:** What would count as a good draft or a missed exception? [Rehearse both cases](#/learn), then [inspect a Microsoft implementation option](#/pattern-library/build-guide).

For teaching, research and other contexts, follow the [student journey](#/journey-map) or [colleague workspaces](#/staff). To check a New Zealand higher education term such as EFTS, Senate or the Single Data Return, use the [NZ sector glossary](#/glossary).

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
- **Contribute without code.** [Draft a service challenge or evidence correction](https://github.com/cknzraposo/pineview/issues/new?template=service-challenge.yml), or [use the plain-text prompts](https://github.com/cknzraposo/pineview/blob/master/CONTRIBUTING.md#bring-a-service-challenge-without-code). Keep private decisions and real records out of public issues.
