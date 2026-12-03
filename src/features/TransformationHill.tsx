import { transformationHills } from '../../data/demo/transformation-portfolio';
import { pageRoutes } from '../content/types';
import { hillDirectory, hillHref, type HillId, type HillView } from '../hill-routes';
import { IllustrativeCosts } from './IllustrativeCosts';

const records = import.meta.glob<string>(['../../scenarios/*/{scenario.md,evidence.yaml}', '!../../scenarios/prospective-student-guide/**'], {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
});

export function TransformationHill({ id, view }: { id: HillId; view: HillView }) {
  const hill = transformationHills.find((entry) => entry.id === id);
  if (!hill) throw new Error(`Missing transformation hill "${id}".`);
  const scenario = records[`../../scenarios/${id}/scenario.md`];
  const evidence = records[`../../scenarios/${id}/evidence.yaml`];
  if (!scenario || !evidence) throw new Error(`Missing records for transformation hill "${id}".`);

  return <div className="hill-page">
    <a className="hill-link" href="#/explore">All hills</a>
    <header className="page-hero">
      <h1>{hillDirectory[id].title}</h1>
      <p className="page-hero__description">{hill.problem}</p>
      <p><strong>Intended outcome:</strong> {hill.outcome}</p>
      <p><strong>Status: discovery only.</strong> {hill.decision}. No pilot is approved.</p>
    </header>
    <nav className="hill-page__views" aria-label="Hill views">
      <a href={hillHref(id)} aria-current={view === 'decision' ? 'page' : undefined}>
        <strong>Decision brief</strong><span>For university leaders</span>
      </a>
      <a href={hillHref(id, 'delivery')} aria-current={view === 'delivery' ? 'page' : undefined}>
        <strong>Demo and delivery</strong><span>For delivery practitioners</span>
      </a>
    </nav>
    {view === 'decision' ? <section aria-labelledby="hill-decision-heading">
      <h2 id="hill-decision-heading">What should the university do next?</h2>
      <p className="hill-register__decision"><strong>{hill.decision}.</strong> {hill.rationale}</p>
      <dl className="hill-register__facts">
        <dt>Accountable owner</dt><dd>{hill.owner} (illustrative role).</dd>
        <dt>Baseline and options</dt><dd>Real baseline not established. <strong>Illustrative comparison:</strong> {hill.measure}</dd>
        <dt>Guardrail</dt><dd>{hill.boundary}</dd>
        <dt>Evidence needed before a pilot</dt><dd>{hill.evidenceNeeded} Actual costs are not estimated.</dd>
      </dl>
    </section> : <section aria-labelledby="hill-delivery-heading">
      <h2 id="hill-delivery-heading">Try the prepared example</h2>
      <p>{hill.exercise}</p>
      <a className="button button--primary" href={`#/${pageRoutes[hillDirectory[id].demo]}`}>{hill.taskLabel}</a>
      <dl className="hill-register__facts">
        <dt>Inputs and scope</dt><dd>{hill.inputs}</dd>
        <dt>Controls and hand-off</dt><dd>{hill.boundary} Accountable owner: {hill.owner}.</dd>
        <dt>What the demo cannot establish</dt><dd>The example demonstrates a behaviour, not an institutional outcome or a live control. {hill.evidenceNeeded}</dd>
        <dt>Cost evidence to collect</dt><dd>{hill.costEvidence} No option is priced.</dd>
      </dl>
      <details>
        <summary>Scenario, evidence and patterns</summary>
        <ul>
          <li><a href={scenario} download={`${id}-scenario.md`}>Download the scenario record (Markdown)</a></li>
          <li><a href={evidence} download={`${id}-evidence.yaml`}>Download the evidence record (YAML)</a></li>
          <li><a href="#/pattern-library/patterns">Explore architecture patterns</a></li>
        </ul>
      </details>
      <IllustrativeCosts />
    </section>}
    {(id === 'staff-service-delivery' || id === 'student-onboarding') &&
      <nav className="hill-actions" aria-label="Adapt this decision">
        <a className="hill-link" href="#/pattern-library/decision-guide">Use the team exercise and decision record</a>
        {id === 'staff-service-delivery' && <a className="hill-link" href="#/learn">Trace the Registry requirement</a>}
      </nav>}
    <section className="hill-page__next" aria-labelledby="hill-next-heading">
      <h2 id="hill-next-heading">What carries forward</h2>
      <p>{hill.next}</p>
      <div className="hill-actions">
        <a className="hill-link" href="#/explore">Back to all hills</a>
        {hill.nextHill && <a className="hill-link" href={hillHref(hill.nextHill, view)}>Related hill: {hillDirectory[hill.nextHill].title}</a>}
      </div>
    </section>
  </div>;
}
