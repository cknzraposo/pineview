# Pine View University AI Licensing and Value Modelling Tool

## Product Requirements Document

**Status:** Strawman PRD  
**Institution:** Pine View University  
**Purpose:** Define an interactive tool for modelling Microsoft 365 Education licensing, AI capability, agent governance, consumption costs, and indicative business value.

## 1. Executive summary

Pine View University needs a practical way to assess how Microsoft 365 Education A3, A5, A7, Microsoft 365 Copilot, Agent 365, and Copilot Credits could be combined for different workforce personas.

The tool must not assume that every user should receive the same licence or that A7 is the automatic destination for every AI user. It must support a persona-based, capability-led, and value-led decision process that distinguishes:

- Baseline productivity, security, compliance, identity, and device-management requirements.
- Everyday AI use through Microsoft 365 Copilot.
- Agent building through Agent Builder, Copilot Studio, and pro-code pathways.
- Institutional agent ownership, administration, security, and governance through Agent 365.
- Advanced or metered AI workloads funded through Copilot Credits.
- Indicative subscription and consumption costs.
- Expected business value, adoption, utilisation, risk reduction, and payback.

The primary output is a set of transparent licensing scenarios that show cost, capability coverage, governance implications, expected value, and key assumptions.

## 2. Problem statement

Pine View University wants to scale AI access and agent governance without treating A7 as a standalone or institution-wide licensing decision. Current decision-making is difficult because fixed user licences, bundled capabilities, role-specific requirements, and consumption-based AI services need to be evaluated together.

A simple price comparison is insufficient. A credible decision must account for:

- Which capabilities each persona requires.
- Which capabilities are already included in the institutional baseline.
- Where Microsoft 365 Copilot creates repeatable everyday value.
- Who requires Agent 365 capabilities because of their relationship to governed agents.
- Which workloads consume Copilot Credits.
- Whether A7 replaces licences or capabilities that would otherwise be purchased separately.
- Expected adoption, time saving, service improvement, risk reduction, and other business value.
- Different deployment sizes and changes over time.

## 3. Product vision

Create an interactive, auditable modelling tool that allows university stakeholders to answer:

> What is the lowest-cost, operationally credible licensing and consumption model that gives each persona the required capability, governance, and expected business value?

The tool should support exploratory modelling rather than produce an automatic procurement recommendation.

## 4. Objectives

The tool must enable users to:

1. Define workforce personas and population sizes.
2. Map personas to required capabilities.
3. Compare A3, A5, A5 plus Copilot, A7, standalone Agent 365 where applicable, and Copilot Credit options.
4. Import or enter indicative pricing without embedding fixed prices in the application.
5. Model licence assignment across mixed cohorts.
6. Estimate usage-based AI consumption and apply spending controls.
7. quantify indicative business value for each persona and scenario.
8. Compare cost, value, net benefit, payback, and capability coverage.
9. Identify under-licensed, over-licensed, and unresolved populations.
10. Record assumptions, exclusions, confidence levels, and decisions.
11. Export a scenario summary suitable for executive, commercial, technical, and governance review.

## 5. Non-goals

The initial product will not:

- Provide a legally binding licensing interpretation.
- Replace a formal quote from Microsoft or an authorised licensing partner.
- Automatically place orders or assign licences.
- Guarantee realised benefits.
- Treat indicative prices as contractual prices.
- Infer exact Copilot Credit use without user-supplied workload assumptions or observed consumption data.
- Assume that every agent consumer requires Agent 365.
- Assume that A7 is always cheaper than A5 plus Copilot.

## 6. Core licensing model

The tool will use the following conceptual layers.

| Layer | Primary purpose | Typical commercial mechanism |
|---|---|---|
| Institutional baseline | Productivity, collaboration, security, compliance, identity, and device management | A3 or A5 user subscription |
| Everyday AI | Work-grounded AI within Microsoft 365 experiences | Microsoft 365 Copilot user subscription, separately or within A7 |
| Agent development | Build and test agents using low-code or pro-code tools | Relevant builder entitlement, platform capacity, and consumption model |
| Governed agent operations | Discover, manage, secure, and govern agents at institutional scale | Agent 365, including where packaged in A7 |
| Advanced AI consumption | Long-running, autonomous, API-based, or otherwise metered AI work | Copilot Credits through prepaid or pay-as-you-go mechanisms |

## 7. Questions the tool must help answer

### 7.1 Capability and commercial questions

1. How do model availability, administration, bundled capabilities, and consumption costs differ across A3, A5, and A7?
2. Which Work IQ-backed experiences are included in licensed Copilot use, and which custom or third-party scenarios create consumption charges?
3. Who requires Agent 365 licensing: administrators, builders, owners, sponsors, users, or another accountable persona?
4. Can a small initial cohort use A7 or Agent 365 while the wider institution remains on A3 or A5 with selective Copilot?
5. What governance or capability gaps remain under a mixed licensing model?
6. What capability does A7 introduce or consolidate compared with Agent Builder, Copilot Studio, and pro-code development pathways?
7. What licensing architecture supports institutional AI access and agent governance without deploying A7 to the whole workforce on day one?
8. How should Cowork and other consumption-based services be modelled alongside fixed user subscriptions?
9. At what population, capability mix, or price point does A7 become preferable to A5 plus separate products?
10. What is the expected business value and payback for each persona and scenario?

### 7.2 Decision quality questions

The tool must make the following visible:

- Which conclusions are driven by price.
- Which conclusions are driven by capability requirements.
- Which conclusions are driven by governance or risk requirements.
- Which conclusions depend on expected adoption or benefit assumptions.
- Which inputs are confirmed, indicative, assumed, or unknown.

## 8. Persona model

The minimum viable product must include five default personas. Users must be able to rename, duplicate, delete, or create additional personas.

### 8.1 General staff

**Primary need:** Secure productivity, collaboration, baseline security, and access to approved AI services.

**Default starting position:** A3 or A5.

**Licensing decision criteria:**

- Does the user need capabilities that require A5 rather than A3?
- Is secure Copilot Chat sufficient for the person's current use cases?
- Does the person have repeatable tasks that require work-grounded Copilot in Microsoft 365 applications?
- Is there sufficient expected adoption and value to justify a Copilot subscription?
- Does the user need any Agent 365 governance function? Normally no.
- Will the user access an approved consumption-based service, and if so, what policy and limit should apply?

**Default rule:** Do not recommend A7 solely because the person uses AI.

### 8.2 Copilot user

**Primary need:** Everyday AI embedded across Microsoft 365 applications, meetings, communications, content, and work context.

**Default starting position:** A3 or A5 plus Microsoft 365 Copilot.

**Licensing decision criteria:**

- Are there repeatable, high-frequency use cases with measurable productivity or quality benefits?
- Does the person need Copilot in Microsoft 365 applications rather than chat-only access?
- Does expected utilisation justify a fixed per-user subscription?
- Would A7 replace A5 plus Copilot and other separately required capabilities?
- Does the combined A7 price provide a better economic or operational result?
- Is advanced AI consumption required in addition to the user subscription?

**Default rule:** Consider A7 only where its wider bundle creates capability or commercial value beyond Copilot alone.

### 8.3 Agent builder

**Primary need:** Design, build, test, and maintain agents through Agent Builder, Copilot Studio, or pro-code pathways.

**Default starting position:** A3 or A5 plus the appropriate Copilot and development entitlements.

**Licensing decision criteria:**

- Which building pathway will the person use?
- Does the development tool require a separate licence, capacity, environment, or consumption mechanism?
- Is the person only building agents, or are they also accountable for ownership or governance?
- Does the person require Agent 365 capabilities to manage or govern agents?
- Will testing or production use consume Copilot Credits?
- What environments, data connectors, controls, and application lifecycle management capabilities are required?

**Default rule:** Agent building alone must not automatically trigger A7. Add A7 or Agent 365 when the person's governance responsibilities or bundle economics justify it.

### 8.4 Agent owner or sponsor

**Primary need:** Accountability for an agent's purpose, risk, funding, lifecycle, business outcomes, and continued operation.

**Default starting position:** Strong candidate for Agent 365 or A7, subject to confirmed licensing rules and scenario requirements.

**Licensing decision criteria:**

- Is the person accountable for agents operating under their identity, ownership, sponsorship, or management?
- Does the role require visibility, lifecycle oversight, policy application, auditability, or risk acceptance?
- Is the role accountable for business value and ongoing funding?
- Does the role require Microsoft 365 Copilot for everyday work?
- Is A7 more efficient than combining separate entitlements?
- How many agents can the owner oversee effectively?
- Which consumption costs must be attributed to the owner, agent, business unit, or service?

**Default rule:** Model the accountable person rather than assigning a licence to each agent.

### 8.5 AI or agent administrator

**Primary need:** Institution-wide discovery, inventory, administration, security, governance, reporting, and control of agents.

**Default starting position:** Strong candidate for Agent 365 or A7.

**Licensing decision criteria:**

- Does the role require institution-wide agent inventory and discovery?
- Does it require policy configuration, governance, monitoring, security, compliance, or audit functions?
- Must the administrator manage Microsoft and third-party agents?
- Does the role also require Copilot, Entra Suite, Intune Suite, or other A7 capabilities?
- Is A7 commercially preferable to the baseline licence plus standalone capabilities?
- Is access administrative only, or will the persona also build, own, sponsor, or consume agents?

**Default rule:** A7 is a natural modelling option but must still be compared with the relevant baseline and standalone alternatives.

## 9. Cross-persona decision rules

The tool must apply transparent decision logic in the following order:

1. **Baseline the person.** Determine whether A3 or A5 is required without considering AI.
2. **Assess everyday AI.** Determine whether Copilot Chat is sufficient or whether Microsoft 365 Copilot is justified by repeatable value.
3. **Assess agent development.** Identify the builder pathway and its separate platform, licence, and consumption implications.
4. **Assess agent accountability.** Determine whether the person is an owner, sponsor, manager, administrator, or another user associated with governed agents.
5. **Assess advanced consumption.** Identify workloads likely to consume Copilot Credits.
6. **Compare bundles.** Determine whether A7 provides a simpler or less expensive combination than separately purchased capabilities.
7. **Test business value.** Compare expected benefits with fixed and variable costs.
8. **Expose uncertainty.** Flag assumptions requiring commercial, technical, or licensing validation.

### 9.1 Core decision prompts

| Decision | Prompt |
|---|---|
| A3 or A5 | What baseline productivity, security, compliance, identity, analytics, communications, and management capabilities does this persona require? |
| Add Copilot | Does the persona have repeatable everyday AI use cases with sufficient adoption and measurable value? |
| Move to A7 | Does the persona require the combined A5, Copilot, Agent 365, identity, endpoint, security, and governance bundle, and is it preferable to separate entitlements? |
| Add Agent 365 | Does the persona require Agent 365 because of their relationship to governed agents or responsibility for institutional agent operations? |
| Add Credits | Does the workload use eligible consumption-based services or advanced agentic work outside the fixed user entitlement? |

## 10. Scenario model

The tool must support named scenarios with independent assumptions. Default scenarios should include:

1. **Small governance cohort:** 5 to 10 A7 or Agent 365 users, wider workforce on A3 or A5, selective Copilot deployment.
2. **Current AI cohort:** A defined Copilot cohort, initially defaulted to 300 users.
3. **Medium scale:** 500 AI-enabled users.
4. **Larger scale:** 1,000 AI-enabled users.
5. **Institution-wide option:** User-specified total with configurable persona distribution.

Users must be able to:

- Change total population and persona distribution.
- Set faculty, staff, contractor, and student populations if required.
- Assign licence combinations by persona.
- Apply different prices by population or commercial tier.
- Compare current state, proposed state, and alternative state.
- Model one-year, three-year, and custom periods.
- Apply annual growth, attrition, price escalation, and phased rollout.
- Save best case, expected case, and conservative case variants.

## 11. Pricing input requirements

No product price should be permanently hard-coded. Indicative pricing must be supplied through fields or an external input file.

### 11.1 Supported input methods

- Manual entry through editable fields.
- CSV import.
- JSON import.
- Optional spreadsheet import in a later release.
- Copy and paste from a structured table.

### 11.2 Minimum pricing fields

| Field | Description |
|---|---|
| Product or SKU | Human-readable product or commercial option |
| SKU identifier | Optional product identifier |
| Population type | Faculty, staff, student, contractor, or general |
| Billing basis | Per user, per month, per year, prepaid capacity, pay-as-you-go, or other |
| Currency | ISO currency code |
| Unit price | Indicative net unit price |
| Term | Monthly, annual, agreement term, or custom |
| Start and end date | Validity period for the price |
| Price level or programme | Relevant commercial programme or tier |
| Minimum quantity | If applicable |
| Included quantity or credits | Included units, credits, or capacity |
| Discount | Percentage or amount |
| Tax treatment | Inclusive, exclusive, or not applicable |
| Source | Quote, list price, partner estimate, internal model, or assumption |
| Confidence | Confirmed, indicative, assumed, or unknown |
| Notes | Conditions, exclusions, and dependencies |

### 11.3 Example CSV schema

```csv
product_name,sku,population_type,billing_basis,currency,unit_price,term,start_date,end_date,price_programme,minimum_quantity,included_credits,discount_percent,tax_treatment,source,confidence,notes
Microsoft 365 Education A3,,faculty,per_user_per_year,NZD,0,annual,,,,0,0,0,exclusive,assumption,unknown,Replace with an indicative or quoted price
Microsoft 365 Education A5,,faculty,per_user_per_year,NZD,0,annual,,,,0,0,0,exclusive,assumption,unknown,Replace with an indicative or quoted price
Microsoft 365 Education A7,,faculty,per_user_per_year,NZD,0,annual,,,,0,0,0,exclusive,assumption,unknown,Replace with an indicative or quoted price
Microsoft 365 Copilot,,faculty,per_user_per_year,NZD,0,annual,,,,0,0,0,exclusive,assumption,unknown,Replace with an indicative or quoted price
Agent 365 standalone,,faculty,per_user_per_year,NZD,0,annual,,,,0,0,0,exclusive,assumption,unknown,Subject to availability and confirmed eligibility
Copilot Credits,,all,per_credit,NZD,0,usage,,,,0,0,0,exclusive,assumption,unknown,Model prepaid and pay-as-you-go separately where relevant
```

## 12. Business value model

The tool must support value modelling at persona, use-case, cohort, and scenario level. It must keep financial value separate from qualitative or risk-based value.

### 12.1 Value categories

- Time saved.
- Rework avoided.
- Faster service delivery.
- Improved response or resolution times.
- Improved research, teaching, learner, or administrative outcomes.
- Increased throughput or capacity.
- Reduced external service or contractor cost.
- Reduced security, compliance, privacy, or operational risk.
- Improved agent inventory, auditability, and governance.
- Reduced duplication of tools or licences.
- Avoided cost through licence consolidation.
- Employee or learner experience improvement.
- Revenue protection or increase, where applicable.

### 12.2 Required value inputs

| Input | Description |
|---|---|
| Eligible users | Users who could benefit from the scenario |
| Adoption rate | Percentage expected to actively use the capability |
| Active usage rate | Frequency or intensity of use among adopters |
| Hours saved per active user | Expected time saving over a selected period |
| Loaded hourly cost | Salary plus relevant employment overheads, or another agreed value rate |
| Realisation factor | Percentage of time saved that converts into productive capacity or financial value |
| Quality value | Optional quantified value of improved quality or reduced rework |
| Service value | Optional quantified value of faster or improved service delivery |
| Risk reduction value | Expected annual value of reduced likelihood or impact |
| Licence consolidation value | Cost avoided by replacing separate products or capabilities |
| One-off implementation cost | Deployment, integration, migration, training, and change costs |
| Ongoing operating cost | Support, governance, administration, and platform costs |
| Confidence level | High, medium, low, or user-defined percentage |

### 12.3 Core calculations

The MVP should calculate:

- **Annual subscription cost** = quantity × annualised unit price.
- **Consumption cost** = expected units or credits × unit price.
- **Implementation cost** = one-off technology + services + change + training costs.
- **Operating cost** = ongoing support + governance + administration costs.
- **Gross quantified value** = productivity value + service value + quality value + risk reduction + consolidation value.
- **Risk-adjusted value** = gross quantified value × confidence or probability factor.
- **Net value** = risk-adjusted value - total cost.
- **Benefit-cost ratio** = risk-adjusted value ÷ total cost.
- **Return on investment** = net value ÷ total cost.
- **Payback period** = total initial investment ÷ expected monthly net benefit.
- **Cost per active user** = total scenario cost ÷ expected active users.
- **Value per active user** = risk-adjusted value ÷ expected active users.

All formulas and input assumptions must be visible to the user.

## 13. Copilot Credit and consumption model

The tool must treat Credits as a consumption mechanism rather than a higher user-licence tier.

Users must be able to:

- Define named workloads or agents.
- Select the consuming service category.
- Enter estimated requests, tasks, runs, or credits per period.
- Enter low, expected, and high consumption assumptions.
- Attribute consumption to a persona, agent, business unit, cost centre, or service.
- Apply shared and per-user spending limits.
- Define alert thresholds.
- Model prepaid and pay-as-you-go funding options.
- Add included credits or capacity where applicable.
- Compare subscription cost and variable consumption cost separately.
- Replace assumptions with observed usage data after a pilot.

### 13.1 Consumption guardrails

The tool should warn when:

- Usage-based billing is included without a budget or limit.
- Consumption is estimated with no workload basis.
- High-value scenarios also have very low confidence.
- A fixed subscription and consumption line appear to duplicate the same entitlement.
- An agent has no accountable owner or funding source.

## 14. Capability requirements and fit scoring

The tool should contain an editable capability catalogue. Example categories include:

- Core productivity applications.
- Collaboration and meetings.
- Analytics and communications.
- Advanced security.
- Compliance and information protection.
- Identity governance and secure access.
- Endpoint privilege, administration, and device-management capabilities.
- Microsoft 365 Copilot.
- Work-grounded AI.
- Agent building.
- Agent inventory and discovery.
- Agent lifecycle management.
- Agent security and governance.
- Third-party agent oversight.
- AI usage and cost management.
- Consumption-based AI services.

For each persona, users must be able to mark a capability as:

- Required.
- Preferred.
- Not required.
- Unknown.

For each licensing option, capability coverage must be recorded as:

- Included.
- Partially included.
- Requires add-on.
- Consumption-based.
- Not included.
- Requires validation.

The tool must not claim definitive capability coverage when the source data is incomplete.

## 15. Recommendation logic

The tool may generate an indicative recommendation, but it must explain the reasoning.

### 15.1 Recommendation states

- **Recommended:** Meets required capabilities and provides the strongest value under current assumptions.
- **Viable alternative:** Meets requirements but has a higher cost, lower value, or more operational complexity.
- **Insufficient:** Does not meet a required capability.
- **Potentially over-licensed:** Includes material capabilities that the persona does not require and has no superior economic result.
- **Requires validation:** Depends on unclear licensing, pricing, eligibility, or technical assumptions.

### 15.2 Selection order

1. Exclude options that fail mandatory capability requirements.
2. Flag unresolved licensing or entitlement dependencies.
3. Calculate total fixed and variable cost.
4. Calculate risk-adjusted business value.
5. Compare net value, benefit-cost ratio, and payback.
6. Assess operational simplicity and governance coverage.
7. Present the lowest-cost viable option and the highest-value viable option.
8. Explain why these may be different.

## 16. User experience requirements

### 16.1 Primary workflow

1. Create or open a model.
2. Select the modelling period and currency.
3. Import or enter indicative pricing.
4. Confirm or modify the five default personas.
5. Enter population sizes and baseline licences.
6. Define capability requirements by persona.
7. Define AI use cases, adoption, and expected value.
8. Define agents and expected credit consumption.
9. Create scenarios and assign licence combinations.
10. Review warnings, unresolved questions, and capability gaps.
11. Compare total cost, value, governance coverage, and payback.
12. Save, duplicate, and export the preferred scenarios.

### 16.2 Interactive controls

The tool must provide:

- Sliders and numeric input fields for population and adoption.
- Dropdowns for licence assignment and confidence.
- Toggles for optional capabilities and add-ons.
- Editable price and consumption fields.
- Scenario duplication.
- Best case, expected case, and conservative case switching.
- Real-time recalculation.
- Filters by persona, business unit, population, and licence.
- Expandable explanations for each decision rule.
- An assumptions panel that remains visible or easily accessible.
- Reset and undo controls.

### 16.3 Visual outputs

At minimum, show:

- Total annual cost by scenario.
- Fixed licence cost versus variable consumption cost.
- Cost by persona and product.
- Expected and risk-adjusted business value.
- Net benefit, ROI, and payback.
- Capability coverage and gaps.
- Licence distribution by persona.
- Consumption range and spending limits.
- Sensitivity to adoption, utilisation, price, and value assumptions.
- A decision summary showing recommended, viable, and unresolved options.

## 17. Export requirements

Users must be able to export:

### 17.1 Executive summary

- Objective.
- Scenarios compared.
- Recommended and alternative options.
- Total cost and expected value.
- Key trade-offs.
- Principal risks and assumptions.
- Decisions required.

### 17.2 Commercial model

- Quantities.
- Unit prices.
- Fixed and variable costs.
- Term and currency.
- Discount and escalation assumptions.
- Source and confidence of each input.

### 17.3 Persona mapping

- Population by persona.
- Capability requirements.
- Assigned licensing combination.
- Decision criteria and rationale.
- Expected adoption and value.

### 17.4 Governance summary

- Agent owners and sponsors.
- Agent administrators.
- Consumption budgets and limits.
- Capability gaps.
- Unresolved licensing or control questions.

Preferred export formats are Markdown, CSV, JSON, and printable PDF. Spreadsheet export is desirable after MVP.

## 18. Data model

The minimum logical entities are:

- Institution model.
- Scenario.
- Persona.
- Population.
- Product or SKU.
- Price record.
- Capability.
- Persona capability requirement.
- Licence capability coverage.
- Licence assignment.
- Use case.
- Business value assumption.
- Agent or workload.
- Consumption assumption.
- Spending policy.
- Cost centre.
- Risk or uncertainty.
- Decision.
- Source or evidence record.

Every calculated result must retain links to its source inputs.

## 19. Functional requirements

### 19.1 Must have

- Five editable personas.
- Mixed A3, A5, Copilot, A7, Agent 365, and Credits modelling.
- Manual price entry and CSV or JSON import.
- Scenario comparison.
- Capability mapping.
- Business value inputs and calculations.
- Copilot Credit consumption modelling.
- Decision rules and warnings.
- Assumption and confidence tracking.
- Markdown and CSV export.
- Local save or application-level persistence.

### 19.2 Should have

- Three-year and phased rollout modelling.
- Sensitivity analysis.
- Best, expected, and conservative cases.
- Formula transparency.
- Role-based views for executive, finance, IT, security, and AI governance stakeholders.
- Ability to ingest observed usage after a pilot.
- Visual scenario comparison.

### 19.3 Could have

- Spreadsheet import and export.
- Price version history.
- Integration with licence inventory data.
- Integration with Microsoft 365 usage reports.
- Integration with Copilot Cost Management data.
- Agent inventory import.
- Automated renewal and price-validity alerts.
- Monte Carlo or probabilistic value modelling.

## 20. Non-functional requirements

- **Transparency:** All formulas, assumptions, and recommendation criteria must be inspectable.
- **Auditability:** Changes to prices, populations, assumptions, and recommendations should be logged.
- **Security:** Sensitive commercial and workforce data must be protected appropriately.
- **Privacy:** The tool should model cohorts rather than named individuals unless explicitly required.
- **Accessibility:** The interface should meet applicable accessibility standards.
- **Performance:** Common model changes should recalculate quickly enough to support live workshops.
- **Portability:** Input and output data must use open, documented schemas.
- **Maintainability:** Products, capabilities, rules, and price inputs must be configurable without code changes.
- **Localisation:** Currency, tax, dates, and number formats must be configurable.

## 21. Validation and warning rules

The tool must warn users when:

- A price is missing, expired, or marked unknown.
- Prices from different terms or currencies are compared without normalisation.
- A7 is selected but no A7-specific or bundled capability is required.
- A user receives both A7 and a separately priced Copilot entitlement without an explicit reason.
- Agent 365 is assigned based only on the number of agents.
- An agent owner or administrator has no governance entitlement in the model.
- Copilot Credits are modelled without spending controls.
- Business value is entered with no adoption or confidence assumption.
- Time savings are valued at 100 per cent without a stated realisation rationale.
- A recommendation depends on a capability or licensing rule marked "requires validation".
- The model omits implementation, change, support, or operating costs.

## 22. MVP acceptance criteria

The MVP will be accepted when a user can:

1. Create a Pine View University model with the five default personas.
2. Import an indicative pricing CSV or enter prices manually.
3. Set populations for 10, 300, 500, and 1,000-user scenarios.
4. Assign A3, A5, Copilot, A7, Agent 365, and Credits by persona.
5. Define required capabilities and see gaps.
6. Enter adoption, time-saving, risk, and other value assumptions.
7. Define at least one consumption-based workload and spending limit.
8. Compare at least three scenarios in real time.
9. See fixed cost, consumption cost, total cost, value, net value, ROI, and payback.
10. See why a scenario is recommended, viable, insufficient, over-licensed, or unresolved.
11. Export a complete Markdown decision summary and CSV cost model.
12. Reopen the saved model with inputs and calculations preserved.

## 23. Example modelling hypotheses

The tool should ship with editable hypotheses, clearly labelled as assumptions rather than recommendations:

### Hypothesis A: Small governance cohort

- 5 to 10 AI or agent administrators, owners, and sponsors receive A7 or Agent 365.
- Wider workforce remains on A3 or A5.
- Microsoft 365 Copilot remains selectively assigned to demonstrated value cohorts.
- Credits are enabled only for approved services with limits and monitoring.

### Hypothesis B: Current Copilot cohort moves to A7

- A defined group of approximately 300 Copilot users is compared across A5 plus Copilot and A7.
- The model includes products or capabilities displaced by A7.
- The result depends on actual institutional pricing and required bundled capability.

### Hypothesis C: Phased scale

- The AI-enabled cohort grows from 300 to 500 and then 1,000 users.
- A7 remains concentrated around personas requiring the full bundle unless economics support broader deployment.
- Consumption budgets grow independently based on workload use rather than licence population alone.

## 24. Key product principles

1. **Persona before product.** Start with the work and accountability of the person.
2. **Capability before price.** Remove options that fail mandatory requirements before comparing cost.
3. **Value before scale.** Expand fixed licences when evidence supports repeatable value.
4. **Govern people and agents deliberately.** Do not infer Agent 365 requirements from agent count alone.
5. **Separate subscription and consumption.** Fixed user entitlements and advanced usage costs must remain visible.
6. **Model bundles honestly.** Credit A7 for capabilities it replaces, but not for unused features.
7. **Make uncertainty explicit.** Indicative results must show assumptions and confidence.
8. **Measure after deployment.** Replace estimates with observed adoption, usage, value, and consumption data.
9. **Avoid false precision.** The model supports decisions but does not replace a validated commercial quote or licensing review.

## 25. Open questions for product discovery

- Which official capability catalogue should be used and how will it be updated?
- Should the MVP include student licensing or focus initially on faculty and staff?
- Which standalone Agent 365 options and eligibility rules should be modelled?
- Which Copilot Credit services require dedicated consumption templates?
- What observed usage data can be imported after a pilot?
- Which business value measures are credible and available at Pine View University?
- Should risk reduction be monetised or displayed separately?
- Which stakeholders can approve pricing, capability, governance, and value assumptions?
- What commercial information must be restricted by role?
- Is local-only storage sufficient for MVP, or is shared scenario collaboration required?

## 26. Proposed delivery phases

### Phase 1: Core interactive modeller

- Persona and population modelling.
- Price entry and CSV or JSON import.
- Capability requirements.
- Licence assignment.
- Fixed and consumption cost calculation.
- Basic value and ROI model.
- Scenario comparison.
- Markdown and CSV export.

### Phase 2: Governance and evidence

- Agent and workload inventory.
- Ownership and funding attribution.
- Spending policies and alerts.
- Assumption evidence and confidence tracking.
- Usage-data import.
- Enhanced reporting.

### Phase 3: Connected planning

- Licence inventory integration.
- Copilot usage and cost-management integration.
- Price and renewal history.
- Shared collaboration and approvals.
- Advanced forecasting and optimisation.

## 27. Definition of success

The product is successful when Pine View University can use it in a cross-functional workshop to reach a shared, evidence-based view of:

- Which personas require A3, A5, Copilot, A7, Agent 365, or Credits.
- Why each assignment is needed.
- How much each credible scenario may cost.
- What business value is expected and how confident stakeholders are in that value.
- Which governance and capability gaps remain.
- What should be piloted before broader commitment.
- What commercial and licensing questions require formal validation.

The final output should support an informed decision without creating the false impression that the model itself constitutes formal licensing or pricing advice.
