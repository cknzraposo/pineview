# Early Student Journey - Strawman MVP Options

## Purpose

This document describes three independently testable options for study discovery, application navigation and staff workflow support. It supports the [Early student journey MVP pattern](../content/pages/adoption-decisions.md#early-student-journey-mvp-pattern).

These are **working hypotheses**, not approved designs. They are intended to support discovery, comparison and prioritisation before committing to a build.

The options differ in personalisation and integration depth. They can be tested independently or inform a progression; greater autonomy does not imply greater value:

**Answer -> Guide -> Personalise -> Transact -> Automate**

## Options at a glance

| | Option 1: Prospective Student Guide | Option 2: Application & Admissions Navigator | Option 3: Staff Workflow Assistant |
|---|---|---|---|
| **Core problem** | Students struggle to navigate courses, qualifications and pathways | Applicants struggle with requirements, progress and next actions | Staff spend time finding information and manually processing repetitive work |
| **Primary user** | Prospective student | Applicant / prospective student | Registry, admissions, advisers, contact centre |
| **Journey point** | Discover -> Explore -> Decide | Decide -> Apply -> Admission | Across enquiry, application and admissions |
| **Core MVP** | Guidance grounded in approved public course and qualification information | Read-only explanation of application status and requirements | Draft preparation from approved policy and permitted case evidence |
| **Agent role** | Answer, explore needs, guide and recommend next steps | Guide, check, explain status and identify missing steps | Find, summarise, prepare and assist with repetitive tasks |
| **Personalisation** | Low initially | Medium to high | Medium to high |
| **Identity required** | Potentially no for initial MVP | Yes for personalised/status scenarios | Yes, existing staff identity |
| **System integration** | Low | Medium/high | Medium |
| **System writes** | None | None in the initial slice | None in the initial slice |
| **Human hand-off** | Adviser / contact centre | Admissions / Registry | Existing operational owner |
| **Value hypothesis** | Better discovery and 24x7 guidance | Better completion and reduced application friction | Reduced staff handling time and repetitive work |
| **Primary measure** | Correct identification of relevant options and next step | Correct identification of outstanding requirements and next action | Median case preparation time including review, with rework tracked |
| **Relative complexity** | Low/Medium | High | Medium |
| **Strategic value** | Tests student-facing agent experience and knowledge | Tests future end-to-end digital student experience | Tests agentic operational workflow and staff augmentation |

---

## Option 1 - Prospective Student Guide

### Intent

Help a prospective student understand relevant study options and determine what to do next. Compare conversational guidance with improved catalogue filters and programme descriptions.

### Student question

> Which programmes fit what I want to study, and what should I do next?

### Potential MVP scope

- Answer questions using approved public course, qualification and study information.
- Ask targeted questions about interests, goals, preferred study mode and location.
- Help users navigate potentially relevant qualifications and pathways.
- Explain relevant information in plain language.
- Provide links back to authoritative sources.
- Recommend an appropriate next step.
- Escalate uncertain, complex or individual-specific questions to the appropriate human service.
- Capture only approved aggregate outcome signals.

### Initial boundaries

- Use approved public content and only optional, non-sensitive session preferences. Do not retain a prospect profile.
- Avoid production student-data dependency.
- No admissions or eligibility decisions.
- No transactional writes to student systems.
- Avoid presenting recommendations as guarantees of entry or course availability.

### Why start here

This is potentially the lowest-friction way to prove:

- grounded agent responses;
- student conversational experience;
- knowledge quality;
- safety and escalation;
- student engagement; and
- measurable movement towards the next step.

It also establishes foundations that can be reused for more personalised journeys.

### Key questions to validate

- Is the published course and qualification information sufficiently accurate and structured?
- What information is authoritative when sources conflict?
- What recommendations can the agent appropriately provide?
- What scenarios require human advice?
- What outcome can be measured without retaining individual student intent?
- Who owns ongoing knowledge quality?

---

## Option 2 - Application & Admissions Navigator

### Intent

Help an applicant understand requirements, progress, missing information and the next required action. Compare a contextual explanation with a clearer status page and fixed next-step links.

### Applicant question

> I want to apply. What do I need to do, what am I missing and what happens next?

### Potential MVP scope

- Explain application requirements for supported programmes and applicant types.
- Provide relevant checklists and guidance.
- Explain application stages and common status messages.
- Identify missing requirements only where supported by authoritative data; show source and freshness.
- Explain the applicant's next required action.
- Connect progressively to application, CRM or student-management information.
- Escalate exceptions and decisions requiring human judgement.

### Initial boundaries

- Verify applicant identity and record-level access before retrieving personal application information. Read only permitted fields.
- Start with representative test records; any initial integration is read-only. Report stale or unavailable status as unknown and direct the applicant to the responsible team.
- Do not autonomously make admissions decisions.
- Do not modify production student records simply to demonstrate the MVP.
- Keep discretionary and high-impact decisions with authorised admissions staff.

### Why consider it

This may offer the strongest direct student-journey outcome by reducing uncertainty and friction during application.

It can test:

- identity;
- personalisation;
- student context;
- system integration;
- application rules;
- human escalation; and
- the pathway towards an integrated digital student journey.

### Key questions to validate

- What are the highest-volume reasons applicants require assistance?
- Where are the major application drop-off and rework points?
- Which application states are authoritative and explainable?
- What APIs or controlled integration methods are available?
- Which requirements are deterministic versus judgement-based?
- What privacy, consent and identity controls are required?
- Which applicant segment should be supported first?

---

## Option 3 - Staff Workflow Assistant

### Intent

Help registry, admissions, adviser or contact-centre staff prepare one routine task more efficiently. Compare a sourced draft with a structured manual evidence checklist.

### Staff question

> What does this student need, what information applies to this situation and what should I do next?

### Potential MVP scope

- Search approved policies, procedures and study information.
- Summarise information relevant to an enquiry or case.
- Help staff identify applicable requirements and processes.
- Prepare labelled drafts with applicable policy versions and missing evidence for authorised staff review.
- Assist with a selected high-volume manual workflow.
- Identify knowledge gaps and conflicting information.
- Potentially retrieve permitted student context using existing staff access controls.
- Consider controlled actions only after the initial assistive pattern is validated and separately approved.

### Initial boundaries

- Enforce existing employee and case-level permissions.
- Staff retain responsibility for consequential decisions.
- Staff independently review draft outputs. The initial slice does not rank applicants, recommend admissions outcomes, send messages or change records.
- Do not automate poorly understood or unstable processes.
- Select one contained workflow rather than attempting broad staff automation.

### Why consider it

This could provide rapid operational benefit while limiting the risk of exposing an immature experience directly to students.

It can also reveal:

- process complexity;
- knowledge-quality problems;
- manual workarounds;
- integration opportunities;
- permission requirements; and
- where automation could safely follow augmentation.

### Key questions to validate

- Which staff workflow creates the most repetitive effort?
- What is its current volume and handling time?
- Is the process stable and clearly owned?
- What information is required to complete it?
- Which actions are deterministic and which require judgement?
- What would constitute a measurable improvement?

---

## Common foundation

Share source, access, evaluation and hand-off conventions where useful. Not every slice needs a model or the same integration, and each service retains its own permissions and decision authority.

| Foundation | Requirement |
|---|---|
| **Agent and orchestration** | Common approach for reasoning, tools, workflow and escalation |
| **Knowledge** | Authoritative course, qualification, policy and process information |
| **Data** | Governed access to relevant student and operational information |
| **Integration** | Controlled connections to CRM, student management, web and application services |
| **Identity** | Support progression from anonymous user to authenticated applicant to authorised employee |
| **Responsible AI and safety** | Grounding, guardrails, evaluation, privacy and human oversight |
| **Observability** | Usage, failures, quality, latency, escalation and cost telemetry |
| **Measurement** | Conversion, completion, service effort and other agreed business outcomes |
| **Human hand-off** | Clear transition to advisers, Registry, admissions or other service teams |
| **Ownership** | Named business, content, process and technical owners |

## Potential progression

Treat these as levels of scope, not mandatory stages. Begin at the least capable level that meets the evidenced need.

### Stage 1 - Answer and Guide

Start with trusted information and a prospective-student experience.

**Proves:** knowledge, grounding, conversation, safety and escalation.

### Stage 2 - Personalise and Navigate

Introduce authenticated context and selected application-system information.

**Proves:** identity, personalisation, integration and application guidance.

### Stage 3 - Transact and Assist

Consider separately approved workflow actions after evidence of value, tested permissions and effective oversight. Enrolment or onboarding would be separately scoped extensions.

**Proves:** orchestration, workflow execution, operational controls and measurable productivity.

### Stage 4 - Automate selectively

Automate clearly understood, low-risk actions where evidence supports doing so.

**Proves:** safe transition from assistance to controlled agentic execution.

## Strawman recommendation

The initial hypothesis is to evaluate **Option 1 as the lowest-friction student-facing proving ground**, while identifying **one tightly bounded Option 3 staff workflow** that could demonstrate measurable operational value.

Option 2 should be treated as a strategically important progression, but its feasibility depends more heavily on identity, data access, application rules, integration readiness and operational ownership.

This is a hypothesis to validate through discovery, not a delivery decision. Keep the simpler comparator if it meets the need; choose another slice or stop if the local evidence points elsewhere.

## How the options should be evaluated

| Criterion | Core question |
|---|---|
| Customer value | Does this solve a meaningful and evidenced problem? |
| Time to value | What is the smallest useful experience we can prove quickly? |
| Knowledge readiness | Is the required information accurate, approved and owned? |
| Data readiness | Is required data available and appropriate to use? |
| Integration feasibility | Can required systems be accessed safely in an MVP? |
| Safety and trust | Can the experience operate with appropriate guardrails and human oversight? |
| Measurability | Can improvement be compared with a baseline? |
| Operational ownership | Is there an accountable service owner for the outcome? |
| Delivery feasibility | Are the required service, technical and any external delivery roles available? |
| Strategic fit | Does the MVP establish something reusable for the broader student journey? |
| Cost and scalability | Are build, run and scale implications understood? |

## Discovery needed to turn the strawman into credible MVP options

1. Select 3-5 representative scenarios for each option.
2. Walk the scenarios end to end with representative learners, staff and relevant service experts.
3. Map the knowledge, data, business rules and systems involved at every step.
4. Separate knowledge-only, read-only and transactional requirements.
5. Identify where human judgement must remain mandatory.
6. Establish available baselines for conversion, drop-off, enquiries, handling time, rework and manual effort.
7. Validate APIs, environments, authentication and technical feasibility.
8. Identify content, business-process and technical owners.
9. Define privacy, security and responsible-AI requirements.
10. Score all options using the same evaluation criteria.
11. Develop a strawman architecture, delivery approach and relative effort for each option.
12. Recommend the preferred MVP starting point and an indicative progression path.

## Decision to reach

The goal of this activity is not simply to decide **which agent to build**.

The decision should be:

> **Which bounded slice, if any, improves the local outcome over a simpler alternative without weakening access, accuracy, accessibility or human oversight?**
