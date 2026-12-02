---
id: learn
template: learning
eyebrow: Learn by exploring
title: From inspiration to implementation.
description: Try the prepared experience, inspect its source code and consider what a real agent would need.
---

## Explore the prepared experience

Follow the [student journey](#/journey-map), then inspect the local rules behind the Student Guide. The examples do not call an AI model or connect to Microsoft services.

## Planning an AI initiative?

Visit the [Agentic AI Pattern Library](#/pattern-library) to frame a problem, compare architectures and review what evidence would justify a pilot or wider rollout.

## Start with the problem. Then explore the code.

This showcase uses explicit rules. It is a useful starting point for discussing agentic engineering, not a deployed agent or a substitute for security and evaluation.

1. **Frame the experience.** Trace the learner's goal and the human decision boundary. Open `scenarios/prospective-student-guide/scenario.md` and identify which decisions must remain with an adviser.
2. **Understand the guide.** Read `src/guide.ts`: matching uses two explicit fields and the catalogue in `data/demo/prospective-student-guide/catalogue.ts`. There is no model call or retrieval service.
3. **Test and extend.** Run `npm test` and read `src/guide.test.ts`. Try health and online: the expected result is no match. Add a programme and a test for its modes; avoid inventing eligibility information.
4. **Design for trust.** Below the source examples, open **Student Guide safety checks** to see how a future guide should handle admission questions and requests for private records. Verify authorisation, human referrals and model behaviour before connecting any live service.
5. **Move from rules to an agent.** Sketch a separate backend that calls a model with approved knowledge and independently enforced permissions. Consider identity, secrets, cost, logging, privacy and adversarial evaluation. Live AI is not included in this release.

## Explore the source.

Use the expandable examples below to inspect the matching rules, catalogue and focused tests.

[Jump to the source examples](#explore-the-source)

## Continue learning.

Run the app locally with Node.js 22.18 or later:

```sh
npm ci
npm test
npm run dev
```

Use the README for the GitHub Pages build and release boundaries.
