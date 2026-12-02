import { useState } from 'react';
import { averageDifference, type ResearchObservation } from '../research';

const observations: ResearchObservation[] = [
  { location: 'Harbour edge', firstReading: 12, secondReading: 15 },
  { location: 'Estuary path', firstReading: 10, secondReading: 11 },
  { location: 'Ridge track', firstReading: 8, secondReading: 9 },
];

const sourceNotes = [
  { title: 'Community resilience field notes', summary: 'Community-led preparation relies on local context, relationships and the ability to adapt over time.' },
  { title: 'Coastal observation protocol', summary: 'Observations need a consistent method, clear units and enough context to interpret change.' },
  { title: 'Research partnership guide', summary: 'A project plan should identify contributors, review points and how findings will be shared.' },
];

export function ResearchWorkspace() {
  const [sourcesVisible, setSourcesVisible] = useState(false);
  const [analysisVisible, setAnalysisVisible] = useState(false);
  const [proposalVisible, setProposalVisible] = useState(false);

  return <div className="research-workspace">
    <section className="experience-card" aria-labelledby="research-discovery-heading">
      <div className="experience-head">
        <div><p className="eyebrow">Climate resilience project</p><h2 id="research-discovery-heading">Bring research context together.</h2></div>
        <span className="status-pill">RESEARCHER WORKSPACE</span>
      </div>
      <p>Explore a curated project notebook, example observations and a draft for researcher review.</p>
      <div className="actions">
        <button className="button button--secondary" type="button" aria-expanded={sourcesVisible} onClick={() => setSourcesVisible(!sourcesVisible)}>Find project sources</button>
        <button className="button button--secondary" type="button" aria-expanded={analysisVisible} onClick={() => setAnalysisVisible(!analysisVisible)}>Review observations</button>
        <button className="button button--primary" type="button" aria-expanded={proposalVisible} onClick={() => setProposalVisible(!proposalVisible)}>Prepare grant or publication outline</button>
      </div>
      {sourcesVisible && <div className="source-list" aria-live="polite">
        {sourceNotes.map((source) => <article key={source.title}><h3>{source.title}</h3><p>{source.summary}</p></article>)}
      </div>}
      {sourcesVisible && <details>
        <summary>What if a current policy is missing?</summary>
        <p>No approved funding or ethics policy is in this example notebook. Ask Research Services for the current source before relying on any deadline, eligibility rule or approval requirement. Do not infer it from project notes.</p>
      </details>}
      {analysisVisible && <div className="research-analysis" aria-live="polite">
        <h3>Example observation set</h3>
        <table>
          <caption>Two readings recorded for each location</caption>
          <thead><tr><th scope="col">Location</th><th scope="col">First</th><th scope="col">Second</th></tr></thead>
          <tbody>{observations.map((observation) => <tr key={observation.location}>
            <th scope="row">{observation.location}</th><td>{observation.firstReading}</td><td>{observation.secondReading}</td>
          </tr>)}</tbody>
        </table>
        <p>Mean difference across these observations: <strong>{averageDifference(observations).toFixed(1)}</strong>.</p>
        <p className="small-note">This calculation describes only the displayed example readings; it does not establish a research finding.</p>
        <details><summary>Inspect the prepared code example</summary>
          <pre><code>{`const differences = observations.map(({ firstReading, secondReading }) =>\n  secondReading - firstReading\n);\nconst meanDifference = differences.reduce((sum, value) => sum + value, 0) / differences.length;`}</code></pre>
        </details>
      </div>}
      {proposalVisible && <div className="research-proposal" aria-live="polite">
        <h3>Grant or publication outline</h3>
        <p><strong>Purpose:</strong> Bring together community perspectives and consistent observations to explore how local conditions change over time.</p>
        <p><strong>Approach:</strong> Agree the research question, method, contributors and permissions before interpreting the observations.</p>
        <p><strong>Potential contribution:</strong> Make local context and evidence easier to consider together.</p>
        <p><strong>Researcher review:</strong> Confirm the question, method, data permissions and interpretation before sharing or using this draft.</p>
        <details><summary>Review collaboration and compute considerations</summary>
          <ul>
            <li>Researchers agree the question, method, access and interpretation.</li>
            <li>Community partners review how their perspectives are represented.</li>
            <li>The displayed calculation runs in this page only; no compute job or external collaboration is started.</li>
          </ul>
        </details>
      </div>}
    </section>
    <aside className="sidebar-card">
      <p className="eyebrow">People and evidence</p>
      <h3>Researchers lead the work.</h3>
      <p>Sources and calculations stay inspectable. Research decisions, interpretation and collaboration remain with the research team.</p>
    </aside>
  </div>;
}
