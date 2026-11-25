import { useState } from 'react';
import { programmes } from '../../data/demo/prospective-student-guide/catalogue.ts';
import { useJourney } from './JourneyProvider';

type CourseTopic = 'context' | 'systems';

const studyPlans = {
  '2': ['Review this week’s course notes', 'Make a short list of questions for class'],
  '4': ['Review course notes', 'Work through a practice activity', 'Plan questions for your next class'],
  '6': ['Review course notes', 'Work through a practice activity', 'Join a study group', 'Plan questions for your next class'],
} as const;

const courseContent = {
  climate: {
    session: 'Climate, place and community',
    topics: {
      context: {
        label: 'Community resilience',
        answer: 'Resilience describes the ways a community prepares for change, responds to disruption and learns over time.',
        source: 'Climate and Communities course guide, Topic 2: Community resilience.',
      },
      systems: {
        label: 'Thinking in systems',
        answer: 'A systems view looks at how people, places, institutions and environments influence one another.',
        source: 'Climate and Communities course guide, Topic 1: Thinking in systems.',
      },
    },
  },
  health: {
    session: 'Wellbeing and community',
    topics: {
      context: {
        label: 'Community wellbeing',
        answer: 'Community wellbeing is shaped by relationships, access to support and the conditions people live in.',
        source: 'Community Health course guide, Topic 2: Community wellbeing.',
      },
      systems: {
        label: 'Systems that shape health',
        answer: 'A systems view considers how services, environments and community connections affect health together.',
        source: 'Community Health course guide, Topic 1: Health and systems.',
      },
    },
  },
  technology: {
    session: 'Digital ideas and society',
    topics: {
      context: {
        label: 'Responsible technology',
        answer: 'Responsible technology considers who a system serves, the effects it can have and how people stay accountable.',
        source: 'Digital Futures course guide, Topic 2: Responsible technology.',
      },
      systems: {
        label: 'Digital systems',
        answer: 'Digital systems connect people, information and tools; understanding their relationships helps reveal wider effects.',
        source: 'Digital Futures course guide, Topic 1: Digital systems.',
      },
    },
  },
} as const;

type StudyTime = keyof typeof studyPlans;

function parseStudyTime(value: string): StudyTime {
  if (value === '2' || value === '4' || value === '6') return value;
  throw new Error(`Unsupported study time "${value}".`);
}

function parseCourseTopic(value: string): CourseTopic {
  if (value === 'context' || value === 'systems') return value;
  throw new Error(`Unsupported course topic "${value}".`);
}

export function StudentWorkspace() {
  const { state } = useJourney();
  const [studyTime, setStudyTime] = useState<StudyTime>('4');
  const [plan, setPlan] = useState<StudyTime | null>(null);
  const [topic, setTopic] = useState<CourseTopic>('context');
  const [answer, setAnswer] = useState<CourseTopic | null>(null);
  const programme = programmes.find((item) => item.id === state.programmeId);
  if (!programme) throw new Error(`Unknown programme "${state.programmeId}".`);
  const course = courseContent[programme.id];

  return <div className="demo-layout">
    <div className="student-workspace">
      <section className="experience-card" aria-labelledby="student-day-heading">
        <div className="experience-head">
          <div><p className="eyebrow">Your student space</p><h2 id="student-day-heading">A day shaped around learning.</h2></div>
          <span className="status-pill">CURRENT STUDENT</span>
        </div>
        <p>Your programme: <strong>{programme.title}</strong></p>
        <h3>Today</h3>
        <ul className="day-agenda">
          <li><time>9:00</time><span><strong>Learning session</strong><small>{course.session}</small></span></li>
          <li><time>11:30</time><span><strong>Independent study</strong><small>Review your course guide</small></span></li>
          <li><time>14:00</time><span><strong>Community project</strong><small>Share ideas with your learning group</small></span></li>
        </ul>
      </section>
      <section className="experience-card" aria-labelledby="study-plan-heading">
        <p className="eyebrow">Make a plan</p><h2 id="study-plan-heading">Fit study into your week.</h2>
        <form onSubmit={(event) => { event.preventDefault(); setPlan(studyTime); }}>
          <div className="form-grid">
            <label>Time available this week
              <select value={studyTime} onChange={(event) => { setStudyTime(parseStudyTime(event.target.value)); setPlan(null); }}>
                <option value="2">About 2 hours</option>
                <option value="4">About 4 hours</option>
                <option value="6">About 6 hours</option>
              </select>
            </label>
          </div>
          <button className="button button--primary" type="submit">Build a study plan</button>
        </form>
        {plan && <div className="notice-inline" aria-live="polite">
          <strong>A plan to get started</strong>
          <ul>{studyPlans[plan].map((item) => <li key={item}>{item}</li>)}</ul>
        </div>}
      </section>
      <section className="experience-card" aria-labelledby="course-guide-heading">
        <p className="eyebrow">Course guide</p><h2 id="course-guide-heading">Ask about a course idea.</h2>
        <form onSubmit={(event) => { event.preventDefault(); setAnswer(topic); }}>
          <label>Choose a topic
            <select value={topic} onChange={(event) => { setTopic(parseCourseTopic(event.target.value)); setAnswer(null); }}>
              <option value="context">{course.topics.context.label}</option>
              <option value="systems">{course.topics.systems.label}</option>
            </select>
          </label>
          <button className="button button--secondary" type="submit">Explain this topic</button>
        </form>
        {answer && <div className="results" aria-live="polite">
          <p>{course.topics[answer].answer}</p>
          <details><summary>See the course source</summary><p>{course.topics[answer].source}</p></details>
          <p className="small-note">This course guide uses prepared responses; ask your teaching team when you need personal or course-specific advice.</p>
        </div>}
      </section>
    </div>
    <aside className="demo-sidebar" aria-label="Student support links">
      <section className="sidebar-card">
        <p className="eyebrow">Find your next step</p>
        <h3>Learning is a shared journey.</h3>
        <p>Connect your course plan with people and university support.</p>
        <a href="#/support">Explore support</a>
      </section>
      <section className="sidebar-card sidebar-card--accent">
        <p className="eyebrow">Explore beyond your course</p>
        <h3>Research starts with questions.</h3>
        <p>See how learning connects with work across Pine View.</p>
        <a href="#/research">Explore research</a>
      </section>
    </aside>
  </div>;
}
