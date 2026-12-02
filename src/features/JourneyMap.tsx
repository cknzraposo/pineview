import { useState } from 'react';
import { pageRoutes } from '../content/types';
import { hillDirectory, hillHref } from '../hill-routes';
import { journeyChapters, journeyStages } from '../journey-map';

export function JourneyMap() {
  const [selectedId, setSelectedId] = useState(journeyStages[0].id);
  const selected = journeyStages.find((stage) => stage.id === selectedId);
  if (!selected) throw new Error(`Unknown journey stage "${selectedId}".`);

  return <div className="journey-map">
    <p className="journey-map__disclosure">Pine View is a fictional university. The examples are prepared demonstrations, not live AI or connected university services.</p>
    <section aria-labelledby="journey-map-heading">
      <h2 id="journey-map-heading">Follow the student journey</h2>
      <p>Choose a stage to see the student experience and the people, technology and trust behind it. Support can matter at every stage.</p>
      <div className="journey-map__chapters">
        {journeyChapters.map((chapter) => <section className="journey-map__chapter" key={chapter}>
          <h3>{chapter}</h3>
          <ol className="journey-map__stages">
            {journeyStages.filter((stage) => stage.chapter === chapter).map((stage) => <li key={stage.id}>
              <button type="button" className="journey-map__stage" aria-pressed={selected.id === stage.id}
                onClick={() => setSelectedId(stage.id)}>
                <span className="journey-map__marker" aria-hidden="true" />
                <span>{stage.label}</span>
              </button>
            </li>)}
          </ol>
        </section>)}
      </div>
      <section className="journey-map__detail" aria-labelledby="journey-stage-heading" aria-live="polite">
        <p className="journey-map__status">{selected.status === 'prepared' ? 'Prepared example available' : 'Concept for exploration'}</p>
        <h3 id="journey-stage-heading">{selected.label}</h3>
        <dl className="journey-map__layers">
          <div><dt>Student experience</dt><dd>{selected.student}</dd></div>
          <div><dt>People and work</dt><dd>{selected.people}</dd></div>
          <div><dt>Possible agent support</dt><dd>{selected.opportunity}</dd></div>
          <div><dt>Digital foundations</dt><dd>{selected.foundations}</dd></div>
          <div><dt>Trust and human oversight</dt><dd>{selected.trust}</dd></div>
          {selected.value && <div><dt>Value hypothesis</dt><dd>{selected.value}</dd></div>}
        </dl>
        {'hill' in selected.portfolio
          ? <p><strong>Portfolio hill:</strong> <a href={hillHref(selected.portfolio.hill)}>{hillDirectory[selected.portfolio.hill].title}</a>.</p>
          : <p><strong>Adjacent discovery question:</strong> {selected.portfolio.question}</p>}
        {selected.links.length > 0 && <div className="journey-map__links">
          {selected.links.map((link) => <a key={link.page} href={`#/${pageRoutes[link.page]}`}>{link.label}</a>)}
        </div>}
      </section>
    </section>
    <section className="journey-map__connections" aria-labelledby="journey-connections-heading">
      <h2 id="journey-connections-heading">The university around the journey</h2>
      <p>Teaching, research and institutional services connect with student experiences in different ways; they are not stages every learner follows.</p>
      <ul>
        <li><a href="#/teaching">Explore teaching</a></li>
        <li><a href="#/research-workspace">Explore research</a></li>
        <li><a href="#/registry">Explore registry services</a></li>
      </ul>
    </section>
    <section className="journey-map__factory" aria-labelledby="journey-factory-heading">
      <h2 id="journey-factory-heading">From a human need to an AI factory</h2>
      <p>For each opportunity, teams can define the problem, choose approved knowledge and permissions, build and evaluate, seek approval, then observe and improve. People remain accountable throughout.</p>
      <p>Explore reusable patterns for grounded guidance, human-reviewed work and university-data insights, starting with the needs shown across this journey.</p>
      <p>This is an engineering approach to explore, not a deployed agent factory. Benefits would need to be measured before deciding whether to scale.</p>
      <div className="journey-map__links">
        <a href="#/pattern-library/use-cases">Explore the student lifecycle use cases</a>
        <a href="#/learn">Inspect the prepared code examples</a>
      </div>
    </section>
  </div>;
}
