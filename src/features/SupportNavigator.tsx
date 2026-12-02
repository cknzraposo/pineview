import { useState } from 'react';
import { directoryExamples, timetableHandoff } from '../support-directory';

const pathways = {
  study: {
    label: 'Course or study question',
    heading: 'Start with your course information.',
    detail: 'Review the course guide and note what is still unclear. A teaching team can help with course-specific advice.',
    source: 'Pine View Student Support Guide, Learning support.',
    canSelfServe: true,
  },
  access: {
    label: 'Access and learning adjustments',
    heading: 'Talk with a person about what would help.',
    detail: 'A support person can discuss learning access and possible adjustments with you. No personal details are needed here.',
    source: 'Pine View Student Support Guide, Access and inclusion.',
    canSelfServe: false,
  },
  wellbeing: {
    label: 'Wellbeing or personal support',
    heading: 'Connect with a person.',
    detail: 'Wellbeing questions need a human conversation. This guide does not assess risk or make support decisions.',
    source: 'Pine View Student Support Guide, Wellbeing support.',
    canSelfServe: false,
  },
  timetable: {
    label: 'Timetable or practical issue',
    heading: 'Check the prepared next step, then ask for help if it remains unresolved.',
    detail: 'Compare the timetable with your course information. A staff member can review a conflict or exception.',
    source: 'Pine View Student Support Guide, Study planning.',
    canSelfServe: false,
  },
} as const;

type PathwayId = keyof typeof pathways;

function pathwayId(value: string): PathwayId {
  if (value === 'study' || value === 'access' || value === 'wellbeing' || value === 'timetable') return value;
  throw new Error(`Unknown support pathway "${value}".`);
}

function TimetableHandoff() {
  const [example, setExample] = useState<(typeof directoryExamples)[number]>(directoryExamples[0]);
  const handoff = timetableHandoff(example);
  return <details className="timetable-handoff">
    <summary>Try a timetable hand-off</summary>
    <p>These are public directory examples, not your personal timetable. Nothing from onboarding is shared with this guide.</p>
    <label>Choose a directory example
      <select value={example.label} onChange={(event) => {
        const selected = directoryExamples[event.currentTarget.selectedIndex];
        if (!selected) throw new Error('No matching support directory example.');
        setExample(selected);
      }}>
        {directoryExamples.map(({ label }) => <option key={label}>{label}</option>)}
      </select>
    </label>
    <p role="status"><strong>Ask {handoff.team}.</strong> {handoff.reason} {handoff.kind === 'staffed-fallback' && 'A support person can verify the route without relying on the directory entry.'}</p>
  </details>;
}

export function SupportNavigator() {
  const [selected, setSelected] = useState<PathwayId>('study');
  const [resultVisible, setResultVisible] = useState(false);
  const [conversationPrepared, setConversationPrepared] = useState(false);
  const pathway = pathways[selected];

  return <section className="experience-card support-navigator" aria-labelledby="support-navigator-heading">
    <div className="experience-head">
      <div><p className="eyebrow">Find a next step</p><h2 id="support-navigator-heading">What would help right now?</h2></div>
      <span className="status-pill">PERSON-LED SUPPORT</span>
    </div>
    <label>Choose a topic
      <select value={selected} onChange={(event) => {
        setSelected(pathwayId(event.target.value));
        setResultVisible(false);
        setConversationPrepared(false);
      }}>
        {Object.entries(pathways).map(([id, option]) => <option key={id} value={id}>{option.label}</option>)}
      </select>
    </label>
    <button className="button button--primary" type="button" onClick={() => setResultVisible(true)}>Show a next step</button>
    {resultVisible && <div className="support-result" aria-live="polite">
      <h3>{pathway.heading}</h3>
      <p>{pathway.detail}</p>
      <details><summary>Review the guidance source</summary><p>{pathway.source}</p></details>
      {pathway.canSelfServe
        ? <a className="button button--secondary" href="#/student">Open your student space</a>
        : <div>
          <button className="button button--secondary" type="button" onClick={() => setConversationPrepared(true)}>Prepare for a conversation</button>
          {conversationPrepared && <p className="notice-inline" role="status">No message was sent. A support person remains the next step.</p>}
        </div>}
      {selected === 'timetable' && <TimetableHandoff />}
    </div>}
    <p className="small-note">This guide uses the topic you choose. It does not collect personal details or assess wellbeing.</p>
  </section>;
}
