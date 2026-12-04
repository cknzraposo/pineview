import type { PageId } from './content/types.ts';
import type { HillId } from './hill-routes.ts';

export type JourneyChapter = 'Choosing and joining' | 'Learning and progressing' | 'Completing and beyond';

export interface JourneyStage {
  id: string;
  chapter: JourneyChapter;
  label: string;
  student: string;
  people: string;
  opportunity: string;
  foundations: string;
  trust: string;
  value?: string;
  status: 'prepared' | 'concept';
  links: Array<{ label: string; page: PageId }>;
  portfolio: { hill: HillId } | { question: string };
}

export const journeyChapters: JourneyChapter[] = [
  'Choosing and joining',
  'Learning and progressing',
  'Completing and beyond',
];

export const journeyStages: JourneyStage[] = [
  {
    id: 'discover', chapter: 'Choosing and joining', label: 'Discover and consider',
    student: 'Explore interests, compare programmes and decide what to investigate further.',
    people: 'Marketing and advisers help prospective learners find reliable information.',
    opportunity: 'A guide could explain options using approved programme information.',
    foundations: 'A programme catalogue and recruitment information could provide context.',
    trust: 'Show sources and refer eligibility questions to a person.',
    value: 'Clearer options might build learner confidence; this has not been measured.',
    status: 'prepared', links: [{ label: 'Try the Student Guide', page: 'demo' }],
    portfolio: { question: 'Does clearer programme information help learners decide their next step without mistaking guidance for eligibility?' },
  },
  {
    id: 'apply', chapter: 'Choosing and joining', label: 'Apply',
    student: 'Understand what the application covers, what evidence is needed and what happens next.',
    people: 'Admissions staff help applicants navigate requirements, identity and evidence checks, and exceptions.',
    opportunity: 'An assistant could explain the next step without submitting an application.',
    foundations: 'Application guidance and a student records system could provide context.',
    trust: 'Limit access to appropriate information and leave verification and decisions to admissions staff.',
    status: 'prepared', links: [{ label: 'Explore application guidance', page: 'application' }],
    portfolio: { question: 'Would a clearer list of application requirements reduce repeat contacts without handling applicant records?' },
  },
  {
    id: 'assess-offer', chapter: 'Choosing and joining', label: 'Assess and offer',
    student: 'Understand when an application needs review, whether an offer has conditions and what happens next.',
    people: 'Admissions staff assess eligibility for the university and the programme, then make offer decisions.',
    opportunity: 'A workflow could help staff find relevant requirements for review.',
    foundations: 'Admissions policy and application records could support staff review.',
    trust: 'A person remains responsible for eligibility, conditions, alternatives and offers.',
    status: 'prepared', links: [{ label: 'Explore the staff-review example', page: 'application' }],
    portfolio: { question: 'What evidence would help staff review complex applications without shifting their decision rights?' },
  },
  {
    id: 'accept-enrol', chapter: 'Choosing and joining', label: 'Accept an offer',
    student: 'Decide whether to accept, decline or ask to defer an offer, knowing that accepting does not yet complete enrolment.',
    people: 'Admissions and registry colleagues explain conditions, deferral options and what comes next.',
    opportunity: 'A guide could bring the remaining steps together and flag questions for staff.',
    foundations: 'Offer and admissions records could provide the relevant context.',
    trust: 'Confirm identity and permissions before accessing records; the learner responds to the offer in the official service.',
    status: 'prepared', links: [{ label: 'Explore the onboarding checklist', page: 'onboarding' }],
    portfolio: { hill: 'student-onboarding' },
  },
  {
    id: 'register', chapter: 'Choosing and joining', label: 'Choose and register courses',
    student: 'Select courses, resolve any approval issues and complete the agreement or declaration that finalises enrolment.',
    people: 'Registry and academic advisers check prerequisites, capacity and programme fit before registration is recorded.',
    opportunity: 'A read-only view could show which selections are approved, registered or still need changes.',
    foundations: 'Programme rules, course offerings and registration records could provide the relevant context.',
    trust: 'Selecting a course is a request, not a registration; staff approve exceptions and the example changes no record.',
    status: 'prepared', links: [{ label: 'Check registration in the onboarding checklist', page: 'onboarding' }],
    portfolio: { hill: 'student-onboarding' },
  },
  {
    id: 'onboard', chapter: 'Choosing and joining', label: 'Onboard and orient',
    student: 'Prepare for the first week and find learning and support services.',
    people: 'Student services and teaching staff help new learners get started.',
    opportunity: 'An assistant could explain next steps across several services.',
    foundations: 'Timetables, course access information and support guidance could be brought together.',
    trust: 'People handle exceptions; the example does not activate accounts or change records.',
    status: 'prepared', links: [{ label: 'Explore onboarding', page: 'onboarding' }],
    portfolio: { hill: 'student-onboarding' },
  },
  {
    id: 'learn', chapter: 'Learning and progressing', label: 'Learn and engage',
    student: 'Find course information, participate in learning and connect with others.',
    people: 'Educators guide learning while student services provide support.',
    opportunity: 'An assistant could help learners navigate approved course information.',
    foundations: 'Learning platforms and course materials could provide context.',
    trust: 'Educators retain academic judgement and access follows course permissions.',
    status: 'prepared', links: [{ label: 'Visit the student space', page: 'student' }, { label: 'Explore teaching', page: 'teaching' }],
    portfolio: { hill: 'teaching-and-learning' },
  },
  {
    id: 'change-withdraw', chapter: 'Learning and progressing', label: 'Change, defer or withdraw',
    student: 'Understand the difference between changing a course, withdrawing and deferring, and what each means for the record and fees.',
    people: 'Registry staff explain deadlines and consequences, and decide requests outside the published process.',
    opportunity: 'An assistant could find the applicable guidance and route exceptions to a person.',
    foundations: 'Published change and withdrawal rules, key dates and case records could support staff.',
    trust: 'Staff decide late or exceptional requests; the example sends nothing and changes no registration.',
    status: 'prepared', links: [{ label: 'Try the registry workspace', page: 'registry' }],
    portfolio: { hill: 'staff-service-delivery' },
  },
  {
    id: 'progress', chapter: 'Learning and progressing', label: 'Assess and progress',
    student: 'Understand confirmed results, any progression decision and what it means for the next stage of study.',
    people: 'Educators, advisers and academic committees discuss and decide academic progress.',
    opportunity: 'An assistant could help explain approved progression information.',
    foundations: 'Assessment information and programme requirements could support guidance.',
    trust: 'Progression decisions remain with people; no predictive assessment is performed here.',
    status: 'concept', links: [],
    portfolio: { question: 'Can clearer policy explanations help learners prepare for a conversation without predicting progression?' },
  },
  {
    id: 're-enrol', chapter: 'Learning and progressing', label: 'Re-enrol for the next period',
    student: 'Renew course registrations for the next period, often without a new offer, and resolve any conditions.',
    people: 'Registry and advisers handle conditional study plans, returns from a break and programme changes.',
    opportunity: 'A checklist could show what needs to be renewed and who owns each step.',
    foundations: 'Programme records, progression outcomes and course offerings could provide context.',
    trust: 'A programme change may need a new admission decision; staff decide conditions and the example changes no record.',
    status: 'concept', links: [],
    portfolio: { question: 'Would a maintained re-enrolment checklist reduce late or incorrect registrations without automating conditional decisions?' },
  },
  {
    id: 'support', chapter: 'Learning and progressing', label: 'Support and retain',
    student: 'Find support when study or life becomes challenging.',
    people: 'Student support teams provide advice throughout the journey.',
    opportunity: 'A navigator could help a learner find the right service.',
    foundations: 'Approved service information could connect people to appropriate support.',
    trust: 'Do not make support decisions solely from predictive signals; protect sensitive information.',
    value: 'Making support easier to find could help learners engage; this has not been measured.',
    status: 'prepared', links: [{ label: 'Explore support options', page: 'support' }],
    portfolio: { hill: 'student-success' },
  },
  {
    id: 'complete-confer', chapter: 'Completing and beyond', label: 'Complete and confer',
    student: 'Understand whether all qualification requirements are met and when the qualification is formally conferred.',
    people: 'Academic records staff confirm completion; the institution’s governing authority confers the qualification.',
    opportunity: 'An assistant could explain the difference between outstanding requirements, confirmed completion and conferral.',
    foundations: 'Programme requirements, completed results and award records could support the explanation.',
    trust: 'Only authorised staff confirm completion and conferral; no qualification is awarded or record changed here.',
    status: 'concept', links: [],
    portfolio: { question: 'Would separate completion and conferral statuses reduce incorrect completion statements without changing who decides?' },
  },
  {
    id: 'graduate', chapter: 'Completing and beyond', label: 'Graduate',
    student: 'Take part in a ceremony or other recognition of a conferred qualification and consider what comes next.',
    people: 'Events, registry and career services support the ceremony and the transition.',
    opportunity: 'An assistant could explain ceremony arrangements and career-service information.',
    foundations: 'Published ceremony information and career resources could support the transition.',
    trust: 'Attending a ceremony is not proof of completion; no booking or record change occurs here.',
    status: 'concept', links: [],
    portfolio: { question: 'Which ceremony and transition steps need clearer guidance once completion and conferral are separately confirmed?' },
  },
  {
    id: 'alumni', chapter: 'Completing and beyond', label: 'Alumni and lifelong learning',
    student: 'Stay connected, explore further study and contribute to the community.',
    people: 'Alumni, career and learning teams nurture an ongoing relationship.',
    opportunity: 'An assistant could help people discover relevant learning opportunities.',
    foundations: 'Alumni services and learning catalogues could support engagement.',
    trust: 'Respect consent and preferences; no alumni service is connected.',
    status: 'concept', links: [],
    portfolio: { question: 'What continuing-study information would be useful without relying on personal records or marketing consent?' },
  },
];
