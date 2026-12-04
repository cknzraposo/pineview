# New Zealand university admission, enrolment and course registration

**Evidence cut-off:** 4 December 2026  
**Scope:** Publicly available admission, enrolment and course-registration terminology across a sample of eight New Zealand universities, with a researcher-derived lifecycle and data-model implications. Institutions are deliberately not named: Pine View uses this research to describe the business of education, not to compare or represent any university.

## Executive summary

New Zealand universities do not use **admission**, **enrolment**, **course**, **registration** or **acceptance** as interchangeable sector-wide concepts.

- **Admission** is usually a decision about eligibility for the university or a qualification, but can also apply to a programme, paper or course. One institution explicitly uses admission for the university, a programme or a paper; another distinguishes admission to the university, admission to a qualification and enrolment in a programme.
- **Enrolment** can mean a broad journey or a discrete transaction. One institution uses it for the collective process covering application, fees and course enrolment; another uses it principally for registering in courses after programme acceptance.
- **Accepting an offer does not always complete enrolment.** Further course approval, an agreement or declaration, conditions, and institutional confirmation may still be required.
- **Course selection is not necessarily course registration.** Universities may separately review the selection, approve it and record a registration.
- **Programme completion, qualification conferral and the graduation ceremony are distinct events.** At least one institution explicitly states that qualification granting and graduation need not coincide.

The practical conclusion is to model **business events and states, not institutional labels**. Programme eligibility and course eligibility are separate; an institution’s public-facing process does not establish its internal workflow or system of record.

> **Evidence note:** “Unconfirmed” means that a sufficiently authoritative current public definition was not located, not that the concept or system does not exist. This is an anonymised comparative research synthesis, not a sector standard or a description of any one university’s complete operating process.

## 1. Institution-neutral glossary

These canonical terms describe underlying business events or states rather than adopting any one university’s preferred language.

| Canonical concept | Institution-neutral definition | Important distinction |
| --- | --- | --- |
| **Prospective learner** | Person considering study but without a submitted application. | Not yet an applicant. |
| **Application** | Submitted request for a university, qualification, programme, course or an explicitly defined combination to be assessed. | State the application’s scope. |
| **Applicant** | Person associated with at least one application. | Public definitions are generally not formalised. |
| **Institution admission** | Decision that a person may study at the institution. | Separate from qualification eligibility. |
| **Programme admission** | Decision that a person satisfies entry or selection requirements for a specific qualification or programme. | May be conditional, competitive or limited-entry. |
| **Offer** | Institution’s formal proposal of a place, subject to stated scope and conditions. | May cover a programme, courses or both. |
| **Offer acceptance** | Applicant’s recorded acceptance of an offer. | Does not necessarily complete enrolment. |
| **Programme affiliation** | Active relationship between a learner and the qualification or programme towards which study is intended to count. | A useful canonical term where “programme enrolment” is ambiguous. |
| **Course selection** | Learner’s nomination of course, paper or class offerings. | A request, not necessarily an approved registration. |
| **Course approval** | Academic or administrative validation that selected study is permitted. | Can include prerequisites, capacity and programme-fit checks. |
| **Course registration** | Institution’s recording of an approved learner-to-course-offering relationship. | Different from selecting a catalogue course. |
| **Enrolment completion** | Point at which required acceptance, declaration, documentation and institutional confirmation are complete. | Fee liability may arise earlier or later. |
| **Re-enrolment** | Renewal of programme affiliation and/or course registrations for a later academic period. | May not require a new programme offer. |
| **Deferral** | Approved movement of an intended start or active study obligation to a later period. | Public evidence does not always distinguish offer deferral from enrolment deferral. |
| **Withdrawal** | Ending participation or registration after the relevant enrolment event. | Distinguish course, programme and institution withdrawal. |
| **Progression decision** | Determination of whether, and under what conditions, a learner may continue or advance. | May involve prerequisites, academic standing and competitive advancement. |
| **Programme completion** | Determination that academic and other qualification requirements have been satisfied. | Precedes or supports conferral. |
| **Conferral or award** | Formal act that grants the qualification. | Not the graduation ceremony. |
| **Graduation** | Ceremony or process through which a conferred or conferrable qualification is presented or recognised. | Institution-specific usage requires validation. |

TEC degree-level guidance, as summarised in the research, supports separating application, identity verification, eligibility, recognition of prior learning (RPL), offer, acceptance, recording in the student management system, fees and confirmed enrolment. It also treats withdrawal separately from fee treatment.

## 2. Researcher-derived lifecycle

The diagram is a synthesis of recurring business events in the eight university examples and TEC guidance. It is **not** an asserted common operating process. It reproduces the process in the supplied Mermaid preview in editable Mermaid form.

```mermaid
flowchart TD
    A["Prospective learner"] --> B["Application submitted"]
    B --> C["Identity and evidence verified"]
    C --> D["Admission assessment"]
    D --> E{"Eligible and selected?"}
    E -->|No| F["Declined or alternative"]
    E -->|Yes| G["Offer issued"]
    G --> H{"Offer response"}
    H -->|Decline| I["Application closed"]
    H -->|Defer| J["Deferred start request"]
    H -->|Accept| K["Programme affiliation"]
    K --> L["Courses selected"]
    L --> M["Academic and capacity checks"]
    M --> N{"Approved?"}
    N -->|Changes required| L
    N -->|Yes| O["Course registrations recorded"]
    O --> P["Agreement or declaration"]
    P --> Q["Enrolment completed"]
    Q --> R["Active study"]
    R --> S["Course outcomes recorded"]
    S --> T{"Progression decision"}
    T -->|Continue| U["Re-enrolment"]
    U --> L
    T -->|Restricted| V["Conditional study plan"]
    V --> L
    T -->|Requirements met| W["Programme completion"]
    W --> X["Qualification conferred"]
    X --> Y["Graduation"]
    R --> Z["Course or programme withdrawal"]
```

One institutional label may map to multiple points in this model. For example, where “enrolment” is the collective journey it spans application through declaration, while course-level “enrolment” maps mainly to course registration after programme acceptance.

## 3. Recurring institutional patterns

The eight institutions reviewed fall into overlapping patterns. Each pattern below is anonymised; several institutions combine more than one. Use the patterns to test whether a local process has been mapped to the canonical events in section 1, not to infer any particular university’s process.

| Pattern | Typical public sequence | Material semantic points | Commonly unconfirmed |
| --- | --- | --- | --- |
| **A. Course-level enrolment after programme acceptance** | Application for admission → programme acceptance → online course enrolment; courses can then be added, deleted or withdrawn. An academic-standing scheme governs continuation. | “Enrolment” is primarily course-level. Deletion removes a course without academic penalty; withdrawal stays on the academic record. | A separately named programme-enrolment event; formal definitions of applicant, deferral, completion and graduation. |
| **B. Offer response, then course enrolment, with separate conferral** | Apply to a programme → assessment → respond to offer → enrol in courses. Portals support applications, re-enrolment, payment, timetables and results. | Admission concerns programme entry. A board confirms completion and a governing body grants the qualification, separately from the ceremony. | Formal definitions of programme enrolment, course registration, deferral and progression states. |
| **C. Offer of place, then an enrolment agreement as the final step** | Apply for a qualification and subjects (not exact papers) → accept an offer of place → choose papers → paper checks → accept an enrolment agreement. | The offer of place confirms readiness, qualification and start date. Paper selection precedes completed enrolment. | Definitions of applicant, programme enrolment, registration, progression, completion and deferral. |
| **D. Separate offer of enrolment, renewed annually** | Admission application → offer of place in a qualification → enrolment application selecting courses → offer of enrolment → acceptance → confirmation of enrolment. Returning students repeat the enrolment application each year. | Admission to a qualification does not grant course enrolment. “Programme” can mean the approved collection of courses, while “qualification” is the award objective. Withdrawal timing affects refunds and academic consequences. | A separately named course-registration event; a general deferral definition. |
| **E. Reviewed course enrolment with an agreement and confirmation of study** | Apply for a qualification → offer of place → choose courses → institutional review → enrolment agreement → acceptance → confirmation of study. Continuing students re-enrol annually without a new offer. | The agreement lists qualifications, courses and fees. Acceptance covers course places, institutional rules and fee liability; confirmation follows satisfaction of conditions. | Definitions of applicant, deferral, completion and graduation. |
| **F. Combined application to enrol** | One application includes the intended qualification and courses. The institution assesses eligibility for the institution, qualification and courses before issuing an enrolment agreement. | Combines events that others call admission application and course selection. The agreement depends on three distinct eligibility assessments. | A distinct programme-enrolment state, re-enrolment semantics, deferral and graduation definitions. |
| **G. Task-based enrolment in a student portal** | Learners complete tasks, add a term and classes, address course advice, visa, insurance and fee tasks, then receive enrolment confirmation. | Uses “course”, “class”, “term”, “programme” and “enrolment”. Course registration can succeed before overall enrolment is finalised. | Current definitions of offer, acceptance, withdrawal, progression and re-enrolment; the currency of undated public guides. |
| **H. Enrolment as a collective journey, finalised by declaration** | Application for study → institution and programme admission → offer acceptance → paper selection → course approval → declaration that finalises enrolment. | Application is the first phase of enrolment, which covers application, fees and course enrolment. Admission may refer to the institution, programme or paper. “Course” can denote an approved collection of papers rather than one subject unit. | A universal deferral event; an institution-wide graduation-state definition. |

### Te reo Māori terminology

- Several institutions publish te reo Māori names for admission, enrolment, course enrolment, enrolment agreements, qualifications, course advice and graduation, and some name portals in te reo Māori.
- A consistently published formal Māori vocabulary for every lifecycle concept was not established across the institutions reviewed. Validate terms with each institution and with Māori language and data-governance advisers rather than treating translated navigation labels as formal business vocabulary.

## 4. Significant sector-wide complexities

Ranked in the source research by likely effect on rules, data and learner-state transitions:

1. **Admission and enrolment scope:** decisions can apply to the institution, qualification, programme, paper, course or class.
2. **Programme versus course approval:** acceptance into a qualification does not necessarily entitle a learner to particular courses.
3. **Domestic and international pathways:** visa, insurance, residence, English-language and arrival requirements add distinct conditions.
4. **Identity and eligibility verification:** providers must check the NSN before creating a new one and sight official evidence where required.
5. **Limited-entry programmes and courses:** capacity, academic merit, auditions, portfolios, interviews or professional criteria may apply at programme or course level.
6. **Prerequisites, corequisites and restrictions:** eligibility may be re-evaluated at course-selection time and can block or alter registration.
7. **Annual re-enrolment:** programme admission may persist while course enrolment is renewed each year, as explicitly shown in patterns D and E.
8. **Recognition of prior learning and credit transfer:** formal study, informal learning, specified credit, unspecified credit and cross-credit are different decisions with different effects.
9. **Delete, drop and withdraw:** these labels can represent materially different academic-record, fee and reporting outcomes.
10. **Fees and contract timing:** fee liability may attach at agreement acceptance, confirmation, course registration or expiry of a refund period, depending on what is being modelled.
11. **Research and non-standard study:** theses, dissertations, doctoral years and non-standard teaching periods can require continuing or differently timed enrolment.
12. **Concurrent and cross-institutional study:** prior approval from both institutions can be required for concurrent enrolment; non-award or credit-back study can require separate programme constructs.
13. **Progression and academic standing:** continuation may be constrained by completion rates, failed prerequisites, competitive advancement or programme-specific rules.
14. **Programme or major changes:** a change can require a new admission decision rather than a simple update. At least one institution requires a new programme application before papers are added to the new programme.
15. **Regulatory reporting states:** TEC distinguishes contractual enrolment, confirmed learner enrolment, valid domestic enrolment, withdrawal and non-completion. These should not be collapsed into one “enrolled” flag.

## 5. Publicly identifiable system capabilities

Each institution publishes a student-facing channel, but the reviewed evidence rarely establishes the product or source of truth behind it. Capabilities are grouped rather than attributed.

| Public capability | Seen as | Status and limitation |
| --- | --- | --- |
| Applicant experience | A separate applicant portal or a combined application-to-enrol channel. | Whether the applicant CRM and the core student management system (SMS) are separate products is generally unconfirmed. |
| Offers and agreements | Online acceptance of an offer of place, an offer of enrolment or an enrolment agreement. | Versioning, expiry and supersession rules are not public. |
| Course selection and changes | Paper or class selection, additions, deletions and withdrawals through a student portal. | Whether selection creates provisional registrations before approval is unconfirmed. |
| Tasks, fees and results | Task lists covering course advice, visa, insurance and fees; timetables and results. | Ownership of financial and academic states across systems is unconfirmed. |
| Core student record | One institution explicitly names its primary SMS; others describe only portal capability. | Internal product architecture, integrations and authoritative data domains are unconfirmed. |

**Interpretation:** Similar portal capabilities or shared vendor technology do not demonstrate shared processes, configurations, event semantics or data models.

## 6. Shared data-model and architecture implications

These are researcher interpretations grounded in the evidence above, not confirmed descriptions of any institution’s internal systems.

1. **Separate person, applicant, student and graduate roles.** A person may hold several roles concurrently.
2. **Model application scope explicitly.** An application should reference institution admission, programme admission, course permission or a defined combination.
3. **Separate decisions from relationships.** Admission is a decision; programme affiliation and course registration are time-bound relationships.
4. **Represent offers and agreements as versioned objects.** Retain scope, conditions, response, expiry and supersession.
5. **Model programme and course independently.** Include qualification, programme version, major or endorsement, catalogue course, course offering, class or section, and teaching period.
6. **Use state plus event history.** “Enrolled” alone cannot represent selected, approved, registered, declared, confirmed, withdrawn or academically active states.
7. **Effective-date rules and structures.** Programme regulations, prerequisites, fees and course availability change by academic period.
8. **Preserve institutional terminology as aliases.** Canonical events should coexist with source labels such as paper, course, class, Enrolment Agreement and declaration.
9. **Distinguish academic and financial states.** Course registration, fee liability, payment, refund eligibility and TEC confirmed-enrolment status are connected but not identical.
10. **Treat NSN as a regulated cross-sector identifier, not the only institutional key.** The NSI supports education-sector identity, while institutional identifiers remain necessary for applications and local records.
11. **Retain decision provenance.** Record rule version, decision authority, evidence, override, concession and reason.
12. **Define source-of-truth boundaries.** Applicant CRM, identity service, SMS, finance, learning platform and graduation records may own different states. A public portal’s branding is insufficient to determine ownership.

## 7. Questions to validate with an institution

Priority questions for registrars, admissions and student-administration teams:

- What are the exact definitions and state transitions for applicant, admitted, offered, accepted, programme-enrolled, course-enrolled, registered and fully enrolled?
- Does offer acceptance establish a contractual relationship, a programme relationship or only intent?
- Does course selection create provisional registrations before approval?
- What are the current definitions and processing differences for deletion, withdrawal, discontinuation, suspension and deferral?
- How does re-enrolment work after inactivity, programme abandonment or completed study?
- Where are qualification-completion calculation, approval, conferral and graduation events distinct?
- What rules apply to programme, major and specialisation changes?
- How are cross-credit, transfer credit, RPL and concurrent enrolment treated?
- Which candidature, suspension, thesis-submission and continuing-enrolment states apply to research students?
- Which core SMS, applicant CRM, identity platform, workflow, integration and portal owns each state?
- What stable identifiers are used for person, application, offer, programme instance, course offering and award?
- Which status is authoritative for TEC SDR reporting, StudyLink, immigration and student-facing confirmation?
- Which Māori terms are formal business vocabulary rather than translated navigation labels?
- Is the published enrolment guidance current, and which detailed admission and enrolment regulations apply?
- What do “programme”, “course”, “paper”, “class”, “qualification” and “registration” mean at each institution?

## Bottom line

A shared model should standardise **business events and states, not vocabulary**. Map institutional labels as governed aliases with evidence, cardinality and confidence rather than normalising them by assumption. Treat the lifecycle diagram as a discussion aid: validate its transitions and owners with the relevant institution before using it as an implementation specification.

## Source and citation notes

- This synthesis combines the supplied PDF text, the supplied Mermaid process image, and the existing research draft’s glossary and institution-specific evidence.
- The PDF identifies an evidence cut-off of 4 December 2026 and uses numbered citations, but its full reference list was not included in the supplied parsed text. Institution names, links, portal names and institution-specific te reo Māori terms have been removed so that Pine View does not represent any university. Maintainers holding the source material can re-identify the evidence privately; do not reintroduce names into the repository. The numbered PDF citations whose source details were not present cannot be independently resolved from the supplied text alone.
- Public descriptions are evidence of publicly stated terminology and capability, not proof of internal workflows, system ownership or live integration.
- Recheck an institution’s own guidance before relying on procedural details; this document records the supplied research rather than independently revalidating every page.
