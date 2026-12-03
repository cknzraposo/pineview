# Pine View: instructions for all repository changes

Pine View is a fictional university in Aotearoa New Zealand. Its purpose is to show what AI-transformed university services **could** look like and give practitioners a blueprint they can adapt. A visitor should be able to start on GitHub or in the showcase, bring colleagues together around a service problem, and learn how to test a change at their own institution. The goal is a better service, not more AI.

## What a change should preserve

1. **Show the possibility through a person’s experience.** Start with a learner or staff member trying to get something done. Show how the service works today, what could improve, how work would change and which decisions stay with people. Connect this to [Microsoft’s Frontier Transformation narrative](https://www.microsoft.com/en-us/ai/frontier-transformation) through the outcome, not a product list.
2. **Help a team reach a decision.** Give university leaders, service owners, technology platform leads and AI engineering leads equal standing. Any of them can start the conversation or contribute a correction without writing code. Use the same case to agree on a simpler alternative, a measure of value, an accountable owner and the next test. Record disagreements and missing evidence; do not assume the answer is a pilot. Reuse the [decision and test record](docs/decision-and-test-record.md).
3. **Teach how to apply the technology.** Trace one service requirement through the approved information it needs, what the system may do, the human review or fallback, and a repeatable check. Only then map it to a possible Microsoft implementation. Follow the [evidence workflow](prd/prd05-mcp-ms-learn.md) for capability, availability and licensing claims. Keep the static showcase usable without a tenant, credentials or real records.
4. **Distinguish possibility from proof.** Tell readers what is an envisioned service, what they can actually try with prepared data, and what would require institutional evidence. A passing test is not a measured benefit, working live control or approval to deploy. Keep participant feedback and accessibility acceptance pending until the relevant people have participated.

The [Registry scenario](scenarios/staff-service-delivery/scenario.md) is the worked example: a learner needs a correct next step; a draft brings the policy to a staff reviewer; an exception stays with a person. [Onboarding](scenarios/student-onboarding/scenario.md) illustrates the counterexample: a maintained checklist can be the better choice. Reuse the **method**, not necessarily either solution.

## Applying this in a change or review

For a scenario, guide or navigation change, identify what the practitioner can now **experience, decide or test** and how another team could reuse it. Preserve the path between the story, the decision record and the implementation evidence rather than creating a parallel guide for each role. For a maintenance fix, preserve that path without expanding the scope or adding narrative. See [Contributing](CONTRIBUTING.md) for the change and verification workflow.
