# Candidate use cases across the student lifecycle

Read the [repeatable architecture patterns and decision guide](agentic-patterns.md) first. These ten candidates follow the [Pine View journey map](../src/journey-map.ts). They are hypotheses for discovery, not evidence that these problems occur in a real university. All baselines and targets are unestablished. Compare with the named simpler option on representative tasks before choosing a build path. Involve learner and accessibility representatives, agree outcome and guardrail thresholds before a pilot, and retain an accessible human route.

A Microsoft capability mapping is required for every case study: name the relevant service, explain its role and state what stays in university systems or with people. A prepared example illustrates the experience with local rules or example data; it does not implement the proposed agent. Concept-only stages have no prepared demo.

## Discover and consider

- **Problem:** Prospective learners comparing study options may struggle to find comparable requirements, study modes and programme descriptions, leaving them unsure what to explore next. Validate this with task walkthroughs and adviser queries.
- **Stakeholders:** Prospective learners, recruitment advisers and programme content owners. The recruitment service owner decides; consult accessibility and content leads.
- **Success:** More learners correctly identify suitable options and a next step, with no increase in mistaken eligibility expectations. Establish a baseline with the current catalogue and supported discovery tasks.
- **Technology-neutral check:** Clearer programme descriptions or an adviser session could address this need.
- **Candidate and comparator:** Compare cited programme guidance with an improved catalogue filter and comparison page. Use [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance): read public, current programme content and optional session preferences, then show relevant options with sources. Do not retain a prospect profile or make eligibility promises; advisers handle those questions.
- **Decision:** Prototype only if research shows that comparison remains difficult after improving the catalogue. Test correct matches, unsupported admissions claims and whether learners find the adviser route. If filters meet the goal, keep them. **Prepared example:** [Student Guide](../src/features/StudentGuide.tsx).
- **Microsoft capability mapping:** [Microsoft Foundry and Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/how-to/foundry-iq-connect) map to the agent and its knowledge base for cited programme guidance. Use only the published catalogue; keep applicant records and admissions decisions outside the knowledge base.

## Apply

- **Problem:** Applicants may be unsure which requirements have been received and what still needs their attention, contributing to repeat enquiries or avoidable rework. Verify against applicant interviews and enquiry reasons.
- **Stakeholders:** Applicants, admissions advisers, the application records owner and the privacy lead. The admissions service owner decides.
- **Success:** More applicants correctly identify their outstanding next step, with no cross-applicant disclosure or false indication that a requirement is missing. Measure against task results using the current status view.
- **Technology-neutral check:** Clearer labels and requirement descriptions could solve the problem.
- **Candidate and comparator:** Compare a contextual explanation with a revised status page and fixed next-step links. Use [authorised status explanation](agentic-patterns.md#authorised-status-explanation): read only the signed-in applicant's permitted status and current requirement rules; show confirmed facts and a timestamp. Do not submit materials or decide eligibility. Admissions staff handle disputed or ambiguous records.
- **Decision:** Defer if record ownership, authorisation or freshness cannot be demonstrated. Require correct behaviour on incomplete and delayed records before a pilot. **Prepared example:** [Applicant Navigator](../src/features/ApplicantNavigator.tsx).
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to applicant sign-in. The application service still owns record-level access and official status; fixed rules determine the next step.

## Assess and offer

- **Problem:** Admissions reviewers may spend time finding the applicable policy and compiling evidence, while applicants wait for a decision. Confirm with staff workflow observation and case sampling, separating preparation from the actual decision.
- **Stakeholders:** Applicants, admissions reviewers, policy and records owners. The admissions service owner decides; consult privacy and admissions governance.
- **Success:** Reduce median staff preparation time without increasing policy mismatches, missing evidence or review rework. Time a comparable sample of cases in the current process.
- **Technology-neutral check:** A standard case pack and clearer policy index could reduce preparation effort.
- **Candidate and comparator:** Compare a sourced draft case summary with a structured manual evidence checklist. Use [human-reviewed workflow](agentic-patterns.md#human-reviewed-workflow) supported by [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance): authorised staff see evidence from their assigned case, applicable policy versions and gaps. Reviewers independently assess eligibility and make offers; the draft does not rank applicants, recommend outcomes or send messages.
- **Decision:** Revise or stop if reviewers cannot reliably detect stale policy, missing evidence or draft errors, or if checking the draft erases the time saved. **Prepared example:** staff-review route in the [Applicant Navigator](../src/features/ApplicantNavigator.tsx).
- **Microsoft capability mapping:** [Copilot Studio on the Microsoft Copilot harness](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop) maps to the staff review gate. [Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) maps to approved Microsoft 365 work context for reviewers, not to the applicant record. Only admissions staff assess eligibility and issue offers.

## Accept and enrol

- **Problem:** Offer holders may be unsure which steps they must complete and in what order, causing delays or missed requirements. Validate this with enrolment support enquiries and walkthroughs for different offer types.
- **Stakeholders:** Offer holders, admissions, registry and the owners of each enrolment step. The enrolment service owner decides; consult accessibility and privacy leads.
- **Success:** More offer holders correctly sequence their next actions without an increase in skipped requirements. Establish the baseline with the current enrolment instructions.
- **Technology-neutral check:** A shared enrolment checklist with clearly named owners could meet the need.
- **Candidate and comparator:** Compare a personalised read-only checklist with a deterministic checklist by offer type. Use [read-only checklist coordination](agentic-patterns.md#read-only-checklist-coordination): authorised offer, enrolment and fee-readiness statuses feed explicit dependencies; each step shows freshness and the authoritative destination. Do not accept offers, change enrolments or collect payment. Staff resolve exceptions and students act in the official service.
- **Decision:** Use the deterministic checklist if it meets the success criterion. Defer cross-service coordination unless it correctly marks incomplete or conflicting statuses as unresolved. **Prepared example:** [Onboarding Checklist](../src/features/OnboardingChecklist.tsx).
- **Microsoft capability mapping:** [Power Automate cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) map to coordinating approved, read-only offer, enrolment and fee-readiness checks. Offer acceptance, payments and record changes stay in the owning systems.

## Onboard and orient

- **Problem:** New students may get inconsistent first-week instructions about access, timetables and orientation, leaving some unprepared. Validate with new-student walkthroughs and the types of issues reported to orientation and service desks.
- **Stakeholders:** New students, orientation staff, accessibility support, timetable and account-access owners. The onboarding service owner decides.
- **Success:** More students correctly identify their next step and confirm first-week readiness, without hiding unresolved prerequisites or reducing access for any group assessed. Baseline the current instructions across representative starting situations.
- **Technology-neutral check:** An accessible welcome schedule and clearer service instructions could reduce confusion.
- **Candidate and comparator:** Compare a consolidated readiness view with a standard accessible checklist. Use [read-only checklist coordination](agentic-patterns.md#read-only-checklist-coordination) with [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance) for approved orientation content: show only permitted timetable and access states, checked against explicit dependencies. Label unknown states; service owners fix access problems. The checklist does not perform institutional identity checks, activate accounts or modify records.
- **Decision:** Pilot only if partial outages leave students with an accurate status and a viable human route, and the simpler checklist does not meet the need. **Prepared example:** [Onboarding Checklist](../src/features/OnboardingChecklist.tsx).
- **Microsoft capability mapping:** [Power Automate cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) map to coordinating timetable and access checks. [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) maps to governed aggregate readiness measures for service teams, not to scoring individual learners.

## Learn and engage

- **Problem:** Students looking for current readings, activities or help may be unsure which course instructions apply, leading to repeated questions or missed preparation. Validate with student task observations and course-team enquiry logs.
- **Stakeholders:** Enrolled students, course coordinators, teaching staff, learning support and course-content stewards. The course coordinator decides within academic policy.
- **Success:** Students locate the current source for a course question more often or in less time, without more misleading answers, inaccessible content or academic integrity incidents. Benchmark against the current course layout.
- **Technology-neutral check:** Better course navigation and a consistent weekly layout could address the friction.
- **Candidate and comparator:** Compare cited course navigation guidance with clearer module pages and a maintained FAQ. Use [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance): use current course materials only within verified course access, and return source links and routine explanations. Teaching staff resolve contradictory instructions and assess work. Do not complete assessed work, reveal restricted materials or change grades.
- **Decision:** Stop or revise if required course isolation cannot be verified or the guidance adds no observable value over the revised layout. **Prepared example:** [Student Workspace](../src/features/StudentWorkspace.tsx).
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited retrieval from approved course materials. Verify source support and course-level access for each learner; teaching staff still resolve conflicting instructions.

## Assess and progress

- **Problem:** Students may find it difficult to distinguish confirmed results from pending reviews and to identify who can advise on progression. Validate through adviser enquiries and walkthroughs with students in different progression situations.
- **Stakeholders:** Students, academic advisers, records and policy owners, and academic governance. The academic progression service owner decides.
- **Success:** More students correctly distinguish confirmed, pending and unknown states and find the appropriate adviser, with no wrong progression or grade statements. Establish a baseline with the current records view.
- **Technology-neutral check:** Improved status wording and adviser guidance are viable interventions.
- **Candidate and comparator:** Compare a read-only explanation with a clearer results view and plain-language policy links. Use [authorised status explanation](agentic-patterns.md#authorised-status-explanation): use the verified student's visible records and versioned policy, flag gaps and refer interpretation of exceptions to advisers. Do not infer grades, forecast outcomes, or calculate or decide progression.
- **Decision:** Defer if official status or policy cannot be reliably distinguished from provisional data; stop the candidate if it misstates consequential facts. **Concept only.**
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to sign-in for a read-only progression view. The records service still enforces student-level access and supplies confirmed or provisional status; sign-in does not verify a grade.

## Support and retain

- **Problem:** Learners may struggle to identify the appropriate support channel or know how to reach it, potentially delaying access. Validate with voluntary feedback and task walkthroughs without collecting sensitive personal histories.
- **Stakeholders:** Learners, accessibility and student support staff, wellbeing service owners and the privacy lead. The student support service owner decides.
- **Success:** More learners can find the appropriate contact for representative requests without more misrouting or disclosure of sensitive information. Baseline against the current directory and use fictional task examples.
- **Technology-neutral check:** A clearer service directory and staffed contact point could address the need.
- **Candidate and comparator:** Compare guidance from the published service directory with an accessible topic-based directory and its urgent-help routes. Use [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance): accept only broad needs, give approved contact details and show direct human routes, including urgent contacts without requiring use of the assistant. Do not collect case histories, profile learners, triage risk or make wellbeing decisions. Support staff handle individual cases.
- **Decision:** Keep the directory if it works as well; stop if guidance delays urgent contact, asks for unnecessary disclosures or routes learners incorrectly on safety-sensitive tasks. **Prepared example:** [Support Navigator](../src/features/SupportNavigator.tsx).
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited guidance from the approved directory. [Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview) maps to a separate, staff-managed case workflow. Keep sensitive cases and urgent help routes outside the directory assistant.

## Graduate

- **Problem:** Students nearing completion may be unclear about the difference between outstanding requirements, confirmed completion and ceremony arrangements. Validate with registry enquiries and learner walkthroughs.
- **Stakeholders:** Completing students, registry, academic records and the graduation events team. The graduation service owner decides; consult the records steward.
- **Success:** More students identify their verified status and next action without more erroneous statements about completion. Compare with the current graduation information and records view.
- **Technology-neutral check:** Separate completion and ceremony communications, with clearer next steps, could address the issue.
- **Candidate and comparator:** Compare a contextual explanation with a clarified status page and standard communications. Use [authorised status explanation](agentic-patterns.md#authorised-status-explanation) with [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance) for published event information. Read only the student's permitted official status and distinguish it from event information; registry confirms completion. No credential award, certification, booking or record change.
- **Decision:** Defer until official completion and event statuses have clear owners and distinct meanings. Stop if the candidate implies event registration is evidence of qualification completion. **Concept only.**
- **Microsoft capability mapping:** [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) maps to sign-in for the private completion view, while [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited guidance from public ceremony information. Registry remains the authority for qualification completion.

## Alumni and lifelong learning

- **Problem:** Alumni returning to study may find it hard to compare short courses or professional learning options, especially where dates and delivery modes differ. Validate through alumni interviews and catalogue tasks.
- **Stakeholders:** Alumni and returning learners, continuing education advisers, catalogue owners and the privacy lead. The continuing education service owner decides.
- **Success:** More people identify a current opportunity matching their stated needs without more outdated suggestions or unwanted follow-up. Baseline with the public course directory.
- **Technology-neutral check:** Updated catalogue filters or adviser appointments could address the problem.
- **Candidate and comparator:** Compare cited suggestions with improved filters for dates, delivery modes and topics. Use [knowledge-grounded guidance](agentic-patterns.md#knowledge-grounded-guidance): use only published offerings and preferences voluntarily provided for the session. Do not infer preferences from student history, retain a profile, enrol anyone or send outreach. Advisers handle suitability or entry requirements.
- **Decision:** Stay with filters unless contextual guidance improves results on realistic questions; stop if the design depends on unauthorised profile reuse or unsolicited contact. **Concept only.**
- **Microsoft capability mapping:** [Foundry IQ](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) maps to cited Pine View catalogue guidance. [Web IQ](https://learn.microsoft.com/en-us/web-iq/) maps to discovery of external learning events from approved public sources. Keep external results distinct from official offerings and do not send alumni profiles or private data.

## Microsoft platform mappings

Read across the ten required mappings to see how Microsoft's platform applies to university work. [Microsoft IQ](https://learn.microsoft.com/en-us/microsoft-iq) describes Work IQ, Fabric IQ, Foundry IQ and Web IQ; each serves a different role. A mapping explains where a capability fits. It does not mean every service belongs in every design or that an agent is always the right solution.

| Capability role | Microsoft enabling technology | Limits to verify |
|---|---|---|
| Approved knowledge for guidance or case preparation | [Foundry IQ knowledge bases](https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq) can return citations; Microsoft documents [connecting a knowledge base to Foundry Agent Service](https://learn.microsoft.com/azure/foundry/agents/how-to/foundry-iq-connect). | Confirm source support, access enforcement, indexing freshness and feature status. Use approved published sources only for public guidance. |
| Staff work context and review | [Work IQ](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/) describes organisational context across Microsoft 365 and connected systems, including Dynamics 365 and Power Platform data. [Copilot Studio's human-in-the-loop guidance](https://learn.microsoft.com/microsoft-copilot-studio/guidance/workflows-human-in-the-loop) describes how a workflow can pause for a person to review it. | Consider this for staff review only where relevant. Check the supported harness and channels, the reviewer's access and what is in the staff context. Workplace content is not a student's official record. |
| Identity, record access and checklist steps | [Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview) handles application sign-in; [Power Automate](https://learn.microsoft.com/en-us/power-automate/overview-cloud) coordinates supported services. | Validate field ownership, freshness and authorised read-only access. The institutional records service remains authoritative. |
| Service case management | [Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/overview) supports staff-managed cases. | Verify licences, configuration and access. Keep sensitive cases separate from the public support directory. |
| Aggregate service and pilot measures | [Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/overview) describes business context through data, semantic models and ontologies. Consider these foundations where existing reporting cannot answer approved planning questions. Microsoft documents a [Fabric IQ connection for Foundry agents](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/fabric-iq) as preview. | Verify preview and capacity constraints; test definitions, measured results, access and disclosure boundaries. Do not use the aggregate data path to score individual learners. |
| Public web context | [Web IQ](https://learn.microsoft.com/en-us/web-iq/) provides public web retrieval, illustrated by the external events branch of the lifelong learning case. | Require approved sources. Keep results separate from official university information and never send learner records or private data. |

These are documentation-based options, not connected services, release recommendations or entitlements. Validate capability status, region, licensing and consumption separately for the actual user population and configuration. See the [source register](source-register.md) and [Microsoft Learn MCP workflow](../prd/prd05-mcp-ms-learn.md).
