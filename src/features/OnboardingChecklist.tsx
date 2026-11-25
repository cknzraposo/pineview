import { onboardingTasks } from '../journey';
import { applicationPresets } from '../journey-data';
import { useJourney } from './JourneyProvider';

export function OnboardingChecklist() {
  const { state, dispatch } = useJourney();
  const application = applicationPresets[state.applicationPresetId];
  const ready = application.canContinue;
  const completed = onboardingTasks.filter((task) => state.completedTaskIds.includes(task.id)).length;
  const allComplete = completed === onboardingTasks.length;

  return <div className="demo-layout">
    <section className="experience-card" aria-labelledby="onboarding-heading">
      <div className="experience-head">
        <div><p className="eyebrow">Getting ready to start</p><h2 id="onboarding-heading">Your first-week checklist</h2></div>
        <span className="status-pill">{ready ? 'STARTING UNIVERSITY' : 'WAITING FOR APPLICATION'}</span>
      </div>
      {!ready && <p className="notice-inline">Your application needs attention before onboarding can continue. <a href="#/application">Review application status</a>.</p>}
      <p>{completed} of {onboardingTasks.length} steps complete</p>
      <progress className="journey-progress" max={onboardingTasks.length} value={completed} aria-label="Onboarding progress" />
      <ul className="checklist">
        {onboardingTasks.map((task) => {
          const checked = state.completedTaskIds.includes(task.id);
          return <li key={task.id}>
            <label className="checklist__item">
              <input
                type="checkbox"
                checked={checked}
                disabled={!ready}
                onChange={() => dispatch({ type: 'toggle-onboarding-task', taskId: task.id })}
              />
              <span><strong>{task.label}</strong><small>{task.detail}</small></span>
            </label>
          </li>;
        })}
      </ul>
      {ready && allComplete
        ? <a className="button button--primary" href="#/student">Open your student space</a>
        : <p className="small-note">{ready ? 'Complete the checklist to open your student space.' : 'The checklist will be available when the application is ready.'}</p>}
    </section>
    <aside className="demo-sidebar" aria-label="Onboarding controls">
      <section className="sidebar-card">
        <p className="eyebrow">Connected preparation</p>
        <h3>One next step at a time.</h3>
        <p>Enrolment, course access, timetable and orientation come together in one place.</p>
        <a href="#/application">Back to application status</a>
      </section>
      <section className="sidebar-card">
        <p className="eyebrow">Facilitator controls</p>
        <button className="button button--secondary full" type="button" onClick={() => dispatch({ type: 'reset' })}>Reset this journey</button>
      </section>
    </aside>
  </div>;
}
