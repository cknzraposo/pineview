import { transformationHills } from '../../data/demo/transformation-portfolio';
import { hillDirectory, hillHref } from '../hill-routes';

export function TransformationPortfolio() {
  return <section className="hill-register" aria-labelledby="hill-decisions">
    <div className="hill-register__start">
      <h2 id="hill-decisions">Start with student onboarding</h2>
      <p>Follow one problem from first-week instructions to a decision about what to test. Choose the decision brief to see why, or demo and delivery to try the example and inspect its controls.</p>
      <div className="hill-actions">
        <a className="button button--primary" href={hillHref('student-onboarding')}>Start with student onboarding</a>
        <a className="hill-link" href={hillHref('student-onboarding', 'delivery')}>Start with demo and delivery</a>
      </div>
    </div>
    <h2>All five hills</h2>
    <p>Start anywhere. Each hill tests a different service change, and what one team learns may help another. Pine View is an imagined university. All five hills are in discovery; their examples are not measured results or pilot approvals.</p>
    <ol className="hill-register__entries">
      {transformationHills.map((hill) =>
        <li key={hill.id}>
          <article aria-labelledby={`${hill.id}-title`}>
            <h3 id={`${hill.id}-title`}>{hillDirectory[hill.id].title}</h3>
            <p>{hill.problem}</p>
            <p><strong>What would improve:</strong> {hill.outcome}</p>
            <p><strong>Example decision:</strong> {hill.decision}.</p>
            <div className="hill-actions">
              <a className="hill-link" href={hillHref(hill.id)} aria-label={`Decision brief: ${hillDirectory[hill.id].title}`}>Decision brief</a>
              <a className="hill-link" href={hillHref(hill.id, 'delivery')} aria-label={`Demo and delivery: ${hillDirectory[hill.id].title}`}>Demo and delivery</a>
            </div>
          </article>
        </li>)}
    </ol>
    <p><a href="#/journey-map">See where the hills fit in the ten-stage student journey</a></p>
  </section>;
}
