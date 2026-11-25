import { useState } from 'react';
import { programmes, type ProgrammeId } from '../../data/demo/prospective-student-guide/catalogue.ts';
import { useJourney } from './JourneyProvider';

const courseDesigns = {
  climate: {
    question: 'How can communities prepare for changing local conditions?',
    activity: 'Compare two community responses. Identify the evidence each uses, whose perspectives are included and one question that needs further investigation.',
    rubric: ['Uses evidence from the course sources', 'Recognises more than one perspective', 'Explains a next question'],
    source: 'Climate and Communities course guide, Topic 2: Community resilience.',
  },
  health: {
    question: 'What helps a community support wellbeing?',
    activity: 'Map a community wellbeing question, identify the people and services involved, then note which perspectives are missing.',
    rubric: ['Connects wellbeing to its context', 'Uses course evidence', 'Identifies a limitation or next question'],
    source: 'Community Health course guide, Topic 2: Community wellbeing.',
  },
  technology: {
    question: 'How should a digital service make its boundaries clear?',
    activity: 'Review a digital service scenario. Describe who it serves, what it can access and where a person should remain responsible.',
    rubric: ['Identifies users and context', 'Explains a boundary', 'Supports the proposal with course material'],
    source: 'Digital Futures course guide, Topic 2: Responsible technology.',
  },
} as const;

type ReviewState = 'draft' | 'accepted' | 'revise' | 'rejected';

function programmeId(value: string): ProgrammeId {
  if (value === 'climate' || value === 'health' || value === 'technology') return value;
  throw new Error(`Unknown course "${value}".`);
}

export function TeachingStudio() {
  const { state, dispatch } = useJourney();
  const selectedProgramme = state.programmeId;
  const [review, setReview] = useState<ReviewState>('draft');
  const design = courseDesigns[selectedProgramme];

  return <section className="experience-card" aria-labelledby="course-design-heading">
    <div className="experience-head">
      <div><p className="eyebrow">Course design studio</p><h2 id="course-design-heading">Prepare a learning activity.</h2></div>
      <span className="status-pill">ACADEMIC REVIEW</span>
    </div>
    <label>Choose a course
      <select value={selectedProgramme} onChange={(event) => {
      dispatch({ type: 'set-programme', programmeId: programmeId(event.target.value) });
        setReview('draft');
      }}>
        {programmes.map((programme) => <option key={programme.id} value={programme.id}>{programme.title}</option>)}
      </select>
    </label>
    <div className="teaching-draft">
      <p className="eyebrow">Course question</p><p>{design.question}</p>
      <h3>Activity draft</h3><p>{design.activity}</p>
      <h3>Review criteria</h3>
      <ul>{design.rubric.map((criterion) => <li key={criterion}>{criterion}</li>)}</ul>
      <details><summary>Inspect course grounding</summary><p>{design.source}</p></details>
    </div>
    <div className="actions">
      <button className="button button--primary" type="button" onClick={() => setReview('accepted')}>Accept for review</button>
      <button className="button button--secondary" type="button" onClick={() => setReview('revise')}>Request a revision</button>
      <button className="button button--secondary" type="button" onClick={() => setReview('rejected')}>Reject this draft</button>
    </div>
    <p className="notice-inline" aria-live="polite">
      {review === 'draft' && 'A teaching team reviews every activity before it is used.'}
      {review === 'accepted' && 'Accepted for this session. No course material was changed or published.'}
      {review === 'revise' && 'Revision requested for this session. The academic remains responsible for the final material.'}
      {review === 'rejected' && 'Draft rejected for this session. Nothing was published.'}
    </p>
  </section>;
}
