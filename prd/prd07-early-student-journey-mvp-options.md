# Early Student Journey - MVP Options Definition

## Purpose

Use this discovery guide to produce **2-3 credible MVP options** for a university's early student journey. It supports the [Early student journey MVP pattern](../content/pages/adoption-decisions.md#early-student-journey-mvp-pattern).

The immediate objective is not to commit to a solution or begin implementation. Produce comparable options based on learner or staff outcomes, scope, delivery effort, dependencies, risk, time to value and longer-term fit.

## Executive context

Discovery, application and admissions can span several systems, channels and teams. Use the [problem statements](prd07-early-student-journey-problem-statement.md) to check where information, hand-offs or terminology cause friction locally.

Seek a simpler path from initial interest to the next valid step. Do not automate a process before understanding the people using it, authoritative information, decision rules, constraints and operational ownership. Enrolment and onboarding are possible later extensions, not initial scope.

## Problem statement

Validate whether prospective students struggle to compare programmes or find the next step, whether applicants are unclear about requirements or progress, and whether staff spend avoidable effort finding information or preparing cases. Do not assume that drop-off, repetitive enquiries or workarounds occur. Gather local evidence and mark unmeasured outcomes as gaps.

## Desired business outcomes

The MVP options should demonstrate different credible ways to achieve a common set of outcomes.

### Student outcomes

- Help prospective students quickly understand suitable study options.
- Provide clear guidance across the early student journey.
- Reduce the need for students to understand internal systems, terminology and organisational structure.
- Provide a more consistent web and mobile-friendly experience.
- Improve availability of assistance outside normal service hours.
- Make the next step, current status and required action clearer.

### Operational outcomes

- Reduce avoidable enquiries and repetitive staff activity.
- Support advisers with accurate, consistent and accessible information.
- Reduce manual workarounds around the student management system.
- Improve the speed with which enquiries and applications can progress.
- Retain appropriate human review for complex, sensitive or high-impact decisions.

### Strategic outcomes

- Establish a reusable agent and integration pattern rather than an isolated chatbot.
- Create a pathway from an initial MVP to admissions, onboarding and broader student-lifecycle services.
- Complement existing records, student management, web and data services where relevant; do not assume any particular platform is in use.
- Produce measurable evidence that informs the next investment decision.

## Discovery agenda

1. Select the journey point and a representative task with learners, frontline staff and the responsible service owner.
2. Compare the smallest useful candidate with a simpler content, process or deterministic option. Retain the existing systems of record.
3. Check source ownership, data readiness, access, integration and human decision authority.
4. Observe staff workarounds to find one bounded task worth testing, if there is evidence of avoidable effort.
5. Involve relevant registry, admissions, digital, accessibility, data, privacy, security and system roles. Identify any external delivery expertise only once the gap is clear.
6. Use working sessions to validate assumptions, review results and record decisions and owners.

## Required deliverable

Produce **2-3 credible MVP option packs** the service owner can compare to select a direction for deeper discovery, technical validation and delivery planning.

Each option must be sufficiently developed to answer:

- What specific problem does this option solve?
- Who is the primary user?
- What journey or workflow is in scope?
- What measurable outcome should it improve?
- What would the user experience look like?
- What information, business rules and systems are required?
- What can be demonstrated without production integration?
- What is required for a production-capable MVP?
- What assumptions and exclusions apply?
- What are the main delivery, data, safety and operational risks?
- What decisions and commitments are required from the institution?
- What delivery capability and partner support are required?
- How does the option scale into the broader target state?

## Recommended MVP option set

The following options are working hypotheses. They must be validated through discovery rather than treated as final solution decisions.

### Option 1 - Prospective Student Guide

**Intent:** Provide a conversational entry point that helps prospective students explore qualifications, courses, study modes, entry requirements and next steps before entering the formal application process.

**Primary users:** Prospective students in a locally agreed segment. Assess differing domestic, international and agent-assisted requirements separately rather than assuming a common path.

**Indicative scope:**

- Answer common study and qualification questions using approved public content.
- Ask for optional, non-sensitive session preferences such as study goals, location and mode.
- Present relevant study pathways with clear source attribution and limitations.
- Direct the student to the correct next step or human support channel.
- Capture only approved aggregate outcome signals; do not retain prospect profiles or use production student records.
- Escalate uncertain, complex or sensitive questions rather than inventing an answer.

**Why it is credible:** It can create visible student value while limiting early dependence on transactional integration. It also tests knowledge quality, guardrails, student demand and engagement patterns.

**Simpler comparator and outcome:** Compare with improved catalogue filters and programme descriptions. Measure correct identification of relevant options and next steps, and check for mistaken eligibility expectations or inaccessible routes.

**Key validation questions:**

- Is the approved web and course content sufficiently accurate, current and structured?
- Which recommendations may the service provide, and which require authorised human advice?
- What minimal, approved outcome signals can be collected without retaining individual intent?
- How will course, qualification and policy updates be governed?

### Option 2 - Application and Admissions Navigator

**Intent:** Guide applicants through application and admissions requirements, explain what is needed, reduce avoidable errors and provide clearer status and next-action information.

**Primary users:** People who have selected a likely programme and are preparing, submitting or progressing an application.

**Indicative scope:**

- Explain application requirements according to applicant and programme context.
- Provide a checklist of information or documents required.
- Explain common status messages and next actions.
- Answer questions about process, timeframes and responsibilities using approved content.
- Use representative records first. For personal status, verify sign-in and record-level access and read only permitted fields; show source and freshness. Do not submit materials or change records in the initial slice.
- Escalate exceptions, eligibility decisions and cases requiring judgement to authorised staff.

**Why it is credible:** Where local evidence shows confusion or rework, it could improve completion and reduce repetitive enquiries. It also provides a controlled way to test integration and personalised context.

**Simpler comparator and outcome:** Compare with a clearer status page and fixed next-step links. Measure correct identification of outstanding requirements and next actions; check for false status claims and cross-applicant disclosure.

**Key validation questions:**

- Which application states and data can be safely exposed?
- What identity, consent and privacy controls are required?
- Which decisions are deterministic and rules-based, and which require staff judgement?
- Are suitable APIs available, or would the MVP require a simulated or test-system integration?

### Option 3 - Staff Service and Workflow Assistant

**Intent:** Improve staff productivity by helping advisers and registry staff find information, complete repetitive tasks and manage manual workarounds around existing systems.

**Primary users:** Student advisers, contact-centre staff, admissions staff and Student Registry teams.

**Indicative scope:**

- Search approved policies, procedures, course information and internal guidance.
- Summarise the relevant information for an enquiry or case.
- Assist with repetitive preparation, checking or correspondence tasks.
- Select one routine preparation task for testing. Enforce staff and case access and label drafts, applicable policy and missing evidence for authorised review.
- Do not rank applicants, recommend admissions outcomes, send messages or change records in the initial slice.
- Record feedback and unanswered questions to improve the knowledge base.

**Why it is credible:** It can be more contained than a public student-facing service, provide rapid operational value and surface the process and data issues that must be addressed before wider automation.

**Simpler comparator and outcome:** Compare with a structured manual evidence checklist. Measure median preparation time including review, and check for policy mismatches, missing evidence and rework.

**Key validation questions:**

- Which staff workflow has sufficient volume, stability and business ownership?
- What data can be accessed within existing permissions?
- Which actions can be automated safely, and which require review and approval?
- What baseline measures exist for handling time, rework and service volume?

## Common evaluation criteria

All MVP options should be assessed consistently.

| Criterion | Assessment question |
|---|---|
| Customer value | Does the option solve a meaningful and evidenced student or staff problem? |
| Time to value | Can a useful outcome be demonstrated within the required timeframe? |
| Scope clarity | Are the users, journey boundaries, actions and exclusions clear? |
| Knowledge readiness | Is the required information current, approved, accessible and owned? |
| Data readiness | Are required data, quality, access, privacy and retention conditions understood? |
| Integration feasibility | Are suitable APIs, connectors, test environments or alternative validation approaches available? |
| Safety and trust | Can accuracy, privacy, security, responsible AI and human escalation be demonstrated? |
| Measurability | Is there a baseline and a practical way to measure outcomes? |
| Operational ownership | Are content, process, service and ongoing operations assigned to accountable owners? |
| Delivery feasibility | Are the needed institutional, technical and any external delivery resources available? |
| Strategic fit | Does the option contribute to a reusable architecture and broader student-journey target state? |
| Cost and scalability | Are expected build, run, support and scaling considerations understood? |

## Discovery work required

### 1. Confirm the priority journey and users

- Select the primary persona for the MVP.
- Confirm the start and end points of the journey.
- Identify channel, location, study-mode and applicant-type variations.
- Separate domestic, international, agent-assisted and staff-assisted scenarios where their requirements differ.
- Document the top questions, tasks, failure points and escalation reasons.

### 2. Establish evidence and baselines

Request the best available evidence for:

- Website traffic and search behaviour.
- Funnel and drop-off points.
- Enquiry volumes by reason and channel.
- Application completion, rework and abandonment.
- Service response and handling times.
- Common errors and missing information.
- Manual effort and workaround frequency.
- Current student or staff experience feedback.

Where exact data is unavailable, record the gap and agree a proxy measure rather than presenting assumptions as fact.

### 3. Map the current process

- Review the high-level lifecycle and detailed process maps.
- Conduct a walkthrough of the current prospective-student and application experience.
- Use a test environment or approved test applications where possible.
- Identify hand-offs, queues, decision points, rules, exceptions and manual workarounds.
- Distinguish process complexity that is essential from complexity created by current systems or organisational boundaries.

### 4. Assess knowledge and content readiness

Create an inventory covering:

- Qualifications and courses.
- Curriculum and prerequisite rules.
- Entry and admissions requirements.
- Study modes, campuses and online delivery.
- Fees, dates and application requirements.
- Student-support information.
- Policies, procedures, FAQs and internal guidance.
- Content owners, approval status and update frequency.

Assess whether content is structured, current, authoritative, accessible and suitable for grounding an agent.

### 5. Assess systems and integration

For each relevant system, document:

- System purpose and owner.
- Deployment model and environment availability.
- Data required by the MVP.
- Available APIs, connectors or export methods.
- Authentication and authorisation approach.
- Read-only versus write requirements.
- Test-data and non-production access.
- Performance, support and change constraints.

Assess only the systems the option actually needs, such as a public catalogue or CMS, application service, student records, case-management system or reporting service.

### 6. Define safety, security and governance

- Confirm privacy and data-classification requirements.
- Determine identity and consent requirements for personalised scenarios.
- Define what the agent may answer, recommend, retrieve or action.
- Identify high-impact decisions that must remain with authorised staff.
- Define source attribution, confidence handling and escalation behaviour.
- Establish logging, monitoring, testing, red-team and evaluation requirements.
- Confirm content, model, prompt, integration and service ownership.

### 7. Confirm delivery conditions

- Identify accountable service and technical owners.
- Confirm available SMEs and their decision authority.
- Identify any technical specialist or external delivery capability required.
- Confirm budget, commercial pathway and procurement constraints.
- Confirm target dates, environments and resource availability.
- Separate discovery and prototype activity from production commitments.

## Minimum contents of each option pack

Each option should use the same structure to support comparison.

1. **Option summary** - concise description and recommendation status.
2. **Problem and target users** - the specific need addressed.
3. **Business outcomes** - expected value and measures.
4. **Journey and scenarios** - included and excluded interactions.
5. **Experience concept** - how the student or staff member would use it.
6. **Functional scope** - capabilities included in the MVP.
7. **Architecture view** - channels, agent/orchestration, knowledge, data, integrations and controls.
8. **Knowledge and data requirements** - sources, quality, ownership and gaps.
9. **Integration approach** - live, read-only, simulated or deferred integrations.
10. **Security and responsible AI controls** - identity, privacy, permissions, evaluation and human oversight.
11. **Delivery approach** - discovery, build, test, pilot and evaluation activities.
12. **Roles and ownership** - accountable institutional owners, delivery roles and any external support.
13. **Assumptions, constraints and exclusions** - clearly stated boundaries.
14. **Risks and mitigations** - delivery and operational risks.
15. **Indicative effort and sequence** - relative sizing and dependencies, not unsupported dates.
16. **Success measures** - baseline, target and method of measurement.
17. **Scale pathway** - how the option extends into admissions, onboarding or the broader lifecycle.
18. **Decisions required** - local choices the accountable owner must record before proceeding.

## Required outputs

The work should produce the following deliverables:

- A validated problem statement and agreed MVP design principles.
- A prioritised set of user journeys and use cases.
- A current-state journey and system-context view.
- A knowledge, data and integration readiness assessment.
- A list of confirmed facts, assumptions, gaps and dependencies.
- Two to three comparable MVP option packs.
- A comparative decision matrix with a recommended option or sequence.
- A proposed partner capability profile and engagement approach.
- A discovery-to-MVP delivery plan with gates, owners and dependencies.
- A decision brief for the accountable service owner and relevant governance roles.

## Proposed working sequence

### Phase 1 - Frame and evidence

- Confirm outcomes, personas, journey boundaries and decision criteria.
- Gather process maps, metrics, system information and approved knowledge sources.
- Walk through the current experience and selected staff workflows.
- Produce a consolidated facts, assumptions and gaps register.

### Phase 2 - Shape options

- Define 2-3 option hypotheses.
- Develop experience scenarios and scope boundaries.
- Assess knowledge, data, integration, safety and operational requirements.
- Produce strawman architectures and delivery approaches.

### Phase 3 - Validate

- Review each option with business, Registry, web, data, architecture, security and system owners.
- Test assumptions using content samples, test data and controlled prototypes where useful.
- Refine risks, dependencies, measures and resource requirements.

### Phase 4 - Decide and mobilise

- Compare options using the agreed evaluation criteria.
- Select a preferred MVP or sequenced combination.
- Confirm owner, budget, partner, team and delivery conditions.
- Agree the MVP statement of work, acceptance criteria and governance cadence.

## Local decisions required

Before committing to an MVP build, the accountable service owner should confirm:

- The primary business outcome and user group.
- The preferred journey segment and acceptable exclusions.
- The business owner accountable for the outcome.
- The technical owner accountable for platforms and integration.
- Authoritative content and data owners.
- Access to SMEs, process documentation, test environments and relevant evidence.
- The level of personalisation and system action permitted in the MVP.
- Privacy, security, responsible AI and approval requirements.
- Funding and commercial pathway for partner delivery.
- The target timeframe and the customer resources available to support it.

## Key caveats

- The three options are starting hypotheses, not approved designs.
- No production delivery date should be committed until scope, ownership, technical feasibility, commercial arrangements and customer availability are confirmed.
- A prototype using public or curated content is materially different from a production service using personal data and transactional systems.
- The MVP should not attempt to solve the entire student lifecycle.
- Agent capability will not compensate for unclear ownership, outdated content, inaccessible data or uncontrolled business rules.
- Process redesign should be proportionate. It should not unnecessarily delay the MVP, but known process failure should not be automated without mitigation.
- Benefits must be linked to agreed baselines and observable measures.

## Immediate actions

| Action | Proposed owner | Output |
|---|---|---|
| Define the comparison and discovery questions | Discovery lead | Option framework |
| Confirm service and technical owners | Service sponsor | Accountable roles |
| Provide current journey and workflow documentation | Process owners | Current-state evidence |
| Provide available funnel, drop-off and service metrics | Recruitment, reporting and registry roles | Baseline evidence or documented gaps |
| Confirm controlled access to test the application journey | Application system and data owners | Test approach and guardrails |
| Identify relevant subject-matter experts and learner representatives | Service owner | Discovery participant list |
| Inventory relevant content and data sources | Content and data owners | Knowledge and data readiness register |
| Document systems and integration constraints | Technical owner | System context and integration assessment |
| Develop 2-3 strawman options and architectures | Discovery and technical leads | Comparable MVP option packs |
| Identify delivery-partner capability, if needed | Delivery lead | Partner selection criteria |
| Schedule validation with users and reviewers | Discovery lead | Evidence, decisions and issues |
| Review options and select a direction | Service owner with technical and governance input | Proceed, revise, defer or stop decision |

## Definition of done for the options stage

The options stage is complete when:

- Two to three genuinely different and feasible MVP choices have been documented.
- Every option is tied to a clear user, business problem and measurable outcome.
- Scope, exclusions, assumptions and dependencies are explicit.
- Knowledge, data, integration, security and operational requirements have been assessed.
- Accountable roles and required local decisions are visible.
- Relative effort, risk, time to value and scalability can be compared.
- A preferred option or sequenced pathway can be recommended with evidence.
- No unsupported delivery or benefits commitment is presented as confirmed.
