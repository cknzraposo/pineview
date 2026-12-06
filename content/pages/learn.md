---
id: learn
template: learning
eyebrow: Learn by exploring
title: From inspiration to implementation.
description: Try the prepared experience, inspect its source code and consider what a real agent would need.
---

## Trace a Registry requirement: prepare but do not send

The learner needs a reliable next step, not an automatically sent reply. Follow the [human-reviewed workflow](#/pattern-library/patterns/human-reviewed-workflow) from an approved source to a draft, staff review and an exception path. Rehearse it in the [Registry workspace](#/registry), or run the site locally using the commands below. No account or model is required.

1. **Routine request:** Choose **Course information request**, find guidance with assistance, open **View source**, then review the low-risk local action. Before checking the approval box, **Apply approved local action** must be unavailable. After approval, applying it sets a page flag once; it does not send anything.
2. **Exception:** Switch to **Late supporting information**. In **Controlled local action**, the routine approval is unavailable. Route the case for a staff decision. The message should confirm that no response was sent and no case record changed.
3. **Inspect why:** In the [Registry interaction source](https://github.com/cknzraposo/pineview/blob/master/src/features/RegistryAssistant.tsx), find the two prepared cases, the `needsReview` branch and the reset when the case changes. The example uses these rules, not a model or enforced access policy.
4. **Design the next test:** Give the maintained template and an assisted draft the same invented cases. Independently check whether each cites the applicable policy, gives the correct next step and leaves exceptions to a person. Count review effort and failed attempts. A disabled button is not proof of server-side authority or real model quality.

[Explore the Microsoft implementation option](#/pattern-library/build-guide), then [use the decision record with your team](#/pattern-library/decision-guide). For a contrast, [compare the onboarding checklist](#/explore/onboarding): a useful service change need not involve AI.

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

Run the app locally with Node.js 24.23.0 and its bundled npm 11.21.3:

```sh
npm ci
npm test
npm run dev
```

See the [README](https://github.com/cknzraposo/pineview#run-locally) for setup and the GitHub Pages build.
