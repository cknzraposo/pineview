import { transformationHills } from '../../data/demo/transformation-portfolio';
import { hillDirectory, hillHref } from '../hill-routes';
import { journeyStages } from '../journey-map';

export function TransformationPortfolio({ view }: { view: 'directory' | 'comparison' }) {
  const compare = view === 'comparison';
  return <section className="hill-register" aria-labelledby="hill-decisions">
    <h2 id="hill-decisions">{compare ? 'Compare the five discovery decisions' : 'All five hills'}</h2>
    <ol className="hill-register__entries">
      {transformationHills.map((hill) =>
        <li key={hill.id}>
          <article aria-labelledby={`${hill.id}-title`}>
            <h3 id={`${hill.id}-title`}>{hillDirectory[hill.id].title}</h3>
            {!compare && <><p>{hill.problem}</p><p><strong>What would improve:</strong> {hill.outcome}</p></>}
            <p><strong>Example decision:</strong> {hill.decision}.</p>
            {compare && <dl className="hill-register__facts">
              <dt>Why</dt><dd>{hill.rationale}</dd>
              <dt>Accountable role</dt><dd>{hill.owner}</dd>
              <dt>Evidence still needed</dt><dd>{hill.evidenceNeeded}</dd>
            </dl>}
            <div className="hill-actions">
              <a className="hill-link" href={hillHref(hill.id)} aria-label={`Decision brief: ${hillDirectory[hill.id].title}`}>Decision brief</a>
              <a className="hill-link" href={hillHref(hill.id, 'delivery')} aria-label={`Demo and delivery: ${hillDirectory[hill.id].title}`}>Demo and delivery</a>
            </div>
          </article>
        </li>)}
    </ol>
    <p><a href="#/journey-map">See where the hills fit in the {journeyStages.length}-stage student journey</a></p>
  </section>;
}
