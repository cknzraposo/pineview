import { useState } from 'react';
import { intakeExamples, readinessExamples } from '../../data/demo/student-onboarding/examples';
import { assessReadiness, compareModelledOptions, onboardingCriteria, onboardingSteps } from '../onboarding';
import { IllustrativeCosts } from './IllustrativeCosts';

const model = compareModelledOptions(intakeExamples);
const { gainOverCurrentPoints, gainOverChecklistPoints } = onboardingCriteria;

export function OnboardingComparison() {
  const [example, setExample] = useState(readinessExamples[0]);
  const result = assessReadiness(example.allowed, example.snapshots);
  const nextStep = result.access === 'allowed' ? result.steps.find(({ status }) => status !== 'confirmed') : undefined;

  return <div className="onboarding-comparison">
    <section aria-labelledby="compare-onboarding">
      <h2 id="compare-onboarding">Compare three ways to get ready</h2>
      <p>The first two options give the same instructions in every case. Only the read-only example responds to the selected status.</p>
      <label className="onboarding-comparison__picker">
        <span>Choose an example status</span>
        <select value={example.label} onChange={(event) => {
          const selected = readinessExamples[event.currentTarget.selectedIndex];
          if (!selected) throw new Error('No matching onboarding example.');
          setExample(selected);
        }}>
          {readinessExamples.map(({ label }) => <option key={label}>{label}</option>)}
        </select>
      </label>
      <div className="onboarding-comparison__grid">
        <section aria-labelledby="current-instructions">
          <h3 id="current-instructions">Current instructions</h3>
          <p>Students look in separate places without a single view of what is next.</p>
          <ul>
            <li>Offer email: find enrolment instructions.</li>
            <li>Student portal: check your timetable and courses.</li>
            <li>Welcome page: find an orientation activity.</li>
          </ul>
          <p>If instructions disagree, ask student support which team to contact.</p>
        </section>
        <section aria-labelledby="static-checklist">
          <h3 id="static-checklist">Improved static checklist</h3>
          <p>One list shows the order and who can help. It does not show individual status.</p>
          <ol>
            {onboardingSteps.map(({ id, label, owner }) => <li key={id}>{label}. <small>{owner}</small></li>)}
          </ol>
          <p>Course registration comes first; confirm enrolment is complete before relying on your timetable or course access.</p>
        </section>
        <section className="onboarding-comparison__live" aria-labelledby="read-only-view">
          <h3 id="read-only-view">Read-only readiness view</h3>
          <div role="status">
            {result.access === 'denied'
              ? <p><strong>Record not shown.</strong> The example could not verify access. Contact student support to check access.</p>
              : result.ready
                ? <p><strong>Ready in this example.</strong> All {onboardingSteps.length} essential steps have current confirmations.</p>
                : <p><strong>Readiness not confirmed.</strong> {nextStep && <>Start with {nextStep.step.owner}: {nextStep.step.label.toLowerCase()}.</>}</p>}
          </div>
          {result.access === 'allowed' && <ul>
            {result.steps.map(({ step, status, reason }) => <li key={step.id}>
              {step.label} <strong>({status})</strong><small>{reason} {step.owner}.</small>
            </li>)}
          </ul>}
        </section>
      </div>
      <p className="notice-inline"><a href="#/support">Explore the staffed support route</a>. A person checks unresolved steps. This demo does not contact anyone, verify identity or update records.</p>
    </section>

    <section aria-labelledby="modelled-intakes">
      <h2 id="modelled-intakes">What would change across an intake?</h2>
      <p>These invented intake figures are not observed outcomes. Readiness means all {onboardingSteps.length} essential steps completed by the first scheduled teaching day.</p>
      <div className="onboarding-comparison__grid">
        {(['current', 'checklist', 'readOnly'] as const).map((id) => {
          const input = intakeExamples[id];
          const rate = model.rates[id];
          return <section key={id} aria-label={input.label}>
            <h3>{input.label}</h3>
            <dl className="onboarding-comparison__measures">
              <dt>Ready by first teaching day</dt>
              <dd>{rate === null ? 'Not established' : `${input.ready} of ${input.students} (${rate}%)`}</dd>
              <dt>Staff support time per intake</dt><dd>{input.supportHours} hours</dd>
            </dl>
          </section>;
        })}
      </div>
      <p>Actual costs are not established. A pilot would need to account for setup, upkeep, staff support and any platform running costs. Released support time is capacity, not a cash saving. No AI is used in this example.</p>
      <IllustrativeCosts />
      <div className="onboarding-comparison__decision">
        <h3>Decision: discovery only</h3>
        <p>The model points to {model.candidate === 'checklist' ? 'the improved static checklist' : model.candidate === 'read-only' ? 'the read-only view' : 'neither option'} as the next option to investigate, not an approved pilot.</p>
        <p>The illustrative readiness target is at least {gainOverCurrentPoints} percentage points above current instructions. The read-only view must add at least {gainOverChecklistPoints} points over the static checklist to justify investigating its added complexity. The dollar example does not inform this decision.</p>
        <p>Before requesting a pilot, the service owner needs a measured baseline, a funded cost envelope, representative accessibility evidence and signed-off privacy and access controls. No option advances if it shows false readiness or exposes an unauthorised record.</p>
      </div>
      <details>
        <summary>Inspect optional platform mappings</summary>
        <p>Explore these only if the read-only approach can justify the added cost and risk. Neither service is connected in this example.</p>
        <ul>
          <li><a href="https://learn.microsoft.com/en-us/entra/identity-platform/v2-overview">What is the Microsoft identity platform?</a> An option for student sign-in. Check tenant and account fit; the university still has to enforce record access.</li>
          <li><a href="https://learn.microsoft.com/en-us/power-automate/overview-cloud">Overview of cloud flows</a> Power Automate is an option for coordinating approved reads. Check approved interfaces, connectors and permissions before deciding.</li>
        </ul>
        <p>Sources checked 2 December 2026. These are conditional design options, not entitlements. EES is an illustrative agreement assumption; no education tier, add-on or capacity is assumed for students or supporting staff. Validate commercial requirements separately.</p>
      </details>
    </section>
  </div>;
}
