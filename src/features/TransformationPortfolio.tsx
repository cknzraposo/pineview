import { transformationHills } from '../../data/demo/transformation-portfolio';
import { pageRoutes } from '../content/types';
import { IllustrativeCosts } from './IllustrativeCosts';

export function TransformationPortfolio() {
  return <section className="hill-register" aria-labelledby="hill-decisions">
    <h2 id="hill-decisions">Hill decisions</h2>
    <p>Every hill is still in discovery. The measures are examples, not observed outcomes. No hill has a cost estimate or approved budget. The cost example below shows a calculation only and does not apply to any hill.</p>
    <IllustrativeCosts />
    <ol className="hill-register__entries">
      {transformationHills.map((hill) =>
        <li key={hill.id}>
          <article aria-labelledby={`${hill.id}-title`}>
            <h3 id={`${hill.id}-title`}>{hill.title}</h3>
            <p>{hill.problem}</p>
            <p className="hill-register__decision"><strong>{hill.decision}.</strong> {hill.rationale}</p>
            <p><a href={`#/${pageRoutes[hill.page]}`}>Open the {hill.title.toLowerCase()} example</a></p>
            <details>
              <summary>Measures, costs and controls</summary>
              <dl className="hill-register__facts">
                <dt>Task to try</dt><dd>{hill.exercise}</dd>
                <dt>Measure</dt><dd>{hill.measure} Real baseline not established.</dd>
                <dt>Cost evidence to collect</dt><dd>{hill.costEvidence}</dd>
                <dt>People and limits</dt><dd>{hill.owner}. {hill.boundary}</dd>
                <dt>What carries forward</dt><dd>{hill.next}</dd>
              </dl>
            </details>
          </article>
        </li>)}
    </ol>
    <p><a href="#/journey-map">Return to the ten-stage student journey</a></p>
  </section>;
}
