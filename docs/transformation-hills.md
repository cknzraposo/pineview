# Transformation hills

A transformation hill is a bounded change to a university service or way of working. It tests a measurable outcome against a baseline and the simplest credible alternative. A lifecycle stage is where the work happens; a hill is the change and decision at that stage. An agent is optional.

Use the [transformation area](../content/pages/explore.md) for the executive view, the journey and workspaces to show the experience, and the [pattern library](agentic-patterns.md) for technical detail. Keep the full record in `scenarios/<hill-id>/scenario.md` with `evidence.yaml` and, where needed, `licensing.yaml`. Keep baseline, targets, actuals, and the decision in the hill record; summarise them in the site without changing their evidence status.

Write `evidence.yaml` as a single YAML 1.2 core mapping. Unlike page frontmatter, it does not have `---` delimiters. Do not use document markers, format declarations, YAML directives, duplicate keys, tags outside the core schema or aliases.

## Common hill record

Start with a stable hill ID, an institutional outcome, the journey and process affected, the accountable service owner and decision-maker, and the current decision stage. Fill the fields in this order; write **not established** with an owner and a plan to resolve missing evidence rather than inventing it.

| Section | Record |
|---|---|
| Problem | Who is affected, where the existing journey breaks down, suspected causes, and constraints. The problem must make sense without AI. |
| Baseline | Comparator, cohort, window, source and confidence for relevant volume, time, cost, service quality, capacity, experience, risk and rework. |
| Outcome | Measure, denominator, unit, baseline, target or guardrail, owner and window. Separate the primary outcome from secondary measures. |
| Proposed change | Testable hypothesis, scope, simplest alternative, dependencies and what stays unchanged. |
| Experience | Before and after for students and staff, including incomplete information, accessibility and paths to a person. Link the prepared interaction if one exists. |
| Operating model | Process owner, roles and hand-offs, decision and funding rights, service standards, staffing or skills changes, and shared versus local responsibilities. |
| Human-agent model | Who initiates the work, who decides, and what the agent may read, explain, draft or do. Name permitted inputs, tools, identity, permissions, memory and retention boundaries, approval and escalation, failure and recovery behaviour, evaluation, monitoring, audit and consumption. If no agent is needed, say why. |
| Platform | Required data and knowledge, authoritative systems and owners, freshness and retention, interfaces and dependencies, identity and access, and any enabling technologies. For a Microsoft mapping name the requirement, architectural role, alternative, limitations, commercial dependencies and claim evidence. |
| Economics | Implementation, change and operating costs, including support, platform and AI consumption; cost per transaction, successful outcome and AI-assisted outcome where applicable. Record benefit types separately using the fields below. |
| Controls | Data protection, privacy, security, accessibility, responsible AI, consequential decision safeguards, evaluation and monitoring, audit, cost ceilings and an owner for each. State what stops the service or triggers fallback. |
| Evidence | Record the comparator, collection method, required evidence, observed result if any, confidence, remaining uncertainty and evidence references. State what the demo cannot establish. |
| Decision | Scale, refine, stop, replace or remain in discovery. Record the rationale, required sign-offs, hard gates, next review and what would change the decision. |
| Next hill | Name the reusable capability, who would own it, and which subsequent problem it could help address if the evidence supports continuing. |

Use the same ID on relevant measures, evidence references and dependency records. A reader should be able to follow **institutional outcome → problem → journey → process → operating model → agent (if any) → data → capability → enabling technology (if any) → cost → measure → evidence**. Link to a shared pattern or source instead of duplicating its details.

## Value and economics

The showcase does not assign monetary estimates, rates or budgets to hills. Use only round amounts such as **$1, $10, $100 and $1,000**, explicitly marked as illustrations and kept separate from decisions. For example, suppose a one-off setup is $1,000 and running a batch is $100. If 10 of 100 attempts succeed, the running cost is $1 per attempt or $10 per success, excluding setup. This example does not price any service or option.

For an institution collecting real evidence:

- For each cost, record the category, owner, currency, period, quantity, unit rate, low and high assumptions, and an observed amount only where evidenced. Split one-off implementation and change from recurring platform, AI, support and ongoing operations. For consumption, name the billable unit, volume assumptions, budget and who responds to a breach.
- Use the same cohort and window for costs and denominators. Show the unit and denominator, including failed attempts in the cost numerator; compare both cost per transaction and cost per successful outcome. Report AI cost separately, or record that the alternative uses no AI. Leave a ratio unestablished when the denominator or cost is unknown.
- Classify benefits as cashable, avoided cost, capacity released, service or quality improvement, risk reduction, or strategic capability created. Record the owner, period, baseline, expected range, observed change and confidence. Do not book released capacity as cash without an evidenced removal or redeployment mechanism and financial approval. Do not use a favourable cost or value score to override a failed control.

## Evidence and quality gates

Distinguish a **confirmed fact** (authoritative source), **illustrative design** (a proposed way of working), **assumption** (unvalidated input or dependency), **synthetic data** (invented for a demo), **hypothesis** (a testable prediction) and **demonstrated result** (an observation with an explicit test scope). A result from a prepared run is not an institutional result. Record the source, scope, date, limitations and confidence with each material claim. Use the [source register](source-register.md) and [Microsoft evidence workflow](../prd/prd05-mcp-ms-learn.md) for product, configuration, availability and licensing claims.

Before calling a hill complete, work through the governing brief's quality gates and the [adoption decision guide](agentic-patterns.md#decision-guide-for-adoption-at-scale). A clear hypothesis can justify discovery; it does not justify a pilot. Keep missing operating, economic, control or outcome evidence visible and do not recommend scaling without it.
