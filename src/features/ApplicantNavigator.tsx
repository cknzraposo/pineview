import { useState } from 'react';
import { programmes } from '../../data/demo/prospective-student-guide/catalogue.ts';
import { applicationPresets } from '../journey-data';
import type { ApplicationPresetId } from '../journey';
import { useJourney } from './JourneyProvider';

const presetOptions = [
  { id: 'ready', label: 'Ready to start' },
  { id: 'missing', label: 'One item is needed' },
  { id: 'review', label: 'Staff review needed' },
] as const;

function applicationPresetId(value: string): ApplicationPresetId {
  if (value === 'ready' || value === 'missing' || value === 'review') return value;
  throw new Error(`Unknown application scenario "${value}".`);
}

export function ApplicantNavigator() {
  const { state, dispatch } = useJourney();
  const [helpRequested, setHelpRequested] = useState(false);
  const preset = applicationPresets[state.applicationPresetId];
  const programme = programmes.find((item) => item.id === state.programmeId);
  if (!programme) throw new Error(`Unknown programme "${state.programmeId}".`);

  return <div className="demo-layout">
    <div>
      <section className="experience-card" aria-labelledby="application-heading">
        <div className="experience-head">
          <div><p className="eyebrow">Applicant journey</p><h2 id="application-heading">{preset.stage}</h2></div>
          <span className="status-pill">{preset.label}</span>
        </div>
        <p>{preset.summary}</p>
        <dl className="journey-facts">
          <div><dt>Application</dt><dd>PV-1042</dd></div>
          <div><dt>Programme</dt><dd>{programme.title}</dd></div>
        </dl>
        <h3>Application items</h3>
        <ul className="requirement-list">
          {preset.requirements.map((requirement) =>
            <li key={requirement.id}>
              <span>{requirement.label}</span>
              <strong className={`requirement-status requirement-status--${requirement.status.toLowerCase().replace(' ', '-')}`}>
                {requirement.status}
              </strong>
            </li>)}
        </ul>
        <div aria-live="polite">
          {preset.canContinue
            ? <div className="next-step">
              <p><strong>Next step:</strong> Prepare for your first week.</p>
              <a className="button button--primary" href="#/onboarding">Prepare to start</a>
            </div>
            : <div className="next-step">
              <p><strong>Next step:</strong> {preset.nextAction}</p>
              <button className="button button--secondary" type="button" onClick={() => setHelpRequested(true)}>
                Ask an adviser to review this item
              </button>
              {helpRequested && <p className="notice-inline">This demo has not sent a message or changed an application record.</p>}
            </div>}
        </div>
      </section>
    </div>
    <aside className="demo-sidebar" aria-label="Application journey information">
      <details className="sidebar-card facilitator-controls">
        <summary>Presenter controls</summary>
        <label>Application scenario
          <select value={state.applicationPresetId} onChange={(event) => {
            dispatch({ type: 'set-application-preset', presetId: applicationPresetId(event.target.value) });
            setHelpRequested(false);
          }}>
            {presetOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </label>
        <button className="button button--secondary full" type="button" onClick={() => {
          dispatch({ type: 'reset' });
          setHelpRequested(false);
        }}>Reset journey</button>
      </details>
      <section className="sidebar-card">
        <p className="eyebrow">People stay responsible</p>
        <h3>Guidance, not a decision.</h3>
        <p>The navigator explains status and next steps. Staff handle judgement, eligibility and exceptions.</p>
      </section>
    </aside>
  </div>;
}
