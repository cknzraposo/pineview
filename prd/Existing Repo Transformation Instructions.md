# Existing Repository Transformation Instructions

## Purpose

You are working with an **existing repository**.

Read `frontier-university-agent-brief.md` as the governing intent, transformation model, business framework, and quality standard for this project.

Do **not** assume the existing repository is wrong and do **not** rebuild it from scratch.

Your task is to understand what already exists, determine how well it supports the Frontier University transformation thesis, identify gaps, and incrementally evolve the repository toward the intended showcase.

## Operating Principle

**Inspect -> Understand -> Map -> Assess -> Plan -> Improve -> Validate**

Preserve useful existing work. Prefer refactoring and extension over wholesale replacement.

Do not remove existing functionality, scenarios, data, content, styling, or architectural decisions unless you can explain why they conflict with the governing brief or materially prevent the intended transformation experience.

## Step 1 - Inspect the Repository

Before making changes:

1. Inspect the complete repository structure.
2. Read the current README and documentation.
3. Identify the application architecture and frameworks.
4. Identify existing pages, routes, components, services, models, and data structures.
5. Identify existing scenarios and personas.
6. Identify current student and staff journeys.
7. Identify existing Microsoft product and platform mappings.
8. Identify existing agent or AI concepts.
9. Identify value, cost, benefits, or KPI models.
10. Identify governance, security, privacy, responsible AI, and human-in-the-loop concepts.
11. Identify existing fictional or synthetic data.
12. Identify existing citations and external evidence.
13. Identify the design system, visual language, and reusable UI components.
14. Identify technical debt or structural constraints relevant to the transformation.

Do not modify the repository during this step.

## Step 2 - Build a Current-State Map

Map the existing repository against the governing brief.

For each major requirement classify it as:

- **Existing and strong**
- **Existing but needs improvement**
- **Partially implemented**
- **Missing**
- **Conflicting**
- **Unknown**

Assess at minimum:

- Transformation thesis
- Business outcomes
- University baseline
- Student experience
- Staff experience
- Operating model
- Transformation hills
- Agentic operating model
- Human-agent responsibilities
- Data and knowledge
- Integration
- Microsoft capability mapping
- Architecture
- Security
- Privacy
- Responsible AI
- Governance
- Value
- Benefits
- Costs
- AI consumption
- FinOps
- Measurement
- Evidence
- Roadmap
- Executive narrative
- Technical exploration

## Step 3 - Determine the Gap

Do not ask:

> How can I replace this repo with the brief?

Ask:

> What is the smallest set of changes that will move the existing repository materially closer to the intended Frontier University transformation experience?

Classify existing elements as:

### Keep

Elements that already support the target experience.

### Enhance

Elements that are directionally correct but need greater business, operating-model, economic, governance, or technical depth.

### Refactor

Elements whose underlying concept is useful but whose information architecture or implementation prevents reuse or extension.

### Add

Capabilities required by the governing brief that do not currently exist.

### Remove

Only identify something for removal where it materially conflicts with the intended model, duplicates another capability, creates misleading information, or prevents maintainability.

Explain every proposed removal.

## Step 4 - Protect the Business Narrative

A critical objective is to prevent the existing showcase from becoming a Microsoft product catalogue or collection of AI demos.

The primary narrative must become:

**Problem -> Baseline -> Outcome -> Change -> Experience -> Operating Model -> Human-Agent Model -> Platform -> Economics -> Controls -> Evidence -> Decision -> Next Hill**

Products and technologies must support this narrative rather than lead it.

If an existing page begins with technology, determine whether it should instead begin with the institutional problem or outcome while preserving useful technical content through progressive disclosure.

## Step 5 - Introduce the Hill-Climbing Model

Determine how existing scenarios can become **Transformation Hills**.

Do not discard scenarios simply because they were not originally designed this way.

For each suitable existing scenario add or derive:

- Business problem
- Baseline
- Desired outcome
- Transformation hypothesis
- Student or staff experience change
- Operating-model change
- Human responsibility
- Agent responsibility
- Institutional capabilities required
- Microsoft enabling capabilities
- Implementation cost
- Ongoing cost and consumption
- Benefits
- Risks
- Controls
- Evidence
- Scale criteria
- Reusable capabilities created
- Next hill enabled

Show how existing scenarios can become part of a connected institutional transformation rather than independent demonstrations.

## Step 6 - Preserve Traceability

Establish traceability between:

**Institutional Outcome -> Business Problem -> Journey -> Process -> Operating Model -> Agent -> Data -> Capability -> Microsoft Technology -> Cost -> Measure -> Evidence**

Do not introduce Microsoft technology unless it traces back to a requirement.

Do not introduce an agent unless its business responsibility, authority, inputs, controls, accountability, and expected outcome can be described.

## Step 7 - Develop an Incremental Implementation Plan

Before making substantial changes, create a prioritised backlog.

### P0 - Foundation

Changes required to establish the correct transformation model and information architecture.

### P1 - Reference Vertical Slice

Changes required to make one scenario demonstrate the complete model end to end.

Prefer an existing strong scenario as the reference vertical slice. If there is no clearly stronger existing scenario, use **student onboarding**.

### P2 - Cross-Scenario Capabilities

Shared capabilities such as:

- Identity
- Data
- Knowledge
- Integration
- Security
- Agent management
- Governance
- Evaluation
- Observability
- FinOps

### P3 - Portfolio Expansion

Apply the validated model to other student, staff, teaching, research, and institutional scenarios.

### P4 - Experience Refinement

Improve navigation, visualisation, storytelling, accessibility, responsiveness, executive experience, and technical exploration after the underlying model is coherent.

## Step 8 - Work Incrementally

Do not attempt a repository-wide rewrite in one pass.

For each increment:

1. State the problem being addressed.
2. Identify the existing implementation affected.
3. Explain what will be preserved.
4. Implement the smallest coherent improvement.
5. Run available tests and validation.
6. Check for regression.
7. Evaluate against the Frontier University quality gates.
8. Record the change and remaining gaps.
9. Continue to the next highest-value increment.

## Step 9 - Treat Existing Claims Carefully

Existing content is not automatically fact simply because it is already in the repository.

When the repository makes claims about Microsoft products, architecture, licensing, commercial models, limits, security, or agent capabilities:

- Validate material claims against current official Microsoft documentation.
- Prefer Microsoft Learn and official Microsoft sources.
- Do not silently perpetuate outdated claims.
- Clearly distinguish documented capability from illustrative architecture.
- Record sources where appropriate.

Do not invent missing product capabilities or commercial information.

## Step 10 - Protect Fictional Content

This is a hypothetical university transformation showcase.

Clearly distinguish:

- Confirmed Microsoft capability
- Illustrative institutional design
- Transformation hypothesis
- Assumption
- Synthetic data
- Demonstrated result

Do not present fictional university data or modelled benefits as real customer outcomes.

## Decision Rule

Whenever there are multiple implementation choices, prefer the option that:

1. Strengthens the business transformation narrative.
2. Improves student or staff outcome traceability.
3. Creates reusable institutional capability.
4. Preserves useful existing work.
5. Reduces unnecessary complexity.
6. Makes benefits, costs, consumption, and risk more visible.
7. Maintains appropriate human accountability.
8. Creates a stronger foundation for subsequent transformation hills.

## First Deliverable

Before undertaking major implementation work, produce a concise **Repository Assessment and Transformation Plan** containing:

1. What exists
2. What is already strong
3. What should be preserved
4. Key gaps against the Frontier University brief
5. Current scenarios that can become Transformation Hills
6. Recommended reference vertical slice
7. Shared capabilities already present
8. Shared capabilities missing
9. Architecture or information-model changes required
10. Prioritised P0-P4 backlog
11. Major assumptions and risks
12. Recommended first implementation increment

Then begin with the highest-value P0 change unless doing so would risk breaking existing functionality, in which case document the dependency and address it first.

## Definition of Success

Do not measure success by how much code has changed.

Success means the existing repository progressively becomes a clearer demonstration of:

> How an established university can continuously improve its operating model, student and staff experiences, and institutional outcomes through measurable transformation hills, with responsible agentic AI and the Microsoft platform providing enabling capabilities whose value, benefits, costs, risks, and evidence are visible.
