import { useState } from 'react';

export function TransformationDetails() {
  const [view, setView] = useState<'current' | 'frontier'>('frontier');
  return <div className="transformation-details">
    <section aria-labelledby="comparison-heading">
      <div className="toggle" role="group" aria-label="Compare ways of working">
        <button type="button" className={view === 'current' ? 'selected' : ''} aria-pressed={view === 'current'} onClick={() => setView('current')}>Today</button>
        <button type="button" className={view === 'frontier' ? 'selected' : ''} aria-pressed={view === 'frontier'} onClick={() => setView('frontier')}>A possible future</button>
      </div>
      <div className="comparison">
        <h3 id="comparison-heading">{view === 'current' ? 'Fragmented and manual' : 'Connected, with people accountable'}</h3>
        <p>{view === 'current'
          ? 'A learner searches a catalogue, compares information across pages and waits for an adviser to clarify an uncertain answer.'
          : 'A guide explains options using a curated catalogue. An adviser remains responsible for advice, eligibility and decisions.'}</p>
      </div>
    </section>
  </div>;
}
