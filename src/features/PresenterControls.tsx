import { pageIds, pageRoutes, type PageId } from '../content/types';
import { useJourney } from './JourneyProvider';
import { walkthroughs } from '../walkthroughs';
import type { WalkthroughId } from '../journey';

function parseWalkthroughId(value: string): WalkthroughId {
  if (value === 'prospect-to-student' || value === 'student-learning' || value === 'academic-services' || value === 'research') return value;
  throw new Error(`Unknown walkthrough "${value}".`);
}

function parsePageId(value: string): PageId {
  const page = pageIds.find((candidate) => candidate === value);
  if (page) return page;
  throw new Error(`Unknown walkthrough stage "${value}".`);
}

function navigateTo(page: PageId) {
  const route = pageRoutes[page];
  window.location.hash = route ? `#/${route}` : '#/';
}

function stageLabel(page: PageId): string {
  const labels: Partial<Record<PageId, string>> = {
    demo: 'Student Guide',
    climate: 'Climate and Communities',
    application: 'Application',
    onboarding: 'Getting ready to start',
    student: 'Student space',
    support: 'Student support',
    teaching: 'Course design studio',
    registry: 'Registry service',
    'research-workspace': 'Research workspace',
  };
  return labels[page] ?? page.replaceAll('-', ' ');
}

export function PresenterControls({ page }: { page: PageId }) {
  const { state, dispatch } = useJourney();
  const walkthrough = walkthroughs[state.walkthroughId];
  const stage = walkthrough.stages.includes(page) ? page : walkthrough.startPage;

  function startSelectedWalkthrough() {
    dispatch({
      type: 'start-walkthrough',
      walkthroughId: state.walkthroughId,
      programmeId: walkthrough.programmeId,
      applicationPresetId: walkthrough.applicationPresetId,
      completedTaskIds: walkthrough.completedTaskIds,
    });
    navigateTo(walkthrough.startPage);
  }

  return <aside id="presenter-controls" className="presenter-toolbar" aria-label="Presenter controls">
    <div className="presenter-toolbar__inner page-width">
      <div className="presenter-toolbar__intro">
        <p className="eyebrow">Presenter tools</p>
        <p><strong>{walkthrough.persona}</strong><span>{walkthrough.outcome}</span></p>
      </div>
      <label>Presenter persona and scenario
        <select autoFocus value={state.walkthroughId} onChange={(event) => dispatch({
          type: 'select-walkthrough',
          walkthroughId: parseWalkthroughId(event.target.value),
        })}>
          {Object.entries(walkthroughs).map(([id, option]) => <option key={id} value={id}>{option.persona} - {option.label}</option>)}
        </select>
      </label>
      <label>Jump to stage
        <select value={stage} onChange={(event) => navigateTo(parsePageId(event.target.value))}>
          {walkthrough.stages.map((pageId) => <option key={pageId} value={pageId}>{stageLabel(pageId)}</option>)}
        </select>
      </label>
      <div className="presenter-toolbar__actions">
        <button className="button button--primary" type="button" onClick={startSelectedWalkthrough}>Start walkthrough</button>
        <button className="button button--secondary" type="button" onClick={startSelectedWalkthrough}>Reset walkthrough</button>
        <button className="subtle-button" type="button" onClick={() => {
          dispatch({ type: 'set-presenter-mode', enabled: false });
          const launch = document.getElementById('presenter-launch-button');
          const main = document.getElementById('main-content');
          if (launch) launch.focus();
          else if (main) {
            main.tabIndex = -1;
            main.focus();
          }
        }}>Close presenter tools</button>
      </div>
    </div>
  </aside>;
}
