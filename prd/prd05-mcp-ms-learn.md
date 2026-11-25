# Pine View University - Microsoft Learn MCP Instructions

## 1. Purpose

This file defines how developers, coding agents and content-generation agents must use the Microsoft Learn MCP server when building or updating Pine View University demo scenarios.

The objective is to ensure that:

- Microsoft product functionality is grounded in current official Microsoft documentation.
- Education capabilities are mapped to the Microsoft 365 Education portfolio and an Enrollment for Education Solutions (EES) construct.
- Product, licensing and availability claims are not invented or inferred.
- The fictional Pine View experience remains realistic while clearly distinguishing licensed entitlements, add-ons, consumption and implementation dependencies.
- Demo content can be refreshed when Microsoft documentation or education offers change.

This file is an implementation instruction, not formal licensing advice. Microsoft Product Terms, service descriptions, the institution's agreement and an authorised licensing provider remain authoritative for commercial decisions.

## 2. Instruction precedence

When generating a scenario, apply the following order of authority:

1. Current Microsoft Product Terms and contractual documents applicable to the institution.
2. Current Microsoft service descriptions.
3. Current Microsoft Learn product and education documentation retrieved through the Microsoft Learn MCP server.
4. Approved Pine View architecture and scenario PRDs.
5. Synthetic demo assumptions.

If a lower-level source conflicts with a higher-level source, use the higher-level source and record the conflict.

Do not treat Microsoft Q&A, community responses, blogs, search snippets or previous Pine View content as authoritative licensing evidence.

## 3. Mandatory Microsoft Learn MCP use

Use Microsoft Learn MCP whenever a scenario includes or changes any of the following:

- Microsoft product functionality.
- Product availability or release status.
- Education-specific features.
- Licence inclusion, prerequisite or add-on requirements.
- Differences between Microsoft 365 Education A1, A2, A3, A5 or A7.
- Faculty, staff or student edition differences.
- Student Use Benefit.
- Copilot Chat, Microsoft 365 Copilot, Microsoft Copilot Studio, agents or Copilot consumption.
- Microsoft Teams for Education or classroom experiences.
- Microsoft Intune, Windows, Entra, Defender or Purview capabilities.
- Security, compliance, identity or device-management controls.
- Configuration, deployment or administrator steps.
- API, SDK, connector or platform integration behaviour.
- Preview, generally available, deprecated or retired capabilities.

Microsoft Learn MCP is not required for purely fictional narrative elements such as a persona's name, Pine View campus details or synthetic application records. It is required as soon as the narrative makes a claim about what a Microsoft product does or how it is licensed, configured or operated.

## 4. Required EES interpretation

Treat EES as the agreement and enrolment construct through which an eligible education institution licences Microsoft products. Do not describe EES as a product or feature bundle.

For each scenario, distinguish these layers:

| Layer | Required treatment |
|---|---|
| Agreement | Identify EES as the assumed academic licensing construct for Pine View. |
| User classification | Distinguish qualified education users, faculty/staff, students, contractors and other users where relevant. |
| Institution-wide baseline | Identify the selected Education Platform Product or Microsoft 365 Education baseline used for the relevant population. |
| User licence | State the assumed A-tier and whether it is a faculty/staff or student edition. |
| Student Use Benefit | Treat as conditional on qualifying faculty/staff coverage and current Product Terms. Do not assume universal or automatic entitlement. |
| Add-on | Identify capabilities that require a separate user, tenant, capacity or workload add-on. |
| Consumption | Identify usage-based services separately from subscription licensing. |
| Azure services | Treat Azure subscriptions, consumption and Microsoft Azure Consumption Commitment arrangements separately from Microsoft 365 EES licensing. |
| Implementation | Separate entitlement from configuration, adoption, integration and operational readiness. |

## 5. Pine View licensing assumptions

The demo may use the following configurable assumptions, but every product claim must still be validated through Microsoft Learn MCP:

```yaml
institution:
  name: Pine View University
  type: fictional New Zealand higher-education institution
  agreement_construct: EES
  data_classification: synthetic-only

licensing_model:
  allow_mixed_education_tiers: true
  workforce_baselines:
    - Microsoft 365 Education A3
    - Microsoft 365 Education A5
    - Microsoft 365 Education A7
  student_baselines:
    - Microsoft 365 Education A0
    - Microsoft 365 Education A2
    - Microsoft 365 Education A3
    - Microsoft 365 Education A5
    - Microsoft 365 Education A7
  role_based_addons: true
  model_consumption_separately: true
  require_current_source_validation: true
```

Do not hard-code a single licence for all Pine View users. The Microsoft 365 Education portfolio allows different education offers to be aligned to different faculty and student populations. The scenario must explain why each persona requires its assumed capability level.

## 6. Education capability domains

Every Microsoft-enabled scenario must map to at least one education capability domain and one institutional outcome.

| Domain | Typical Pine View outcomes | Microsoft capability families to validate |
|---|---|---|
| Attract and enrol | Better prospect guidance, application completion and admissions processing | Copilot, agents, Dynamics 365 where selected, Power Platform, Azure AI, identity and integration |
| Teach and engage | Course preparation, classroom collaboration, accessibility and personalised support | Teams for Education, Microsoft 365 apps, Copilot Chat, Microsoft 365 Copilot, education AI features |
| Support and retain | Joined-up support, case handling, student communications and early assistance | Teams, Copilot, agents, Power Platform, Dynamics 365 where selected, Fabric and Azure |
| Research and innovate | Secure research collaboration, knowledge discovery and research administration | Microsoft 365, Copilot, Azure, GitHub, Fabric, Purview and security capabilities |
| Operate the institution | Secure productivity, workflow modernisation, workforce enablement and administration | Microsoft 365, Power Platform, Copilot, Intune, Entra, Defender, Purview and Windows |
| Lifelong relationship | Alumni engagement, professional learning and continuing education | Dynamics 365 where selected, Power Platform, Microsoft 365, Azure and data services |
| Trust and safety | Identity, endpoint, information protection, threat protection, audit and governance | Entra, Intune, Defender, Purview and Security Copilot where applicable |
| Platform and value | Data foundations, integration, observability, consumption and value measurement | Azure, Fabric, Power Platform, Copilot administration, cost management and usage assessment |

Product families listed above are candidates, not automatic entitlements under EES or any A-tier.

## 7. Persona-to-licensing decision model

Use the following five personas as the default modelling pattern.

| Persona | Baseline question | AI question | Agent question | EES/licensing decision |
|---|---|---|---|---|
| General staff member | What secure productivity, collaboration, device and identity capabilities are required? | Is included Copilot Chat sufficient? | Does the user only consume published experiences? | Select the lowest education tier that meets baseline, security and operational needs. |
| Copilot user | Does the user obtain measurable value from grounded AI in their everyday work? | Is Microsoft 365 Copilot or an A7 bundle justified? | Will the user invoke agents from their work context? | Compare eligible add-on and A7 pathways using current documentation and customer pricing. |
| Agent builder | Does the person design, test or publish agents and workflows? | Which authoring capability is required? | What tenant, maker, environment and consumption requirements apply? | Validate Copilot Studio, Power Platform and agent entitlements separately from the user's base tier. |
| Agent owner or sponsor | Who owns outcomes, content, risk, lifecycle and funding? | Does the sponsor need Copilot for direct work or only oversight? | Who funds and governs consumption? | Do not assign a licence solely because the person is accountable. Licence according to actual use. |
| AI or agent administrator | What administration, security, compliance and monitoring functions are required? | Which admin experiences are included? | What governance, analytics and capacity controls are needed? | Validate base tier, administrative roles, security/compliance capabilities and any workload-specific licence. |

## 8. Microsoft Learn MCP retrieval workflow

For each Microsoft-backed scenario, follow this sequence.

### Step 1 - Define the claim set

Before retrieval, list the claims the scenario intends to make:

```yaml
scenario: Registry Workflow Assistant
claims:
  - Users can interact with an agent in Microsoft Teams.
  - The agent can use approved institutional knowledge.
  - Access can be controlled using Microsoft identity and governance capabilities.
  - The assumed persona requires specific education and agent licences.
  - Agent use may create consumption costs.
```

### Step 2 - Search Microsoft Learn MCP

Issue focused queries for each claim category. Do not use one broad query as the only evidence.

Recommended query patterns:

```text
Microsoft 365 Education <A-tier> <feature>
Microsoft 365 Education portfolio evolution faculty student A7
Enrollment for Education Solutions EES qualified education users
Microsoft 365 Education Student Use Benefit <product>
Microsoft Copilot education licence prerequisites
Microsoft Copilot Studio licensing consumption
<product> education deployment guide
<product> service description education
<feature> preview generally available release notes
```

### Step 3 - Prefer primary documentation

Prefer results in this order:

1. Product Terms and licensing terms.
2. Microsoft service descriptions.
3. Microsoft 365 Education portfolio and solution guides.
4. Product documentation.
5. Release notes and lifecycle documentation.
6. Training modules.

Exclude Microsoft Q&A and community content from final entitlement or availability decisions unless it only provides navigation to a primary source.

### Step 4 - Extract structured evidence

For every material claim, create an evidence record:

```yaml
claim_id: EDU-COPILOT-001
claim: Copilot Chat is available to this assumed user population.
status: verified | conditional | unresolved | contradicted
source_title: Microsoft 365 Education frequently asked questions
source_url: https://learn.microsoft.com/en-us/training/educator-center/instructor-materials/microsoft-365-education-frequently-asked-questions
source_last_checked: YYYY-MM-DD
applies_to:
  agreement: EES
  audience: faculty-staff | student
  assumed_licence: Microsoft 365 Education A3
conditions:
  - Eligible user and licence assignment
  - Administrator controls and tenant configuration may apply
notes: Do not treat Copilot Chat as equivalent to Microsoft 365 Copilot.
```

### Step 5 - Classify the claim

Use only these classifications:

- **Included** - explicitly documented as included for the stated education licence and audience.
- **Conditional** - included only when prerequisites, agreement coverage, configuration, geography or other conditions are met.
- **Add-on** - requires separate licensing beyond the assumed base tier.
- **Consumption-based** - incurs usage-based charges or capacity consumption.
- **Customer-provided** - depends on another customer-owned system, licence or service.
- **Simulated** - represented in the demo but not connected to a live service.
- **Unverified** - no current authoritative evidence found.
- **Not included** - authoritative evidence indicates the assumed tier does not include it.

### Step 6 - Map to the scenario UI

Each scenario's product detail panel must display:

- Microsoft product or capability.
- Education outcome supported.
- Assumed user/persona.
- Assumed Microsoft 365 Education tier and edition.
- EES relationship.
- Entitlement classification.
- Add-on or consumption requirement.
- Configuration and integration dependencies.
- Product status such as generally available, preview, simulated or conceptual.
- Source title, URL and date checked.

### Step 7 - Apply a build gate

Do not present a product-backed interaction as factual until all material claims are **verified** or **conditional** with their conditions visible.

If evidence remains unresolved:

- Implement the interaction as simulated or conceptual.
- Label it visibly.
- Add the unresolved item to the documentation backlog.
- Do not infer an entitlement from a similar commercial plan.

## 9. Education and EES mapping object

Every scenario descriptor must include this object:

```yaml
education_licensing:
  agreement_construct: EES
  user_population: faculty-staff | student | mixed | external
  user_classification: qualified-education-user | student | contractor | other
  base_offer:
    name: Microsoft 365 Education A3
    edition: faculty-staff | student
    source_url: null
    last_checked: null
  student_use_benefit:
    applicable: false
    status: not-assessed
    qualifying_coverage: null
    source_url: null
  addons: []
  consumption_services: []
  azure_services: []
  entitlement_status: unverified
  commercial_validation_required: true
```

## 10. Scenario content rules

### Product naming

- Use current official names from Microsoft Learn.
- Preserve distinction between Microsoft 365 and Office 365 education offers.
- Preserve distinction between Copilot Chat and Microsoft 365 Copilot.
- Preserve distinction between Microsoft 365 Copilot, Microsoft Copilot Studio, agents and usage-based consumption.
- Do not translate commercial names into invented Pine View package names unless the official product name remains visible.

### Entitlement versus functionality

A product may technically support a capability without the assumed user being licensed to use it. Every scenario must validate both:

1. **Can the product perform the function?**
2. **Is the function included for this audience, tier and agreement assumption?**

### Mixed licensing

Mixed A-tier modelling is permitted, but the demo must:

- Apply decision rules consistently.
- Identify shared-service and tenant-wide dependencies.
- Avoid implying that a high-tier licence assigned to one population extends all entitlements to another population.
- Validate student and faculty/staff editions separately.
- Model operational complexity as well as price.

### Student Use Benefit

Never present Student Use Benefit as automatic. Validate:

- The qualifying faculty/staff product.
- Required institution-wide or user coverage.
- The corresponding student entitlement.
- Current agreement and Product Terms requirements.
- Any activation or assignment requirement.

### A7

Where an A7 scenario is used:

- Retrieve the current Microsoft 365 Education A7 documentation through Microsoft Learn MCP.
- Identify which capabilities are bundled and which remain separate.
- Compare A7 against the relevant A3/A5 plus add-on alternative.
- Do not transpose E7 functionality directly to A7 without an education-specific source.
- State whether the scenario is based on released, preview or upcoming education portfolio documentation.

### Copilot and agents

For Copilot or agent scenarios, separately model:

- User prerequisite licence.
- Copilot or A7 user entitlement.
- Agent authoring entitlement.
- Agent publication or tenant requirements.
- Consumption or Copilot Credits.
- Connectors and data-source licences.
- Governance and administrator capabilities.
- Data access permissions.

## 11. Source freshness

Use these default review periods:

| Claim type | Refresh interval |
|---|---:|
| Education portfolio or A-tier inclusion | 30 days |
| Copilot, agents and consumption | 30 days |
| Preview or roadmap status | 14 days |
| Configuration guidance | 90 days |
| Stable architecture guidance | 180 days |
| Product Terms or agreement interpretation | Validate for every external commercial use |

A scenario fails freshness validation when a required source is older than the defined interval and has not been rechecked through MCP.

## 12. Minimum official source set

Agents should begin with these official sources, then retrieve more specific documentation as required:

- Microsoft 365 Education documentation: https://learn.microsoft.com/en-us/microsoft-365/education/
- Microsoft 365 Education portfolio evolution: https://learn.microsoft.com/en-us/training/educator-center/instructor-materials/microsoft-365-education-portfolio
- Microsoft 365 Education frequently asked questions: https://learn.microsoft.com/en-us/training/educator-center/instructor-materials/microsoft-365-education-frequently-asked-questions
- Microsoft 365 Education licences: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start/all-license
- Microsoft 365 Education service description: https://learn.microsoft.com/en-us/office365/servicedescriptions/office-365-platform-service-description/microsoft-365-education
- Enrollment for Education Solutions: https://learn.microsoft.com/en-us/volume-licensing-central/learning/contracting/enrollment-for-education-solutions
- A3 products and features: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start-standard/standard-products-features
- A5 products and features: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start-advanced/advanced-products-features
- Education add-ons: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start/addons-license
- Copilot add-ons for education: https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-addons/addons-copilot
- Manage Microsoft 365 for Education AI features: https://learn.microsoft.com/en-us/microsoft-365/education/guide/1-reference/manage-microsoft-365-education-ai-features
- Microsoft Copilot licence options: https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-license-options
- Microsoft Copilot requirements: https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-copilot-requirements
- Copilot extensibility cost considerations: https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/cost-considerations
- Microsoft 365 Education usage assessment support: https://learn.microsoft.com/en-us/microsoft-365/education/guide/0-start/microsoft-365-education-usage-assessment-support

Do not assume this list is exhaustive or permanently current.

## 13. Required outputs from the coding agent

When generating or updating a scenario, the agent must create or update:

```text
scenarios/<scenario-id>/scenario.md
scenarios/<scenario-id>/licensing.yaml
scenarios/<scenario-id>/evidence.yaml
data/synthetic/<scenario-id>/
docs/source-register.md
```

### `scenario.md`

Must include the business outcome, persona, transformed experience, human accountability, Microsoft capabilities and visible demo boundaries.

### `licensing.yaml`

Must include the education/EES mapping object and separate subscriptions, add-ons, consumption and Azure services.

### `evidence.yaml`

Must include one record per material Microsoft product or licensing claim.

### `source-register.md`

Must list:

- Source title.
- Official URL.
- Product or claim supported.
- Last checked date.
- Documentation status.
- Scenario dependencies.

## 14. Quality checks

Before accepting a pull request, confirm:

- [ ] Microsoft Learn MCP was used for every Microsoft product claim.
- [ ] Education-specific documentation was preferred over commercial-plan analogy.
- [ ] EES is represented as an agreement construct, not a product.
- [ ] Faculty/staff and student licensing are distinguished.
- [ ] Base licences, add-ons, consumption and Azure are separated.
- [ ] Student Use Benefit is not assumed without evidence.
- [ ] A7 claims are supported by current education-specific documentation.
- [ ] Copilot Chat and Microsoft 365 Copilot are not conflated.
- [ ] Technical functionality and licensing entitlement are both validated.
- [ ] Preview, simulated and conceptual features are labelled.
- [ ] Product and licensing evidence includes source URLs and dates.
- [ ] No real customer or student data is used.
- [ ] Financial results remain illustrative and configurable.
- [ ] Unverified claims do not appear as factual UI copy.

## 15. Example agent instruction

Use the following instruction when asking a coding agent to add a scenario:

> Build the Pine View University scenario described in the scenario PRD. Before implementing any Microsoft product, licensing, security, administration or integration claim, query the Microsoft Learn MCP server and record primary-source evidence. Map the scenario to the Microsoft 365 Education portfolio under an assumed EES construct. Distinguish faculty/staff and student editions, base A-tier entitlements, Student Use Benefit, add-ons, agent/Copilot consumption and Azure services. Do not infer A7 capabilities from E7 or other commercial licensing. If current education-specific evidence is unavailable, label the experience simulated or conceptual and record the claim as unverified. Use only synthetic demo data.

## 16. Definition of done

A scenario is complete only when:

1. Its education outcome and persona are explicit.
2. Every Microsoft capability is supported by current Microsoft Learn MCP evidence.
3. Its EES and education licence assumptions are machine-readable.
4. Included, conditional, add-on, consumption and simulated elements are visibly distinguished.
5. Sources and review dates are recorded.
6. The experience does not imply contract, price, deployment or outcome certainty.
7. The scenario can be revalidated when Microsoft documentation changes.
