import type { HillId } from '../../src/hill-routes.ts';

interface Hill {
  id: HillId;
  owner: string;
  problem: string;
  outcome: string;
  measure: string;
  exercise: string;
  boundary: string;
  decision: string;
  rationale: string;
  next: string;
  nextHill: HillId | null;
  evidenceNeeded: string;
  inputs: string;
  taskLabel: string;
  costEvidence: string;
}

export const transformationHills = [
  {
    id: 'student-onboarding', owner: 'Onboarding service owner',
    problem: 'Students have to reconcile first-week instructions from several services.',
    outcome: 'More students are ready on the first teaching day.',
    measure: 'On-time readiness: 132 of 200 with current instructions; 154 of 200 with the static checklist; 160 of 200 with the read-only view.',
    exercise: 'In the comparison, choose “Timetable status is stale”. Look for an unknown status and a hand-off to the Timetable team. Then choose “Record access denied” and check that the view withholds the record and still offers staffed support.',
    taskLabel: 'Try the onboarding comparison',
    inputs: 'Invented step values and timestamps only. Registry, timetable, account access and orientation teams would own the source statuses. Sign-in is not record authorisation; the demo proves neither.',
    evidenceNeeded: 'Measure first-day readiness and repeat contacts for a representative intake. Check accessibility and staffed hand-offs; verify server-side access and the cost of each option before a pilot.',
    boundary: 'No false readiness, disclosure or record changes. Each owning team resolves its own exceptions.',
    decision: 'Investigate the static checklist',
    rationale: 'It clears the illustrative +10 point screen. The read-only view adds only 3 points over static, below the 5-point screen.',
    next: 'Reuse ownership, freshness and staffed fallback in student support, without passing student records.',
    nextHill: 'student-success',
    costEvidence: 'Measure setup, checklist upkeep and support effort per intake. For a read-only option, include integration and operating effort.',
  },
  {
    id: 'student-success', owner: 'Student Support lead',
    problem: 'Students can lose time finding the right person when practical problems interrupt study.',
    outcome: 'More students find the right person without being passed between teams.',
    measure: 'Correct contact found: 66 of 100 tasks with current guidance; 82 of 100 with a maintained topic directory.',
    exercise: 'Choose “Timetable or practical issue”, show a next step and open “Try a timetable hand-off”. Change from a current to an outdated or conflicting directory entry. Check that Student Support becomes the fallback.',
    taskLabel: 'Try the student support hand-off',
    inputs: 'Prepared public directory entries and the selected topic, not student records, health history or onboarding state. The publishing team owns each entry and Student Support owns the first contact.',
    evidenceNeeded: 'Measure whether representative learners reach the correct contact. Rehearse the staffed fallback and urgent route, including with people who cannot sign in.',
    boundary: 'Use only public directory entries and the chosen topic. Never assess risk or delay urgent help.',
    decision: 'Investigate the maintained directory',
    rationale: 'The example gain of 16 points clears the 12-point screen. If a directory entry cannot be trusted, keep the direct staffed route.',
    next: 'Carry source ownership and accessible referrals into the teaching and staff-service examples.',
    nextHill: 'teaching-and-learning',
    costEvidence: 'Measure the time to maintain the directory and handle referrals, including those that cannot be resolved on the first contact.',
  },
  {
    id: 'teaching-and-learning', owner: 'Course coordinator',
    problem: 'Educators spend time turning course guidance into activities that meet accessibility and academic requirements.',
    outcome: 'Educators spend less time preparing usable activities without lowering quality.',
    measure: 'Median draft time: 32 minutes with a maintained template; 24 minutes with prepared assistance. Rubric passes: 18 of 20 versus 17 of 20.',
    exercise: 'Compare writing from the template with reviewing the prepared draft. Request revision or reject it when a rubric item fails.',
    taskLabel: 'Try the course-design review',
    inputs: 'Prepared course guidance, an activity and review criteria. A real trial would need versioned, permissioned course content and an accessible rubric.',
    evidenceNeeded: 'Compare end-to-end educator and reviewer time using the same accessibility and academic rubric. Improve source coverage and first-pass quality before retesting.',
    boundary: 'Educators own accessibility, academic judgement, publishing and assessment. No automatic release.',
    decision: 'Refine before testing again',
    rationale: 'The draft is 25% faster in the example, but fewer pass the rubric. Time saved cannot override the quality floor.',
    next: 'Reuse versioned sources and the revision record in research, not access to course materials.',
    nextHill: 'research-services',
    costEvidence: 'Measure template upkeep, educator review and rework, not just drafting time.',
  },
  {
    id: 'research-services', owner: 'Research Services lead',
    problem: 'Researchers need to distinguish approved funding and ethics guidance from project notes.',
    outcome: 'More researchers find a current source and the right next step.',
    measure: 'Correct source and next step: 25 of 30 tasks with a maintained index; 27 of 30 with prepared source guidance.',
    exercise: 'Find project sources, then check what happens when the notebook has no current policy.',
    taskLabel: 'Try the missing-policy example',
    inputs: 'A prepared project notebook and invented observations, not the current policy or real research records. Research Services would own the approved index.',
    evidenceNeeded: 'Establish a task baseline and check source coverage and effective dates. Verify that researchers reach the correct specialist when policy is unavailable.',
    boundary: 'When an approved source is missing, consult Research Services. The example cannot decide eligibility, deadlines or ethics.',
    decision: 'Defer assisted guidance',
    rationale: 'The example gain is about 7 points, below the 10-point screen. Keep the index and improve policy coverage first.',
    next: 'Reuse the source and exception record in service intake; leave research policy access with its owner.',
    nextHill: 'staff-service-delivery',
    costEvidence: 'Measure policy-index maintenance and staff time spent resolving source gaps and exceptions.',
  },
  {
    id: 'staff-service-delivery', owner: 'Registry service owner',
    problem: 'Staff have to gather guidance and context before answering a routine request or routing an exception.',
    outcome: 'Staff handle requests with less rework while retaining approval authority.',
    measure: 'Median handling time: 14 minutes manually; 10 minutes with a prepared draft. First-pass quality: 18 of 20 cases in both.',
    exercise: 'Compare manual review and prepared assistance. Try an exception and watch who can decide what happens next.',
    taskLabel: 'Try the Registry exception workflow',
    inputs: 'Prepared cases and example policy only. Separate case access, draft review and any approved action; a review flag is not an approval to change a real record.',
    evidenceNeeded: 'Compare handling time, rework and quality with a maintained response template. Confirm policy coverage, case scope and staffed review capacity.',
    boundary: 'A named reviewer retains authority. The only approval effect in the example is an in-page review flag.',
    decision: 'Investigate reviewed drafting',
    rationale: 'The example time falls about 29% without a lower first-pass score. Prove staffed review capacity and case scope before a pilot.',
    next: 'A separate service may reuse the review pattern only after validating its policy, data scope, staff capacity and owner.',
    nextHill: null,
    costEvidence: 'Measure template upkeep, staff review, exception handling and rework per case.',
  },
] as const satisfies readonly Hill[];
