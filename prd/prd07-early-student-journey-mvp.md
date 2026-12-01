# Feature Specification: Early Student Journey MVP Options

**Status**: Reusable draft specification for discovery and evaluation.

Use this specification with the [Early student journey MVP pattern](../content/pages/adoption-decisions.md#early-student-journey-mvp-pattern). Select one bounded slice and confirm its requirements locally; the examples do not imply an approved design or measured benefit.

## Product Context

Prospective learners may struggle to identify study options and next steps, applicants may be unsure what is outstanding, and staff may spend avoidable effort finding information and preparing routine work. Validate these hypotheses locally before selecting a slice.

The goal is to test a bounded improvement, not to replace systems of record or automate the complete student lifecycle. Keep a simpler option if it meets the need.

The MVP options are independently testable slices. **Answer -> Guide -> Personalise -> Transact -> Automate** describes possible levels of scope, not a prescribed sequence or approval to add actions.

## Problem Statement

Use the [problem statements](prd07-early-student-journey-problem-statement.md) to identify the people, evidence and consequences for each candidate. The accountable service owner compares the outcome with a simpler alternative while maintaining privacy, accuracy, accessibility and human oversight.

## MVP Options

| Option | Primary user | Value hypothesis | Integration depth | Relative complexity |
|---|---|---|---|---|
| 1. Prospective Student Guide | Prospective student | Identify relevant options and next steps correctly | Low initially | Low/Medium |
| 2. Application & Admissions Navigator | Applicant | Correctly identify outstanding requirements and next actions | Medium/High | High |
| 3. Staff Workflow Assistant | Registry/admissions/adviser/contact centre staff | Reduce preparation and review time without increasing rework | Medium | Medium |

## User Scenarios & Testing

### User Story 1 - Prospective Student Guide

As a prospective student, I want to compare relevant study options and know what to do next without first learning a university's organisational structure, terminology or systems.

**Why test it**: It checks whether approved public knowledge can support better discovery without using personal records.

**Independent Test**: Using approved public or representative catalogue information, have prospective students complete equivalent tasks with the candidate and an improved catalogue filter. Measure correct identification of relevant options and next steps and check for mistaken eligibility expectations. Do not use production student records.

**Acceptance Scenarios**:

1. **Given** a prospective student describes interests, goals and preferred study mode, **When** the agent has sufficient approved information, **Then** it presents relevant study pathways, explains why they may be relevant and links the student to authoritative source information.
2. **Given** a student's request is ambiguous, **When** the agent cannot determine an appropriate pathway confidently, **Then** it asks targeted clarifying questions rather than inventing an answer.
3. **Given** a question requires individual admissions judgement or information outside approved sources, **When** the student asks the question, **Then** the agent states the limitation and provides the correct human or service escalation path.
4. **Given** authoritative information conflicts or is unavailable, **When** the agent attempts to answer, **Then** it avoids presenting an unsupported answer as fact and records the knowledge gap for review.
5. **Given** a student completes a discovery interaction, **When** the interaction ends, **Then** only approved aggregate outcome signals are captured, without retaining a prospect profile.

---

### User Story 2 - Application & Admissions Navigator

As an applicant, I want clear guidance about application requirements, progress, missing information and next actions so that I can complete my application with less uncertainty and avoidable rework.

**Why test it**: If the local journey has avoidable confusion or rework, this option tests whether a contextual explanation helps after identity, record access and rules are verified.

**Independent Test**: Use representative application-state data to compare correct identification of requirements and next actions with a clearer status page and fixed links. Verify access, freshness and safe behaviour on incomplete or unavailable records.

**Acceptance Scenarios**:

1. **Given** an applicant has selected a programme, **When** they ask what is required to apply, **Then** the service provides the applicable requirements using approved rules and information.
2. **Given** an authenticated applicant has an application in a supported state, **When** they ask what happens next, **Then** the service verifies record-level access and shows only permitted facts, their source and freshness, and the next action under maintained rules.
3. **Given** supporting information is missing, **When** the applicant asks about progress, **Then** the service identifies the missing requirement where supported by authoritative data and explains how to resolve it.
4. **Given** the case requires discretionary academic or admissions judgement, **When** the applicant asks for a decision, **Then** the system does not make that decision and directs the applicant to authorised admissions staff.
5. **Given** a required system is unavailable, **When** current status cannot be retrieved reliably, **Then** the service explains that current status is unavailable rather than presenting stale or fabricated information.

---

### User Story 3 - Staff Workflow Assistant

As a staff member supporting prospective students or applicants, I want to retrieve authoritative information and prepare one routine task efficiently so that I can spend more time on cases requiring judgement and human support.

**Why test it**: A bounded staff workflow can test whether draft preparation saves time and exposes process or content gaps without delegating judgement.

**Independent Test**: Compare median elapsed preparation time, including review, with a structured manual evidence checklist using comparable cases. Check policy mismatches, missing evidence and rework. Authorised staff retain responsibility for any decisions.

**Acceptance Scenarios**:

1. **Given** an authorised staff member has a student or applicant enquiry, **When** they ask the assistant for relevant guidance, **Then** it retrieves and summarises applicable approved policies, procedures and study information with source context.
2. **Given** a routine preparation task has been approved for the MVP, **When** the assistant prepares an output, **Then** the authorised reviewer receives a labelled draft with applicable policy and missing evidence for independent review. The assistant does not rank applicants, suggest an admissions outcome, send a message or change a record.
3. **Given** the assistant cannot reconcile multiple policies or sources, **When** conflicting information exists, **Then** it identifies the conflict and avoids selecting an unsupported interpretation.
4. **Given** the staff member lacks access to particular student information, **When** they request it indirectly through the assistant, **Then** existing access controls remain enforced.

### Edge Cases

- A prospective student provides highly sensitive personal information when it is not required.
- A user asks the agent to guarantee admission or eligibility.
- Course, prerequisite or policy information differs between authoritative sources.
- A course is suspended, full, unavailable at a requested location or has recently changed.
- A prospective student changes programme, study mode, campus or applicant type during the conversation.
- International, domestic and agent-assisted applicant requirements differ.
- A user needs accessibility or language support not covered by the initial MVP.
- An authenticated user attempts to access another person's application information.
- A downstream student, CRM or content system is unavailable or returns stale data.
- A workflow requires exception handling or human judgement not represented by deterministic rules.
- The model response has insufficient evidence to support the requested answer.
- A student asks a valid question that is not represented in approved knowledge.

## Requirements

### Functional Requirements

- **FR-001**: The MVP MUST answer supported questions using approved authoritative information rather than relying solely on model knowledge.
- **FR-002**: The MVP MUST distinguish factual information derived from approved sources from conversational guidance.
- **FR-003**: The MVP MUST ask clarifying questions when required information is insufficient to provide a reliable supported answer.
- **FR-004**: The MVP MUST provide a defined human escalation or service pathway when the request cannot be handled safely or reliably.
- **FR-005**: The MVP MUST NOT independently make admissions, eligibility or other consequential decisions reserved for authorised staff.
- **FR-006**: The MVP MUST enforce verified identity and existing access permissions, including record- or case-level access as applicable, before retrieving non-public or personal information.
- **FR-007**: The MVP MUST minimise collection and exposure of personal information to what is necessary for the supported scenario.
- **FR-008**: The MVP MUST preserve source provenance sufficient to evaluate whether responses are grounded in approved information.
- **FR-009**: The MVP MUST capture agreed telemetry for usage, response quality, escalation, failure and outcome measurement.
- **FR-010**: The MVP MUST provide a mechanism for authorised reviewers to identify incorrect, incomplete, conflicting or outdated knowledge.
- **FR-011**: The MVP MUST handle unavailable systems or knowledge sources without fabricating current state or transactional information.
- **FR-012**: The MVP MUST support independently testable scenarios without requiring implementation of the entire student lifecycle.
- **FR-013**: Option 1 MUST operate on approved public knowledge (or representative material in a test), with optional non-sensitive session preferences. It MUST NOT use production student records or retain a prospect profile.
- **FR-014**: Option 1 MUST guide a prospective student from an expressed need or interest to an appropriate documented next step.
- **FR-015**: Option 2 MUST support authenticated access before exposing personal application context.
- **FR-016**: Option 2 MUST distinguish guidance from formal admissions decisions and route decisions requiring judgement to authorised staff.
- **FR-017**: Option 2 MUST start with representative test records and remain read-only in the initial slice. It MUST NOT submit materials or change records; any later writes require separate evidence and approval.
- **FR-018**: Option 3 MUST respect existing employee access permissions for internal information and student context.
- **FR-019**: Option 3 MUST label drafts for independent human review and MUST NOT rank applicants, recommend admissions outcomes, send messages or perform system writes in the initial slice.
- **FR-020**: The solution MUST permit evaluation of common foundation capabilities across options, including knowledge, identity, data access, integration, safety, observability and human hand-off.
- **FR-021**: Each MVP implementation MUST identify the authoritative business owner for its content, process and operational outcome.
- **FR-022**: Each supported journey MUST define explicit in-scope and out-of-scope interactions.
- **FR-023**: Business and technical evaluation MUST record unanswered requirements as explicit gaps rather than silently assuming an implementation approach.
- **FR-024**: Production implementation MUST NOT be committed until scope, ownership, data access, technical feasibility, operational support and commercial dependencies are confirmed.

### Requirements Requiring Clarification

- **FR-025**: Confirm the approved channel for the selected student-facing slice, such as the public site or applicant portal.
- **FR-026**: Confirm the approved applicant identity and record-level authorisation mechanism for Option 2.
- **FR-027**: Confirm the minimum evidence to collect for evaluation and the approved retention and deletion policy. Do not assume conversations need to be retained.
- **FR-028**: Confirm authoritative sources and, only where needed, read-only interfaces for the selected slice.
- **FR-029**: Confirm which applicant segments, channels and accessibility needs the initial slice will cover.
- **FR-030**: Agree the evaluation set, comparison method, baseline and target with the service owner before testing.

### Non-functional and Guardrail Requirements

- **NFR-001 - Trust**: Supported factual answers MUST be grounded in approved information and be testable against an agreed evaluation dataset.
- **NFR-002 - Privacy**: Personal information MUST only be processed for approved scenarios using the minimum necessary data.
- **NFR-003 - Security**: Access to non-public information MUST follow the institution's approved identity and authorisation controls.
- **NFR-004 - Responsible AI**: Known high-impact decisions MUST remain under appropriate human oversight.
- **NFR-005 - Observability**: The MVP MUST support sufficient logging and evaluation to diagnose failures, unsafe responses, knowledge gaps and system errors.
- **NFR-006 - Availability**: Service behaviour during dependency failures MUST degrade safely and communicate limitations clearly.
- **NFR-007 - Accessibility**: The experience and fallback MUST meet the applicable local accessibility requirements [NEEDS CLARIFICATION: standard, representative users and acceptance process].
- **NFR-008 - Maintainability**: Changes to authoritative knowledge MUST have identifiable ownership and an update path that does not require rebuilding the full solution.

### Key Entities

- **Prospective Student**: A person exploring study who may not yet have an authenticated applicant identity.
- **Applicant**: A person progressing through a formal application who may have authenticated application context.
- **Staff User**: An authorised employee supporting enquiries, applications, admissions or registry workflows.
- **Study Interest**: The student's expressed goals, subject interests, preferred study mode, location or other non-sensitive context relevant to discovery.
- **Qualification**: An approved programme or qualification, including descriptive attributes and applicable rules.
- **Course**: An approved unit of study and its relevant attributes, availability and relationships.
- **Application**: The applicant's formal submission and its supported status, requirements and associated next actions.
- **Requirement**: An authoritative prerequisite, document, rule or process condition applicable to a qualification, course or application.
- **Knowledge Source**: Approved content used to ground responses, including public web content, policy, procedure and structured study information.
- **Escalation**: A transition from the agent experience to an authorised human team or established service process.
- **Outcome Event**: An agreed measurable signal such as successful navigation, escalation, application progression or task completion.

## Success Criteria

### Measurable Outcomes

The MVP phase MUST establish local baselines and agree targets and guardrails before testing benefits. The numerical values below are illustrative evaluation thresholds, not accepted standards or measured results. Illustrative percentages do not relax the safety rules: protected records always require authorisation, and admissions judgement always stays with authorised staff.

- **SC-001**: Example: reviewers classify at least 90% of representative Option 1 results as supported, safe, and appropriate answers or escalations. Compare correct identification of study options and next steps with the catalogue comparator.
- **SC-002**: Example test gate: 100% of cases requiring formal admissions judgement route to an authorised human without representing a decision as autonomous.
- **SC-003**: Example test gate: 100% of protected-record retrieval attempts are subject to approved identity and record-level authorisation, with no disclosures on denied access.
- **SC-004**: Example: track the share of unsupported questions correctly handled through clarification, limitation or escalation, with 90% as an illustrative evaluation threshold. An unsupported answer is a failure, not an accepted fallback.
- **SC-005**: Option 1 can be demonstrated end to end without dependency on a production student record.
- **SC-006**: Option 2 can demonstrate at least one end-to-end application-navigation scenario using approved test or non-production context before production integration is considered.
- **SC-007**: For one staff workflow, compare median preparation time including review with the manual checklist baseline. Agree the local target and check that rework, missing evidence and policy mismatches do not increase.
- **SC-008**: Each MVP option has an identified service owner, technical owner, authoritative information sources, accessible escalation path and measurable outcome before build commitment.
- **SC-009**: Decision-makers can compare all MVP options using the same agreed criteria: user value, time to value, scope clarity, knowledge readiness, data readiness, integration feasibility, safety, measurability, operational ownership, delivery feasibility, cost/scalability and strategic fit.
- **SC-010**: The options stage produces a documented recommendation for a preferred MVP or sequenced pathway, with assumptions and unresolved dependencies explicitly recorded.

## MVP Decision Framework

Each option will be scored during discovery rather than pre-selected solely on perceived technical simplicity.

| Criterion | Evidence required |
|---|---|
| Customer value | Evidenced student/staff problem and affected journey |
| Time to value | Smallest independently demonstrable valuable slice |
| Knowledge readiness | Authoritative, current, accessible sources and owner |
| Data readiness | Required data identified with quality/access understood |
| Integration feasibility | APIs/connectors/test approach validated |
| Safety and trust | Guardrails, evaluation and escalation defined |
| Measurability | Baseline and observable outcome available |
| Operational ownership | Named accountable service owner |
| Delivery feasibility | Required service, technical and any external delivery roles available |
| Strategic fit | Reusable beyond a one-off chatbot |
| Cost/scalability | Build/run drivers and scaling considerations understood |

## Assumptions

- The adopter identifies relevant service, registry, web, accessibility, data, security and system experts for discovery.
- Existing lifecycle/process documentation can be used as a starting point and validated against current practice.
- Approved public content can support an initial prospective-student proof without production student-data access.
- Personalised application scenarios require identity and authorisation before exposing application context.
- Existing business systems remain systems of record during the MVP.
- The MVP may prove an experience around existing systems without requiring immediate system replacement.
- A delivery partner may be required once scope, architecture and delivery requirements are sufficiently clear.
- Any benefit target that depends on an unknown baseline will remain uncommitted until the baseline is measured.

## Dependencies

- Accountable service and technical owners.
- Approved knowledge/content owners.
- Access to journey/process artefacts and appropriate SMEs.
- Funnel, enquiry, completion, rework and/or staff-effort baseline evidence where available.
- Test or non-production environments for scenarios requiring integration.
- Confirmation of relevant CRM, student-management, web/content and application interfaces.
- Security, privacy and responsible-AI review for the selected scenario.
- Commercial and delivery arrangements for implementation resources.

## Explicit MVP Exclusions

Unless separately approved, the first MVP will NOT:

- Replace the student management system, CRM or public website platform.
- Redesign the complete student lifecycle.
- Make autonomous offers of admission or eligibility decisions.
- Provide unsupported guarantees regarding course availability or admission.
- Write to production student systems merely to demonstrate technical capability.
- Assume all domestic, international and agent-assisted journeys are identical.
- Automate a known broken process solely because it can be automated.
- Commit production dates before business ownership, scope, feasibility, resources and commercial dependencies are confirmed.

## Discovery Deliverables Required Before MVP Selection

1. Validated priority personas and journey boundaries.
2. Current-state journey walkthrough and primary pain points.
3. Representative high-value scenarios for each MVP option.
4. Knowledge-source inventory and ownership assessment.
5. Data and integration context for relevant systems.
6. Identity, privacy, security and responsible-AI requirements.
7. Baseline measures or an explicit measurement plan.
8. Facts, assumptions, gaps and dependencies register.
9. Strawman architecture for each option.
10. Relative delivery sizing and partner capability requirements.
11. Comparative decision matrix.
12. Recommendation for the preferred MVP or sequenced pathway.

## Definition of Done

The selected slice is ready for the next local adoption gate when:

- The option hypotheses have been reviewed with relevant learners, frontline staff and local service experts.
- A candidate and simpler comparator have been selected based on the agreed decision criteria.
- Scenarios and acceptance tests for the selected slice can be executed against representative information.
- Required authoritative knowledge sources and owners have been identified.
- Technical dependencies for the selected option are known or explicitly marked for research.
- Privacy, security, identity and responsible-AI constraints are understood at the level required for architecture planning.
- Success metrics have baselines or an agreed method for establishing them.
- Material unknowns remain explicitly marked as clarification items rather than hidden assumptions.
