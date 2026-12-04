import { useState } from 'react';
import { programmes } from '../../data/demo/prospective-student-guide/catalogue.ts';
import { useJourney } from './JourneyProvider';

const registryCases = {
  routine: {
    label: 'Course information request',
    category: 'Routine information',
    policy: 'Before the published change date, a course can be removed without an academic record. After that date it becomes a withdrawal, which can stay on the academic record and affect fees. Approved changes are confirmed through the published course information.',
    response: 'I can help you find the current course information and key dates. Please check the published course page and change dates before making a change to your study plan, because withdrawing later can affect your record and fees.',
    needsReview: false,
  },
  exception: {
    label: 'Late supporting information',
    category: 'Needs staff judgement',
    policy: 'Requests outside the published process, such as a late withdrawal with supporting information, need a staff member to review the circumstances and explain the available options, including any effect on the record or fees.',
    response: 'Your request needs a person to review it. A staff member will check the information and explain what can happen next.',
    needsReview: true,
  },
} as const;

type RegistryCaseId = keyof typeof registryCases;
type RegistryMode = 'manual' | 'assisted' | 'controlled';

function registryCaseId(value: string): RegistryCaseId {
  if (value === 'routine' || value === 'exception') return value;
  throw new Error(`Unknown registry case "${value}".`);
}

function registryMode(value: string): RegistryMode {
  if (value === 'manual' || value === 'assisted' || value === 'controlled') return value;
  throw new Error(`Unknown registry workflow stage "${value}".`);
}

export function RegistryAssistant() {
  const { state } = useJourney();
  const [caseId, setCaseId] = useState<RegistryCaseId>('routine');
  const [mode, setMode] = useState<RegistryMode>('manual');
  const [actionApproved, setActionApproved] = useState(false);
  const [localActionApplied, setLocalActionApplied] = useState(false);
  const [staffRouted, setStaffRouted] = useState(false);
  const selectedCase = registryCases[caseId];
  const programme = programmes.find((item) => item.id === state.programmeId);
  if (!programme) throw new Error(`Unknown programme "${state.programmeId}".`);

  return <div className="demo-layout">
    <section className="experience-card" aria-labelledby="registry-heading">
      <div className="experience-head">
        <div><p className="eyebrow">Registry service</p><h2 id="registry-heading">Prepare a response with context.</h2></div>
        <span className="status-pill">{selectedCase.category}</span>
      </div>
      <label>Choose a service case
        <select value={caseId} onChange={(event) => {
          setCaseId(registryCaseId(event.target.value));
          setMode('manual');
          setActionApproved(false);
          setLocalActionApplied(false);
          setStaffRouted(false);
        }}>
          {Object.entries(registryCases).map(([id, registryCase]) => <option key={id} value={id}>{registryCase.label}</option>)}
        </select>
      </label>
      <label>Workflow stage
        <select value={mode} onChange={(event) => setMode(registryMode(event.target.value))}>
          <option value="manual">Manual review</option>
          <option value="assisted">Assisted preparation</option>
          <option value="controlled">Controlled local action</option>
        </select>
      </label>
      {mode === 'manual' && <div className="registry-context">
        <h3>Manual process</h3>
        <ol>
          <li>Open the registry handbook and search for the relevant guidance.</li>
          <li>Compare the guidance with the case context.</li>
          <li>Draft a response and ask a colleague to review exceptions.</li>
        </ol>
        <button className="button button--secondary" type="button" onClick={() => setMode('assisted')}>Find guidance with assistance</button>
      </div>}
      {mode !== 'manual' && <div className="registry-context">
        <h3>Related learner context</h3>
        <p>Application PV-1042 · {programme.title}</p>
        <h3>Relevant guidance</h3><p>{selectedCase.policy}</p>
        <details><summary>View source</summary><p>Pine View Registry Handbook, Service guidance, section 4.</p></details>
        <div className="registry-response">
          <h3>Prepared response</h3><p>{selectedCase.response}</p>
        </div>
      </div>}
      {mode === 'assisted' && <div className="registry-next-step">
        <p>The prepared output is for staff review. People remain responsible for guidance and exceptions.</p>
        {selectedCase.needsReview
          ? <button className="button button--primary" type="button" onClick={() => setStaffRouted(true)}>Route for staff decision</button>
          : <button className="button button--primary" type="button" onClick={() => setMode('controlled')}>Review a low-risk local action</button>}
        {staffRouted && <p className="notice-inline" aria-live="polite">The case is flagged for a staff decision. No response was sent and no case record changed.</p>}
      </div>}
      {mode === 'controlled' && (selectedCase.needsReview
        ? <div className="notice-inline">
          This case needs staff judgement. A controlled action is not available.
          <button className="button button--secondary" type="button" onClick={() => setStaffRouted(true)}>Route for staff decision</button>
          {staffRouted && <p aria-live="polite">The case is flagged for a staff decision. No response was sent and no case record changed.</p>}
        </div>
        : <div className="registry-review">
          <label className="checklist__item">
            <input type="checkbox" checked={actionApproved} disabled={localActionApplied} onChange={(event) => setActionApproved(event.target.checked)} />
            <span><strong>Approve the local review flag</strong><small>This changes only the visible page state for this session.</small></span>
          </label>
          <button className="button button--primary" type="button" disabled={!actionApproved || localActionApplied} onClick={() => setLocalActionApplied(true)}>Apply approved local action</button>
          {localActionApplied && <p className="notice-inline" aria-live="polite">Local review flag applied for this session. No registry record changed and no response was sent.</p>}
        </div>)}
    </section>
    <aside className="sidebar-card">
      <p className="eyebrow">Human review</p>
      <h3>People decide what happens next.</h3>
      <p>The assistant gathers context and prepares a draft. Staff check the guidance, handle exceptions and approve any response.</p>
    </aside>
  </div>;
}
