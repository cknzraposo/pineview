import { useState } from 'react';
import { findProgrammes, programmeRoutes } from '../guide';
import type { Interest, Programme, StudyMode } from '../guide';

type LogEntry = { id: number; text: string };

export function StudentGuide() {
  const [interest, setInterest] = useState<Interest>('environment');
  const [mode, setMode] = useState<StudyMode>('online');
  const [results, setResults] = useState<Programme[] | null>(null);
  const [prospect, setProspect] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [unsupported, setUnsupported] = useState(false);

  function log(text: string) {
    setLogs((previous) => [...previous, { id: (previous.at(-1)?.id ?? 0) + 1, text }]);
  }

  function reset() {
    setInterest('environment');
    setMode('online');
    setResults(null);
    setProspect(false);
    setLogs([]);
    setUnsupported(false);
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const matches = findProgrammes(interest, mode);
    setResults(matches);
    log(`Matched ${matches.length} programme${matches.length === 1 ? '' : 's'} using selected preferences.`);
  }

  return <div className="demo-layout">
    <div>
      <section className="experience-card" aria-labelledby="guide-form-title">
        <div className="experience-head">
          <div><p className="eyebrow">Explore your options</p><h2 id="guide-form-title">What would you like to study?</h2></div>
          <span className="status-pill">GUIDED EXPERIENCE</span>
        </div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <label>What interests you?
              <select value={interest} onChange={(event) => { setInterest(event.target.value as Interest); setResults(null); setProspect(false); }}>
                <option value="environment">Environment & climate</option><option value="health">Community health</option><option value="technology">Technology & digital</option>
              </select>
            </label>
            <label>Preferred study mode
              <select value={mode} onChange={(event) => { setMode(event.target.value as StudyMode); setResults(null); setProspect(false); }}>
                <option value="online">Online</option><option value="campus">On campus</option>
              </select>
            </label>
          </div>
          <button className="button button--primary" type="submit">Show study options</button>
        </form>
        <div aria-live="polite">
          {results && <section className="results" aria-label="Guide response">
            <p className="result-label">YOUR OPTIONS</p>
            {results.length === 0
              ? <p>No programme matches both selections. Try another study mode or ask an adviser for help. This guide does not assess whether you meet entry requirements.</p>
              : results.map((programme) =>
                <article className="result" key={programme.id}>
                  <h3><a href={programmeRoutes[programme.id]}>{programme.title}</a></h3>
                  <p>{programme.description}</p>
                  <p><strong>Why this fits:</strong> It matches your selected interest and {mode === 'online' ? 'online' : 'on-campus'} study mode.</p>
                  <details><summary>See where this information comes from</summary><p>{programme.source}</p><p>{programme.description} Study modes: {programme.modes.join(', ')}.</p></details>
                </article>)}
            <button type="button" className="button button--secondary" onClick={() => { setProspect(true); log('Adviser hand-off requested; no message or data was sent.'); }}>Ask an adviser for help</button>
            {prospect && <p className="notice-inline"><strong>Adviser hand-off:</strong> No contact details were collected and no adviser was contacted.</p>}
          </section>}
          {unsupported && <p className="notice-inline"><strong>Entry requirements question:</strong> The catalogue cannot assess whether you meet entry requirements or make an admissions decision. Please contact an admissions adviser.</p>}
        </div>
        <button className="subtle-button" type="button" onClick={() => { setUnsupported(true); log('An entry requirements question was referred to an admissions adviser.'); }}>Ask an admissions adviser about entry requirements</button>
      </section>
    </div>
    <aside className="demo-sidebar" aria-label="Guide controls">
      <section className="sidebar-card">
        <p className="eyebrow">Your role</p><h3>Prospective student</h3><p>Explore a study journey. No sign-in or application is involved.</p>
        <hr className="sidebar-divider" />
        <p className="eyebrow">Facilitator controls</p>
        <button className="button button--secondary full" type="button" onClick={reset}>Reset this experience</button>
        <p className="small-note">The reset clears this page’s in-memory state.</p>
      </section>
      <section className="sidebar-card" aria-live="polite">
        <p className="eyebrow">Recent activity</p>
        {logs.length ? <ol className="log">{logs.map((entry) => <li key={entry.id}>{entry.text}</li>)}</ol> : <p>No activity yet. Try the guide to see its steps.</p>}
      </section>
      <section className="sidebar-card sidebar-card--accent">
        <p className="eyebrow">Keep exploring</p><h3>Discover Pine View.</h3><p>Find the ideas and learning behind this experience.</p><a href="#/explore">Explore the transformation</a>
      </section>
    </aside>
  </div>;
}
