# Pine View University - Frontier Experiences and Human-Agent Work PRD

## 1. Purpose
Define the bounded interactive scenario layer showing how work and learner experiences change in a Frontier University.

This PRD consumes the narrative and horizons defined in `Pine_View_Frontier_01_Transformation_Narrative_PRD.md`.

## 2. Product goal
Make Frontier Transformation tangible through a small set of high-quality, connected scenarios rather than a large collection of unrelated demonstrations.

## 3. MVP scenario portfolio
The MVP will implement six transformation scenarios.

### Scenario 1 - Prospective Student Guide
**Domain:** Attract and enrol  
**Persona:** Prospective learner  
**Outcome:** Improve confidence and prospect-to-application conversion.  
**Pattern:** Human + Agent.

User should be able to:
- Describe interests, goals, study mode and constraints.
- Receive grounded programme options.
- Understand why each option fits.
- Inspect authoritative synthetic sources.
- Request adviser hand-off.
- Move from anonymous visitor to known synthetic prospect.

Boundaries:
- No admissions judgement.
- No guaranteed eligibility.
- No live CRM write.

### Scenario 2 - Admissions Navigator
**Domain:** Attract and enrol  
**Persona:** Applicant  
**Outcome:** Reduce uncertainty and avoidable application delay.  
**Pattern:** Human + Agent with personalised context.

User should be able to:
- Sign in as a synthetic applicant.
- View application stage.
- See received and missing requirements.
- Receive an explanation of next action.
- Escalate judgement cases to staff.

Boundaries:
- Read-only synthetic application data for MVP.
- No automated admissions decision.

### Scenario 3 - Connected Student Onboarding
**Domain:** Student success  
**Persona:** New student  
**Outcome:** Improve start-of-study readiness.  
**Pattern:** Agent-enabled process with human escalation.

Show a single checklist spanning:
- Offer acceptance.
- Identity verification.
- Enrolment.
- Fees or funding.
- Timetable.
- Account activation.
- LMS access.
- Orientation.
- Support services.

### Scenario 4 - Academic + Course Design Copilot
**Domain:** Teach and engage  
**Persona:** Academic  
**Outcome:** Expand educator capacity without removing academic accountability.  
**Pattern:** Human + Copilot.

User should be able to:
- Select synthetic course context.
- Summarise course material.
- Draft a learning activity.
- Draft a rubric or formative assessment.
- Inspect grounding sources.
- Accept, revise or reject generated material.

### Scenario 5 - Research Workspace
**Domain:** Research and innovate  
**Persona:** Researcher  
**Outcome:** Reduce time to research insight while preserving governance.  
**Pattern:** Human + Copilot + specialised agent.

Use a fictional climate resilience study.

Demonstrate:
- Knowledge discovery.
- Research summarisation.
- Synthetic data analysis.
- Code assistance.
- Secure external collaboration concept.
- Simulated research compute.
- Grant or publication preparation.

### Scenario 6 - Registry Workflow Assistant
**Domain:** Operate the institution  
**Persona:** Professional staff  
**Outcome:** Reduce manual processing and improve service consistency.  
**Pattern:** Manual -> Assisted -> controlled Automation.

Show:
- Manual policy search and spreadsheet workaround.
- Agent retrieving policy and case context.
- Prepared output for staff review.
- Optional approved low-risk automated step.
- Exception routing.

## 4. Shared interaction model
Every scenario page must include:

### Outcome
Why the university cares.

### User experience
What the persona is trying to accomplish.

### Current state
Pain points, systems and manual effort.

### Frontier experience
Interactive transformed workflow.

### Human + AI pattern
Explicitly label Human + Copilot, Human + Agent or Agent-enabled process.

### Intelligence
Show sources of work context, institutional data and knowledge.

### Trust
Show identity, permissions, privacy, safety and human review.

### Platform
Expandable capability mapping.

### Value
Show baseline measure, target hypothesis and evidence collection plan.

## 5. Student lifecycle context
The six scenarios should be placed within a ten-stage student lifecycle:

1. Discover and consider.
2. Apply.
3. Assess and offer.
4. Accept and enrol.
5. Onboard and orient.
6. Learn and engage.
7. Assess and progress.
8. Support and retain.
9. Graduate.
10. Alumni and lifelong learning.

Only the first six named scenarios require deep interactivity in MVP. Other lifecycle stages can be informative cards with future-scenario placeholders.

## 6. Identity journey
The experience should demonstrate:

```text
Anonymous visitor
 -> known prospect
 -> verified applicant
 -> enrolled student
 -> active student
 -> graduate
 -> alumnus / lifelong learner
```

Only synthetic identities are used.

## 7. Current-to-Frontier comparison
Every scenario should support three views where relevant:

- **Current** - fragmented or manual process.
- **Augmented** - individual or staff member assisted by AI.
- **Frontier** - connected human-agent process with institutional context and governance.

## 8. Synthetic data requirements
Minimum datasets:
- Programmes.
- Courses.
- Programme rules.
- Prospects.
- Applicants.
- Application requirements.
- Enrolments.
- Timetables.
- Course content.
- Policies.
- Registry cases.
- Research documents.
- Research observations.

## 9. Demo control panel
Provide a facilitator mode to:
- Reset data.
- Select persona.
- Select scenario.
- Toggle current/augmented/Frontier.
- Simulate known identity.
- Enable or disable selected AI capabilities.
- Show platform details.
- Show all assumptions.

## 10. Safety requirements
- Ground institutional answers in synthetic approved sources.
- Clearly show when no authoritative answer exists.
- Keep admissions and academic judgement with humans.
- Do not determine student support decisions solely from predictive signals.
- Show human review before consequential simulated actions.
- Log simulated agent actions.

## 11. Non-goals
MVP will not include:
- Live CRM, SIS or LMS integration.
- Real admissions rules.
- Actual application submission.
- Real academic assessment generation for students.
- Real research datasets containing sensitive information.
- Autonomous multi-agent processes.
- All student lifecycle stages as rich applications.

## 12. Acceptance criteria
1. Six scenarios are launchable from the same application.
2. Each scenario shows a business outcome and human + AI operating pattern.
3. At least one scenario demonstrates identity progression.
4. At least one demonstrates Human + Copilot.
5. At least two demonstrate Human + Agent.
6. At least one demonstrates a controlled agent-enabled process.
7. Each scenario exposes intelligence, trust and platform detail.
8. Current and transformed states can be compared.
9. No real institution data is required.
