import guideSource from '../guide.ts?raw';
import guideTests from '../guide.test.ts?raw';
import catalogueSource from '../../data/demo/prospective-student-guide/catalogue.ts?raw';

export function LearningExamples() {
  return <section className="learning-examples" aria-label="Source examples">
    <details className="source-view"><summary>View the matching rules</summary><pre><code>{guideSource}</code></pre></details>
    <details className="source-view"><summary>View the programme catalogue</summary><pre><code>{catalogueSource}</code></pre></details>
    <details className="source-view"><summary>View the focused tests</summary><pre><code>{guideTests}</code></pre></details>
  </section>;
}
