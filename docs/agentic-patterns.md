# Reusable agentic patterns for Pine View

Start with a human need, not a product. AI enablement leads and agentic AI leads can use this library to frame opportunities and assign ownership. Platform architects and engineers can use it to identify reusable controls and decide what to test. These are conceptual designs, not deployed agents or controls. Pine View's prepared examples use local rules and data.

For the walkthroughs and prepared examples, open the [Pattern Library on GitHub Pages](https://cknzraposo.github.io/pineview/#/pattern-library).

1. [Read the architecture catalogue](#architecture-catalogue).
2. [Frame the problem and decide whether to build](#problem-statement-template).
3. [Apply the patterns to the ten student lifecycle stages](student-experience-use-cases.md). Every case study maps the design to Microsoft capabilities and explains how they apply.
4. [Reuse the Early student journey MVP pattern](#early-student-journey-mvp) to compare study discovery, application navigation and staff workflow support before selecting one slice.

## Early student journey MVP

Read the [pattern and copyable decision record in Markdown](../content/pages/adoption-decisions.md#early-student-journey-mvp-pattern), or open the [Decision Guide on GitHub Pages](https://cknzraposo.github.io/pineview/#/pattern-library/decision-guide) and choose **Early student journey MVP pattern**.

Supporting material: [problem statements](../prd/prd07-early-student-journey-problem-statement.md), [discovery and option-pack template](../prd/prd07-early-student-journey-mvp-options.md), [MVP strawman](../prd/prd07-early-student-journey-mvp-strawman.md) and [draft requirements and acceptance scenarios](../prd/prd07-early-student-journey-mvp.md). These are adaptable examples, not findings about an institution or commitments to build.

## Architecture catalogue

Choose the pattern that matches the work and the required boundary, not the most capable agent. Keep identity, authorisation, authoritative status, calculations and policy rules outside model judgement. A model, where justified, may interpret an ambiguous request or explain approved results. In each flow, a failed check must stop the affected answer or action and expose a usable fallback.

### Knowledge-grounded guidance

Use for questions whose answers are in approved content but can be difficult to find or compare. Prefer navigation, filters or a maintained FAQ when they suffice. Do not use this pattern to infer personal status or decide eligibility.

**Flow:** Question → filter to the caller's permitted sources → retrieve approved evidence → compose a cited answer or decline → direct to the responsible adviser when needed.

**Contract:** Take a question and only the context needed to answer it. Return a short explanation, supporting references and a next step. Content owners maintain effective dates and access scope; public visitors see only published material, and restricted content requires verified access. When sources conflict, are stale or do not support the answer, show the limitation and a human route rather than guessing. The [Student Guide](../src/features/StudentGuide.tsx) illustrates programme discovery with catalogue rules, not model-based retrieval.

**Reuse and test:** Reuse the source manifest, citation format and refusal rules. Test that references support the answer, inaccessible material is excluded, and outdated policy or unsupported eligibility questions are not answered as fact.

### Authorised status explanation

Use when someone needs to understand their own record and an explanation adds value beyond showing a status label. Prefer a plain-language status view with fixed next-step links when the states and actions are stable. Do not use this pattern to calculate eligibility, predict decisions or modify a record.

**Flow:** Verify identity and record-level access → read the authoritative status and timestamp → resolve permitted next steps using maintained rules → explain the verified result or direct to the record owner.

**Contract:** Take a verified user and a record reference scoped to that user. Return only permitted facts, their freshness and the next step that applies. The record owner defines which fields may be read and how current they must be. Withhold record details on denied access, and distinguish missing or stale information from a negative outcome. The responsible service team resolves disputes and exceptions.

**Reuse and test:** Reuse the read contract, status vocabulary, freshness rule and access tests. Test another user's record, stale or unavailable data and pending decisions that must not be announced as final.

### Read-only checklist coordination

Use when a person must coordinate several steps owned by different services. Prefer a static checklist for a common path or a deterministic status view when cross-service state is already reliable. Do not delegate transactions or exception decisions.

**Flow:** Verify the caller and task scope → read authorised step statuses → apply explicit dependency rules → present a checklist with source and freshness per step → hand exceptions to the relevant owner.

**Contract:** Take authorised status snapshots and a service-owned dependency list. Return ordered next steps and distinguish confirmed, pending and unknown items. Each service remains authoritative for its own step. A missing, conflicting or stale status must not silently complete a dependent step. Link users to the authoritative service; keep confirmation and changes there. The checklist has no write permission.

**Reuse and test:** Reuse dependency definitions, a standard step/status contract and partial-outage fixtures. Test conflicting feeds, blocked dependencies, inaccessible steps and stale data that could make a learner appear ready when they are not.

### Human-reviewed workflow

Use when gathering evidence or drafting is time-consuming but a person must exercise judgement. Prefer a form, rule-based evidence checklist or standard template for predictable cases. Do not use a review button to disguise a decision the system has already made.

**Flow:** Verify staff and case access → assemble approved evidence → prepare a draft or summary → pause for an authorised reviewer to revise, approve or reject → return or route the reviewed result.

**Contract:** Take a scoped case and the applicable policy version. Return a labelled draft with sources, missing information and a review request; preserve the distinction between source facts and synthesis. Use separate permissions for reading, review and any separately approved action. Record the review against the actual version; rejection, expiry, changed evidence or failed permissions stop the action. The service owner defines decision criteria and exception handling. The [registry example](../src/features/RegistryAssistant.tsx) illustrates review with prepared text and local flags, not external actions.

**Reuse and test:** Reuse review states, evidence and audit formats, permission checks and duplicate-handling conventions. Test reviewer changes, stale drafts, rejected or expired approvals and repeated requests. Confirm staff can inspect evidence and override the draft without undue effort.

### Governed university-data insights

Use for aggregate planning or pilot measurement when a team needs to explore agreed measures. Prefer an existing report for fixed questions. Do not use aggregates to score individuals or delegate academic, admissions or wellbeing decisions.

**Flow:** Authorise the question and data scope → resolve an approved measure → query and calculate deterministically → apply disclosure controls → explain the result and limitations for a responsible person to interpret.

**Contract:** Take a permitted question and governed data definitions. Return a result with its definition, population, freshness and provenance, or say why it is unavailable. Data stewards own metric versions, access and disclosure thresholds. Suppress results that could reveal individuals, and defer questions with incomplete data or no agreed measure to the owner. The [research workspace](../src/features/ResearchWorkspace.tsx) illustrates an inspectable calculation, not institutional analytics.

**Reuse and test:** Reuse metric contracts, independently checked benchmark answers and disclosure checks. Test definition changes, incorrect denominator or time window, small cohorts, withheld data and unauthorised queries.

### Shared foundations and local ownership

The AI factory would maintain shared patterns, policy and permission checks, evaluation harnesses, release criteria, agent inventory, monitoring conventions and rollback procedures. Service teams would own the source of truth, freshness limits, the permissions approved for their data, local risks, hand-off capacity and the measured outcome. A reused pattern does not carry over another team's authorisations or approval: record the local policy and evaluation results and recheck when the population, data, model or workflow changes.

## Problem statement template

Copy this before discussing a solution, or use the [problem-statement skill](../.github/skills/problem-statement/SKILL.md) to draft or review it with an agent. The [README](../README.md#use-the-problem-statement-skill) explains how to load it in this repository or another harness.

1. **Problem:** When [people] try to [goal] in [situation], [current friction] causes [observable consequence]. We know this from [evidence]; we still need to validate [unknowns].
2. **Stakeholders:** [Affected learners and frontline staff] experience or support the work; [service owner] is accountable; consult [learner representatives, data owners and relevant governance or accessibility roles].
3. **Success:** [Observable user or service outcome] should improve against [baseline and comparison method] without worsening [quality, equity, accessibility or other guardrail]. Record the measure, evidence source and owner; agree a target before testing. Mark any missing baseline or target as not yet established.
4. **Technology-neutral check:** Remove product names, models, agents and proposed solutions. Could a change to content, policy, staffing or process also address this problem? If those options no longer make sense in the statement, rewrite it.

**Solution-first:** “Deploy a chatbot to improve onboarding.”

**Problem-first:** “New students preparing for their first week may find conflicting instructions across service teams and be unsure what to do next. Work with new students, orientation staff and service owners to confirm the issue. Success would be more students correctly identifying their next step in a task walkthrough, without more missed requirements or worse access for any group assessed. The baseline and target are not yet established.”

## Decision guide for adoption at scale

1. **Validate the need.** Agree the affected people, current way of working and baseline. Co-design with representative learners and frontline staff, including people using accessibility accommodations. Involve appropriate Māori data governance stakeholders where relevant.
2. **Compare viable options.** Compare a service or content change, an existing capability, deterministic rules or workflow, and bounded agentic assistance. Choose the simplest option that meets the need. Use a model only where interpreting varied requests or synthesising permitted evidence plausibly adds value beyond that option.
3. **Select the minimum pattern and autonomy.** Start with read-only guidance or drafts. Document what the system is allowed to see or do, what a person must decide and what happens if evidence or permissions are missing. Prefer a reusable pattern unless local policy or risk justifies a documented deviation.
4. **Record and review the decision.** Use the [value and readiness criteria](../prd/prd04-value-and-scale-decision.md): user value, strategic fit, measurability, time to value and cost; knowledge, data and integration readiness; ownership, delivery capability and trust. Record the owner, options compared, evidence, remaining risks, next review trigger and decision. Privacy, lawful and authorised use of data, safety and meaningful human accountability are hard gates; a high value score cannot offset a failure.

| Transition | Evidence before progressing | Accountable decision |
|---|---|---|
| Discovery to prototype | Confirmed problem, named owner, simpler options considered, approved or representative test data, baseline plan and success measure. | Service owner scopes a bounded experiment or chooses the simpler option. |
| Prototype to pilot | Feasibility and evaluation evidence; demonstrated permissions, fallback and human review; privacy and security assessment; representative, accessible cohort; support and cost envelope. | Service and technical owners advance only with required data-owner and governance sign-off. |
| Pilot to production | Observed adoption **and** measured outcome against the comparator; accessibility and equity checks; reviewer load, cost per successful task, reliability and operational capacity; funding and governance approval. | Sponsor and service owner accept or reject the business case; technical owner confirms support, incident response and tested rollback. |
| Production to scale | Sustained value and stable service at observed demand; known consumption, peak capacity, training, change and support plan; evidence the new population has the same need and can be served safely. | Sponsor and service owner approve each expansion with platform and governance review; repeat checks for new data, policies or populations. |
| Operate, optimise or retire | Track realised outcomes, failures, access incidents, equity, review load and spend. Re-evaluate meaningful changes; keep an accessible fallback and a way to suspend service. | Service and technical owners investigate or roll back unsafe changes. On retirement, route users to a maintained alternative and remove access and data under approved retention rules. |

**Proceed** only to the next justified stage. **Revise** when a gap can be addressed, **defer** when prerequisites are missing, **stop** when risks or weak value rule out the approach, and **retire** when an active service cannot remain useful or safe. No stage is automatically earned by completing the template.

The gates adapt the repository's [scale decision PRD](../prd/prd04-value-and-scale-decision.md). For supporting guidance, see Microsoft Learn's [AI adoption](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/strategy), [AI governance](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/govern) and [architecture and governance](https://learn.microsoft.com/azure/cloud-adoption-framework/ai/ready). They are references, not institutional policy or approval.
