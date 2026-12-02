import type { PageId } from './content/types.ts';
import type { HillId } from './hill-routes.ts';

export type JourneyChapter = 'Choosing and joining' | 'Learning and progressing' | 'Beyond graduation';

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
  'Beyond graduation',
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
    student: 'Understand the application process and what information is needed.',
    people: 'Admissions staff help applicants navigate requirements and exceptions.',
    opportunity: 'An assistant could explain the next step without submitting an application.',
    foundations: 'Application guidance and a student records system could provide context.',
    trust: 'Limit access to appropriate information and leave decisions to admissions staff.',
    status: 'prepared', links: [{ label: 'Explore application guidance', page: 'application' }],
    portfolio: { question: 'Would a clearer list of application requirements reduce repeat contacts without handling applicant records?' },
  },
  {
    id: 'assess-offer', chapter: 'Choosing and joining', label: 'Assess and offer',
    student: 'Understand when an application needs review and what happens next.',
    people: 'Admissions staff assess applications and make offer decisions.',
    opportunity: 'A workflow could help staff find relevant requirements for review.',
    foundations: 'Admissions policy and application records could support staff review.',
    trust: 'A person remains responsible for eligibility and offers.',
    status: 'prepared', links: [{ label: 'Explore the staff-review example', page: 'application' }],
    portfolio: { question: 'What evidence would help staff review complex applications without shifting their decision rights?' },
  },
  {
    id: 'accept-enrol', chapter: 'Choosing and joining', label: 'Accept and enrol',
    student: 'Prepare to confirm a place and understand enrolment steps.',
    people: 'Admissions and registry colleagues explain requirements and resolve questions.',
    opportunity: 'A guide could bring the steps together and flag questions for staff.',
    foundations: 'Admissions and enrolment records could provide the relevant context.',
    trust: 'Confirm identity and permissions before accessing records or making changes.',
    status: 'prepared', links: [{ label: 'Explore the onboarding checklist', page: 'onboarding' }],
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
    id: 'progress', chapter: 'Learning and progressing', label: 'Assess and progress',
    student: 'Understand progress and seek guidance about the next stage of study.',
    people: 'Educators and advisers discuss academic progress with learners.',
    opportunity: 'An assistant could help explain approved progression information.',
    foundations: 'Assessment information and programme requirements could support guidance.',
    trust: 'Academic decisions remain with people; no predictive assessment is performed here.',
    status: 'concept', links: [],
    portfolio: { question: 'Can clearer policy explanations help learners prepare for a conversation without predicting progression?' },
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
    id: 'graduate', chapter: 'Beyond graduation', label: 'Graduate',
    student: 'Prepare to complete a programme and consider what comes next.',
    people: 'Registry and career services support completion and transition.',
    opportunity: 'An assistant could explain completion and career-service information.',
    foundations: 'Programme completion information and career resources could support the transition.',
    trust: 'Staff confirm completion; no graduation decision or record change occurs here.',
    status: 'concept', links: [],
    portfolio: { question: 'Which completion steps need clearer guidance while staff retain authority to confirm graduation?' },
  },
  {
    id: 'alumni', chapter: 'Beyond graduation', label: 'Alumni and lifelong learning',
    student: 'Stay connected, explore further study and contribute to the community.',
    people: 'Alumni, career and learning teams nurture an ongoing relationship.',
    opportunity: 'An assistant could help people discover relevant learning opportunities.',
    foundations: 'Alumni services and learning catalogues could support engagement.',
    trust: 'Respect consent and preferences; no alumni service is connected.',
    status: 'concept', links: [],
    portfolio: { question: 'What continuing-study information would be useful without relying on personal records or marketing consent?' },
  },
];
