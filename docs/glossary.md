# New Zealand university sector glossary

This is a reference for collaborators and agents working on Pine View, not visitor-facing copy. It collects terminology that recurs across Aotearoa New Zealand universities, so a contributor can check a term before writing a scenario, a content page or code, and so an agent has one place to verify a definition instead of inventing one.

Institutions are deliberately not named or compared here. Entries are drawn from publicly published definitions (university calendars, glossaries and policy documents, Universities New Zealand, the Tertiary Education Commission and StudyLink) and from [`prd-admission-research.md`](../prd/prd-admission-research.md), which documents the pattern research behind this glossary in full. Where usage differs between institutions, this file states the common pattern and flags the variation; it does not assert a single correct definition. Validate a term with the relevant university before relying on it for a real decision.

**Relationship to the visitor-facing glossaries:** [`content/pages/lifecycle-glossary.md`](../content/pages/lifecycle-glossary.md) (`#/journey-map/glossary` on the live site) is the student-facing subset of section 1: the business events and states from enquiry to graduation, written for a learner comparing their own institution's labels. [`content/pages/sector-glossary.md`](../content/pages/sector-glossary.md) (`#/glossary` on the live site) presents sections 2 to 5 for visitors: governance roles, academic structure, service teams, funding, reporting and system terms. This file remains the fuller contributor reference underneath both, with file-level usage notes the visitor pages do not need. When they overlap, keep their definitions consistent; update all of them if a correction is needed.

## How to use this file

- **Writing a scenario or content page:** check a term here before using it, and use the canonical event or role name rather than inventing a synonym. If a scenario needs an institution-specific label (for example, a specific portal name), treat it as a governed alias of the canonical term, not a replacement for it.
- **Reviewing a pull request:** if new copy uses a term not listed here, check whether it is standard sector usage before merging; propose an addition to this file if it recurs.
- **Agents drafting PRDs, scenarios or content:** read this file first for any admission, enrolment, academic or governance term. Do not invent a definition or assume one university's usage applies sector-wide.

## 1. Learner lifecycle: events and states

This section summarises the canonical events already defined in full, with transition rules and institutional patterns, in [`prd-admission-research.md`](../prd/prd-admission-research.md). Read that file for the complete glossary table, the researcher-derived lifecycle diagram and the eight recurring institutional patterns (A to H). Do not duplicate its detail here; this is a quick-reference index.

| Term | Short definition |
| --- | --- |
| Prospective learner | A person considering study who has not submitted an application. |
| Application | A submitted request for the institution, a qualification, a programme, one or more courses, or an explicit combination, to be assessed. |
| Applicant | A person associated with at least one application. |
| Institution admission | A decision that a person may study at the institution, separate from qualification eligibility. |
| Programme admission | A decision that a person meets entry or selection requirements for a specific qualification or programme. |
| Offer | The institution's formal proposal of a place, with stated scope and any conditions. |
| Offer acceptance | The applicant's recorded acceptance of an offer. Does not necessarily complete enrolment. |
| Programme affiliation | The active relationship between a learner and the qualification their study is intended to count towards. |
| Course selection | A learner's nomination of course or class offerings. A request, not a registration. |
| Course approval | Academic or administrative validation that selected study is permitted (prerequisites, capacity, programme fit). |
| Course registration | The institution's record of an approved learner-to-course-offering relationship. |
| Enrolment completion | The point at which required acceptance, declaration, documentation and confirmation are all in place. |
| Re-enrolment | Renewing programme affiliation and course registrations for a later period, often without a new offer. |
| Deferral | An approved move of an intended start or active study to a later period. |
| Withdrawal | Ending participation after the relevant enrolment point. Distinguish course, programme and institution withdrawal. |
| Progression decision | A determination of whether, and under what conditions, a learner may continue. |
| Programme completion | A determination that the academic and other requirements of the qualification have been met. |
| Conferral or award | The formal act that grants the qualification, separate from the ceremony. |
| Graduation | The ceremony or process recognising a conferred, or conferrable, qualification. |

**Significant complexities to keep in mind** (full detail in `prd-admission-research.md` section 4): admission and enrolment decisions can apply at institution, qualification, programme, paper, course or class level; programme admission does not automatically entitle a learner to particular courses; domestic and international pathways add distinct conditions; "delete", "drop" and "withdraw" can have materially different academic and fee consequences; and regulatory reporting states (see TEC terms below) should never be collapsed into a single "enrolled" flag.

## 2. Academic structure and governance

| Term | Definition |
| --- | --- |
| Council | The university's governing body: a mixture of elected staff, students, graduates and external appointees, chaired by the Chancellor. |
| Chancellor | Elected by and chairs the Council. An independent, non-executive member. |
| Pro-Chancellor | The Chancellor's deputy in governance and ceremonial roles; acts on the Chancellor's behalf when required. |
| Vice-Chancellor (VC) | The university's chief executive, responsible for its academic and administrative affairs, and the employer of all university staff. Also a Council member. |
| Deputy Vice-Chancellor (DVC) | A senior executive reporting to the Vice-Chancellor, often responsible for a portfolio such as Academic, Research or a division. |
| Pro-Vice-Chancellor (PVC) | At some universities, the executive manager and academic leader of a college or division. Usage varies by institution. |
| Provost | A senior, non-teaching management role at some universities, ranking near or alongside the Deputy Vice-Chancellor. Usage varies by institution. |
| Senate | On academic matters, the body Council consults. Membership can include professors, other academic staff and student representatives; it takes advice from specialist and faculty committees. |
| Faculty | An academic section of the university devoted to a particular area of knowledge (for example, Faculty of Science), normally led by a Dean. |
| Dean | The academic and administrative head of a faculty, responsible for its schools, departments and research centres, supported by Associate Deans and operations staff. |
| Division | At some universities, a grouping of faculties or schools above the faculty level. Usage varies by institution; not every university uses this term. |
| School | An academic unit within a faculty or division, often covering one or more related disciplines (for example, a School of Law). |
| Department | A division of a faculty or school centred on a subject or group of related subjects, below school level at some institutions. |
| Professor | The highest academic rank. |
| Associate Professor | The academic rank immediately below full Professor. |
| Professor Emeritus | An honorary title a university may award to a retired professor who held that office immediately before retiring. |
| Academic Head / Head of School or Department | A person appointed to lead a school or department. |
| Registrar | The senior administrative officer responsible for academic records, enrolment and related university administration; may also hold the title Academic Registrar. Reporting lines vary by institution. |
| Alumni | Former students or graduates of the university. |

## 3. Service and administrative functions

These are the organisational units named in Pine View's own scenarios and content (`Registry`, `Student Support`, `Research Services`, course coordination). This section defines them against general sector usage so a contributor can check that a scenario's described work matches real-world practice, and distinguishes the function (who does the work) from the lifecycle events in section 1 (what happens).

| Term | Typical function | Pine View usage |
| --- | --- | --- |
| Registry (Academic Registry) | The administrative unit handling enrolment records, course changes, withdrawals, fees-related processing, transcripts and graduation administration. Often the first point of contact for these requests, sometimes through a student services centre. | `content/pages/registry.md`, `scenarios/staff-service-delivery/scenario.md` and `src/features/RegistryAssistant.tsx` use "Registry" and "Registry officer" for this function: staff who look up policy, assemble case context and resolve course-change and withdrawal requests, with exceptions routed to a person. |
| Admissions | The function assessing applications against institution and programme entry requirements and issuing offers. | Named as a service domain in `prd/prd01-frontier-transformation-narrative.md` ("Admissions navigation") and represented in the Application Navigator (`content/pages/application.md`). |
| Student Support (Student Services) | The function connecting learners to wellbeing, accessibility, financial and other non-academic support, often through a central directory or hub. | `scenarios/student-success/scenario.md` and `content/pages/support.md`. The scenario is explicit that it does not perform welfare assessment; it helps a learner find the right contact. |
| Research Services | The function supporting researchers with funding and ethics guidance, policy currency and specialist referral. | `scenarios/research-services/scenario.md` and `content/pages/research-workspace.md`. |
| Teaching and learning support / course coordination | The function (often a course coordinator, academic or learning-design team) that owns course content, activity design and academic standards for a course. | `scenarios/teaching-and-learning/scenario.md` and `content/pages/teaching.md`. |
| Course coordinator | A person responsible for a specific course's content, assessment and delivery. Distinct from a Head of School, who leads a broader academic unit. | Used in `scenarios/teaching-and-learning/scenario.md`. |

Do not invent a new organisational-unit name for a scenario without checking whether an existing term in this table already covers it, and do not use "Registry" (or any other function name) to describe a lifecycle event that section 1 already names (for example, write "course registration", not "Registry", when describing the event itself).

## 4. Funding, compliance and system terms

| Term | Definition |
| --- | --- |
| EFTS (Equivalent Full-Time Student) | A unit measuring study workload: one EFTS is the workload a full-time student would normally complete in a single academic year (a 12-month period). Course credits or points convert to an EFTS value, and the Tertiary Education Commission confirms EFTS values for funding purposes. |
| NZQA | New Zealand Qualifications Authority: administers the national qualifications framework (see NZQCF) and quality-assures non-university tertiary providers. |
| NZQCF | New Zealand Qualifications and Credentials Framework: the national framework structuring New Zealand qualifications by level (for example, Level 7 is typically a Bachelor's degree, Level 8 an Honours year, Level 9 a Master's degree, Level 10 a Doctorate). |
| TEC | Tertiary Education Commission: the Crown entity responsible for tertiary education funding, including confirming EFTS values and setting reporting requirements such as the SDR. |
| SDR | Single Data Return: the TEC's regulatory reporting mechanism for tertiary enrolment and achievement data. Distinguish contractual enrolment, confirmed learner enrolment, valid domestic enrolment, withdrawal and non-completion; these should not be collapsed into a single "enrolled" status. |
| StudyLink | The government service administering Student Loans and Student Allowances; it relies on EFTS and enrolment-status data reported by institutions. |
| GPA (Grade Point Average) | A single number summarising academic performance, calculated by weighting each grade's point value by the course's credit value, summing, and dividing by total credits. Grade-to-point scales and the credit divisor vary by institution; do not assume one university's scale applies to another. |
| Academic standing | A status (commonly Good Standing, At Academic Risk, or a restriction) assigned after a review of a learner's progress, typically based on the proportion of credits or points passed in a period. Triggers support or enrolment restrictions where performance falls below a threshold. Usage and thresholds vary by institution. |
| RPL (Recognition of Prior Learning) | Formal recognition of a learner's existing knowledge or experience towards a qualification, distinct from specified credit, unspecified credit and cross-credit, which are separate decisions with different effects. |
| Cross-credit | Credit for a course common to more than one qualification at the same institution, counted towards both. |
| NSN (National Student Number) | A cross-sector identifier used to verify a learner's identity and link records across education providers and agencies. Providers must check for an existing NSN before creating a new one. Treat the NSN as a regulated cross-sector identifier, not an institution's only internal key: institutional identifiers remain necessary for local records. |
| NSI | The national student identity service supporting the NSN. See NSN above. |
| SIS / SMS (Student Information System / Student Management System) | The core system of record for enrolment, academic and student data. Its relationship to an applicant CRM and other systems (finance, learning platform) is institution-specific and often not publicly documented; do not assume a single combined system. |
| CRM (Customer Relationship Management) | In this context, typically an applicant-facing system managing enquiries and applications before a person becomes a confirmed student, sometimes separate from the core SIS/SMS. |

## 5. Te reo Māori terminology

Several universities publish te reo Māori names for lifecycle concepts (admission, enrolment, course enrolment, enrolment agreements, qualifications, course advice and graduation) and name student portals in te reo Māori. A single, consistently published formal Māori vocabulary covering every lifecycle concept across the sector has not been established from public sources. Treat a translated navigation label as evidence of that institution's practice, not as settled sector-wide formal business vocabulary. Validate specific terms with the relevant institution and with Māori language and data-governance advisers before using them in a scenario, and follow the existing Māori data governance references in [`docs/frontier-institutional-model.md`](frontier-institutional-model.md) and [`scenarios/student-onboarding/scenario.md`](../scenarios/student-onboarding/scenario.md).

## 6. Keep this file current

- Add a term when a new scenario, content page or PRD introduces sector vocabulary not already listed here.
- Cite a public source (a university calendar, glossary or policy page, Universities New Zealand, TEC or StudyLink) for a new entry, following the evidence conventions in [`docs/source-register.md`](source-register.md).
- If usage varies materially between institutions, state the common pattern and flag the variation rather than picking one university's definition as authoritative.
- Keep this file, [`content/pages/lifecycle-glossary.md`](../content/pages/lifecycle-glossary.md) and [`content/pages/sector-glossary.md`](../content/pages/sector-glossary.md) consistent for any overlapping term.
