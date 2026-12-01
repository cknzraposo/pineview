---
id: student-use-cases
template: pattern-library
eyebrow: Agentic AI Pattern Library
title: Student lifecycle use cases
description: Ten candidates, each with a human need, a simpler alternative and a decision about what to test next.
---

Every Pine View case study maps a university need to Microsoft capabilities and explains the role of each capability. These are design examples, not live integrations: prepared demos use local rules and example data. No baseline, target or benefit has been established. Start with the [architecture walkthroughs](#/pattern-library/patterns) to explore the underlying designs.

Use the [decision guide](#/pattern-library/decision-guide) to evaluate each candidate. Its Early student journey MVP pattern shows how to compare study discovery, application navigation and staff workflow support, then test one slice.

- [Choosing and joining](#choosing-and-joining)
- [Learning and progressing](#learning-and-progressing)
- [Beyond graduation](#beyond-graduation)
- [Microsoft platform mappings](#microsoft-platform-mappings)

## Choosing and joining

### Discover and consider

- **Problem:** Prospective learners may struggle to compare programmes, requirements and study modes. Verify through catalogue tasks and adviser enquiries.
- **Stakeholders:** Prospective learners, recruitment advisers and content owners. The recruitment service owner decides.
- **Success:** More learners identify relevant options and a next step, with no increase in mistaken eligibility expectations. Compare against the current catalogue.
- **Candidate and simpler alternative:** Compare knowledge-grounded guidance with improved catalogue filters. Use only approved public content and optional session preferences. Advisers handle eligibility; do not retain a prospect profile or promise admission.
- **Decision:** Keep the filters if they meet the need. Test that the guidance cites current sources and routes unsupported questions to an adviser. **Prepared example:** [Student Guide](#/demo).
- **Microsoft capability mapping:** [Microsoft Foundry and Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/how-to/foundry-iq-connect) map to the agent and its knowledge base for cited programme guidance. Use only the published catalogue; keep applicant records and admissions decisions outside the knowledge base.

### Apply

- **Problem:** Applicants may be unsure what is outstanding, leading to repeat enquiries or avoidable rework. Verify through applicant interviews and enquiry reasons.
- **Stakeholders:** Applicants, advisers, record owners and the privacy lead. The admissions service owner decides.
- **Success:** More applicants correctly identify their next step, with no cross-applicant disclosure or false missing requirements. Compare against the current status view.
- **Candidate and simpler alternative:** Compare authorised status explanation with clearer status labels and fixed links. Read only the verified applicant's permitted record, showing confirmed facts and a timestamp. Staff handle disputes; do not submit material or decide eligibility.
- **Decision:** Defer if access or freshness cannot be established. Test delayed, incomplete and unauthorised records before a pilot. **Prepared example:** [Application guidance](#/application).
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to applicant sign-in. The application service still owns record-level access and official status; fixed rules determine the next step.

### Assess and offer

- **Problem:** Admissions reviewers may spend too long assembling evidence and applicable policy, extending the wait for applicants. Check staff workflows and separate preparation time from decision time.
- **Stakeholders:** Applicants, reviewers and policy and records owners. The admissions service owner decides with governance input.
- **Success:** Reduce median preparation time without increasing policy mismatches, missing evidence or rework. Time comparable cases under the current process.
- **Candidate and simpler alternative:** Compare a human-reviewed draft summary with a structured manual evidence checklist. Limit staff to assigned cases and cite the applicable policy. Reviewers assess eligibility and make offers; do not rank applicants, recommend outcomes or send messages.
- **Decision:** Revise or stop if reviewers miss errors or reviewing the draft erases the time saved. **Prepared example:** [Staff-review scenario](#/application).
- **Microsoft capability mapping:** [Copilot Studio on the Microsoft Copilot harness](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop) maps to the staff review gate. [Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) maps to approved Microsoft 365 work context for reviewers, not to the applicant record. Only admissions staff assess eligibility and issue offers.

### Accept and enrol

- **Problem:** Offer holders may be unsure which steps to complete and in what order. Check enrolment enquiries and walkthroughs for different offer types.
- **Stakeholders:** Offer holders, admissions, registry and step owners. The enrolment service owner decides.
- **Success:** More offer holders sequence their next actions correctly without more skipped requirements. Compare with current instructions.
- **Candidate and simpler alternative:** Compare read-only checklist coordination with a deterministic checklist by offer type. Show authorised offer, enrolment and fee-readiness statuses and who owns each step. Staff resolve exceptions; students act in the official service. Do not accept offers, change enrolments or collect payment.
- **Decision:** Prefer the basic checklist if it meets the goal. Defer cross-service coordination unless it clearly flags stale or contradictory data. **Prepared example:** [Onboarding checklist](#/onboarding).
- **Microsoft capability mapping:** [Power Automate cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) map to coordinating approved, read-only offer, enrolment and fee-readiness checks. Offer acceptance, payments and record changes stay in the owning systems.

### Onboard and orient

- **Problem:** New students may receive inconsistent instructions about course access, timetables and orientation. Check first-week walkthroughs and service desk issues.
- **Stakeholders:** New students, orientation and accessibility staff, and timetable and account-access owners. The onboarding service owner decides.
- **Success:** More students identify their next step and confirm first-week readiness, without hiding unresolved prerequisites or reducing access for any group assessed. Compare with current instructions.
- **Candidate and simpler alternative:** Compare read-only checklist coordination, with approved orientation guidance, against an accessible standard checklist. Show permitted access and timetable statuses; each service owner resolves its exceptions. Do not activate accounts, perform institutional identity checks or change records.
- **Decision:** Pilot only if a partial outage still leaves an accurate view and a usable human route, and the simpler checklist falls short. **Prepared example:** [Onboarding experience](#/onboarding).
- **Microsoft capability mapping:** [Power Automate cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) map to coordinating timetable and access checks. [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) maps to governed aggregate readiness measures for service teams, not to scoring individual learners.

## Learning and progressing

### Learn and engage

- **Problem:** Students may not know which readings, activities or help instructions apply. Verify through course tasks and enquiry logs.
- **Stakeholders:** Enrolled students, course staff, learning support and content stewards. The course coordinator decides within academic policy.
- **Success:** Students locate current course sources more reliably or quickly, without more misleading answers, inaccessible content or academic integrity incidents. Compare with the current layout.
- **Candidate and simpler alternative:** Compare knowledge-grounded guidance with clearer module pages and a maintained FAQ. Use only current materials within verified course access. Staff resolve conflicts and assess work; do not do assessed work, reveal restricted materials or change grades.
- **Decision:** Stop or revise if course isolation cannot be verified or the guidance adds no value over the revised layout. **Prepared example:** [Student space](#/student).
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited retrieval from approved course materials. Verify source support and course-level access for each learner; teaching staff still resolve conflicting instructions.

### Assess and progress

- **Problem:** Students may struggle to distinguish confirmed results from pending reviews or to find progression advice. Verify with learner walkthroughs and adviser enquiries.
- **Stakeholders:** Students, advisers, records and policy owners, and academic governance. The academic progression service owner decides.
- **Success:** More students distinguish confirmed, pending and unknown states and find the right adviser, with no incorrect grade or progression statements. Compare with the current records view.
- **Candidate and simpler alternative:** Compare authorised status explanation with clearer results pages and policy links. Use the verified student's visible records and current policy; staff interpret exceptions. Do not grade, forecast or decide progression.
- **Decision:** Defer if official and provisional data cannot be distinguished. Stop if the design misstates consequential facts. **Concept only.**
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to sign-in for a read-only progression view. The records service still enforces student-level access and supplies confirmed or provisional status; sign-in does not verify a grade.

### Support and retain

- **Problem:** Learners may struggle to find the appropriate support channel, delaying access. Verify through voluntary feedback and tasks that do not collect personal histories.
- **Stakeholders:** Learners, accessibility and student support staff, wellbeing service owners and the privacy lead. The student support service owner decides.
- **Success:** More learners find the right contact without more misrouting or sensitive disclosures. Compare with the current directory using example requests.
- **Candidate and simpler alternative:** Compare published, knowledge-grounded signposting with an accessible topic-based directory. Put direct and urgent human help routes outside the assistant. Do not collect case histories, profile, triage or make wellbeing decisions; people handle individual cases.
- **Decision:** Keep the directory if it works as well. Stop if guidance delays urgent contact, misroutes safety-sensitive requests or invites unnecessary disclosures. **Prepared example:** [Support options](#/support).
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited guidance from the approved directory. [Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview) maps to a separate, staff-managed case workflow. Keep sensitive cases and urgent help routes outside the directory assistant.

## Beyond graduation

### Graduate

- **Problem:** Students approaching graduation may confuse outstanding requirements, confirmed completion and ceremony arrangements. Verify through registry enquiries and walkthroughs.
- **Stakeholders:** Completing students, registry, academic records and event staff. The graduation service owner decides.
- **Success:** More students identify their verified status and next action without more incorrect completion statements. Compare with current graduation information.
- **Candidate and simpler alternative:** Compare authorised status explanation with separate completion and ceremony communications. Use only the student's permitted official status and published event details. Registry confirms completion; do not award credentials, book events or change records.
- **Decision:** Defer until official completion and event statuses have distinct meanings and owners. Stop if registration is presented as proof of completion. **Concept only.**
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to sign-in for the private completion view, while [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited guidance from public ceremony information. Registry remains the authority for qualification completion.

### Alumni and lifelong learning

- **Problem:** Alumni returning to study may find dates, topics and delivery modes difficult to compare. Verify with interviews and catalogue tasks.
- **Stakeholders:** Alumni, continuing education advisers, catalogue owners and the privacy lead. The continuing education service owner decides.
- **Success:** More people identify a current option matching their stated needs without more outdated suggestions or unwanted follow-up. Compare against the public course directory.
- **Candidate and simpler alternative:** Compare knowledge-grounded guidance with better filters. Use published offerings and voluntarily supplied session preferences. Advisers handle suitability; do not reuse student history, retain profiles, enrol people or send outreach.
- **Decision:** Keep the filters unless guidance improves outcomes on realistic tasks. Stop if it requires unauthorised profile reuse or unsolicited contact. **Concept only.**
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited Pine View catalogue guidance. [Web IQ](https://learn.microsoft.com/en-us/web-iq/) maps to discovery of external learning events from approved public sources. Keep external results distinct from official offerings and do not send alumni profiles or private data.

## Microsoft platform mappings

Microsoft capability mapping is a required part of every case study. Read across the lifecycle to see where each capability fits. Documenting a capability does not mean every service belongs in every design or that an agent is always the right solution.

- **Approved knowledge:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) describes knowledge bases and cited retrieval. Verify supported sources, permissions, freshness and feature status for any Microsoft Foundry design.
- **Staff context and review:** [Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) describes organisational context across Microsoft 365 and connected systems, including Dynamics 365 and Power Platform. [Copilot Studio's human-in-the-loop guidance](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop) describes review gates with the Microsoft Copilot harness. Check the actual staff permissions, harness and channels. Work context is not an authoritative learner record.
- **Identity, record access and coordination:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) handles application sign-in; [Power Automate](https://learn.microsoft.com/en-us/power-automate/overview-cloud) coordinates supported services. Institutional systems remain the sources of truth. Verify record-level access, authorised interfaces and freshness.
- **Service operations:** [Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview) supports case management for staff. Keep sensitive cases separate from public guidance and preserve staff decision authority.
- **Aggregate measures:** [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) describes data context, semantic models and ontologies. Check preview status, definitions, access and disclosure limits. An aggregate data path must not score individual learners.
- **Web context:** [Web IQ](https://learn.microsoft.com/en-us/web-iq/) illustrates approved public-source discovery in the lifelong learning case. External content is not authoritative for university policy, institutional offerings or student records.

These mappings do not establish live integrations or education entitlements. Check feature status, region, licensing and consumption separately for the intended audience.
