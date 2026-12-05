import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { routeFromHash } from './routes';
import type { Page } from './routes';
import { hillDirectory, type HillId } from './hill-routes';
import { libraryCatalogue, libraryHeading, type LibraryEntry } from './library-routes';
import pages from 'virtual:pine-view-content';
import { MarkdownContent } from './content/markdown-content';
import { pageRoutes, type PageContent } from './content/types';
import { StudentGuide } from './features/StudentGuide';
import { TransformationDetails } from './features/TransformationDetails';
import { JourneyMap } from './features/JourneyMap';
import { LearningExamples } from './features/LearningExamples';
import { ApplicantNavigator } from './features/ApplicantNavigator';
import { OnboardingChecklist } from './features/OnboardingChecklist';
import { StudentWorkspace } from './features/StudentWorkspace';
import { TeachingStudio } from './features/TeachingStudio';
import { ResearchWorkspace } from './features/ResearchWorkspace';
import { RegistryAssistant } from './features/RegistryAssistant';
import { PresenterControls } from './features/PresenterControls';
import { SupportNavigator } from './features/SupportNavigator';
import { JourneyProvider, useJourney } from './features/JourneyProvider';
import type { ProgrammeId } from '../data/demo/prospective-student-guide/catalogue.ts';
import campusIllustration from './assets/pine-view-campus.svg';

const TransformationPortfolio = lazy(() => import('./features/TransformationPortfolio').then(({ TransformationPortfolio }) => ({ default: TransformationPortfolio })));
const OnboardingComparison = lazy(() => import('./features/OnboardingComparison').then(({ OnboardingComparison }) => ({ default: OnboardingComparison })));
const TransformationHill = lazy(() => import('./features/TransformationHill').then(({ TransformationHill }) => ({ default: TransformationHill })));
const PatternLibraryContent = lazy(() => import('./features/PatternLibraryContent'));

function focusMain(options?: FocusOptions) {
  const main = document.getElementById('main-content');
  if (!main) return;
  main.tabIndex = -1;
  main.focus(options);
}

function SiteHeader({ page, hill }: { page: Page; hill?: HillId }) {
  const studyPages = new Set<Page>(['study', 'climate', 'digital-futures', 'community-health']);
  return <header className="site-header">
    <div className="site-header__inner page-width">
      <a className="brand" href="#/" aria-label="Pine View University home">
        <span className="brand__mark" aria-hidden="true">pv.</span>
        <span><strong>Pine View</strong><small>University</small></span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#/study" aria-current={studyPages.has(page) ? 'page' : undefined}>Study</a>
        <a href="#/student-life" aria-current={page === 'student-life' ? 'page' : undefined}>Student life</a>
        <a href="#/support" aria-current={page === 'support' ? 'page' : undefined}>Support</a>
        <a href="#/research" aria-current={page === 'research' ? 'page' : undefined}>Research</a>
        <a href="#/demo" aria-current={page === 'demo' ? 'page' : undefined}>Student Guide</a>
        <a href="#/explore" aria-current={hill || page === 'transformation-portfolio' || page === 'onboarding-comparison' ? 'location' : page === 'explore' ? 'page' : undefined}>Transformation showcase</a>
        <a href="#/about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
      </nav>
    </div>
  </header>;
}

function SiteFooter() {
  return <footer className="site-footer">
    <div className="site-footer__inner page-width">
      <a className="footer-brand" href="#/">Pine View University</a>
      <p>A place to learn boldly and think ahead.</p>
      <nav aria-label="More information"><a href="#/staff">For colleagues</a><a href="#/explore">How we transform</a><a href="#/learn">Learning area</a><a href="#/pattern-library">Agentic AI Pattern Library</a><a href="#/glossary">NZ sector glossary</a><a href="#/about">About this demo</a><a href="https://github.com/cknzraposo/pineview">View on GitHub</a></nav>
    </div>
  </footer>;
}

function PageHero({ page }: { page: Pick<PageContent, 'eyebrow' | 'title' | 'description'> }) {
  return <header className="page-hero">
    <p className="page-eyebrow">{page.eyebrow}</p>
    <h1>{page.title}</h1>
    <p className="page-hero__description">{page.description}</p>
  </header>;
}

function UniversityPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--university">
    <section className="university-hero page-width">
      <div className="university-hero__copy">
        <p className="page-eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="university-hero__description">{page.description}</p>
        <div className="hero-actions">
          <a className="button button--primary" href="#/demo">Find your study path</a>
          <a className="text-link" href="#study-areas" onClick={(event) => {
            event.preventDefault();
            const target = document.getElementById('study-areas');
            target?.focus();
          }}>Explore study areas</a>
        </div>
        <a className="home-showcase-link" href="#/explore">Explore the transformation showcase</a>
        <p className="university-hero__note">Aotearoa New Zealand</p>
      </div>
      <figure className="campus-art">
        <img src={campusIllustration} alt="" />
        <figcaption><strong>A different view of tomorrow.</strong><span>Pine View campus</span></figcaption>
      </figure>
    </section>
    <div id="study-areas" tabIndex={-1} className="page-width">
      <MarkdownContent page={page} className="markdown-body--home" />
    </div>
  </main>;
}

function UniversityDirectoryPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--university-directory page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} className="markdown-body--directory" />
  </main>;
}

function GuidePage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--guide page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <StudentGuide />
  </main>;
}

function TransformationPage({ page, children, portfolio }: { page: PageContent; children?: ReactNode; portfolio?: 'directory' | 'comparison' }) {
  return <main id="main-content" className="page page--editorial page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    {portfolio && <Suspense fallback={<p role="status">Loading the hills.</p>}><TransformationPortfolio view={portfolio} /></Suspense>}
    {children && <Suspense fallback={<p role="status">Loading the example.</p>}>{children}</Suspense>}
  </main>;
}

function LearningPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--learning page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <LearningExamples />
  </main>;
}

function PatternLibraryPage({ page, entry }: { page: PageContent; entry?: LibraryEntry }) {
  return <main id="main-content" className="page page--pattern-library page-width">
    {entry && <nav className="library-breadcrumb" aria-label="Library location">
      <a href="#/pattern-library">Library overview</a>
      <a href={`#/${pageRoutes[page.id]}`}>Back to {page.title.toLowerCase()}</a>
    </nav>}
    <PageHero page={entry ? libraryHeading(entry) : page} />
    <Suspense fallback={<p role="status">Loading the library…</p>}>
      <PatternLibraryContent page={page} entry={entry} />
    </Suspense>
  </main>;
}

function ArticlePage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--article page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
  </main>;
}

function SupportPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--article page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <SupportNavigator />
  </main>;
}

function ProgrammePage({ page, programmeId }: { page: PageContent; programmeId: ProgrammeId }) {
  const { dispatch } = useJourney();
  return <main id="main-content" className="page page--article page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <p className="journey-cta">
      <a className="button button--primary" href="#/application" onClick={() => dispatch({ type: 'set-programme', programmeId })}>
        Follow the application journey
      </a>
    </p>
  </main>;
}

function ApplicationPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--journey page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <ApplicantNavigator />
  </main>;
}

function OnboardingPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--journey page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <OnboardingChecklist />
  </main>;
}

function StudentPage({ page }: { page: PageContent }) {
  return <main id="main-content" className="page page--journey page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <StudentWorkspace />
  </main>;
}

function StaffPage({ page }: { page: PageContent }) {
  const { state, dispatch } = useJourney();
  return <main id="main-content" className="page page--article page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    <section className="presenter-launch" aria-labelledby="presenter-launch-heading">
      <div>
        <p className="eyebrow">Executive walkthroughs</p>
        <h2 id="presenter-launch-heading">Show the story, not the setup.</h2>
        <p>Choose a repeatable university journey, jump between its stages and reset to a prepared starting point.</p>
      </div>
      <button id="presenter-launch-button" className="button button--primary" type="button" aria-expanded={state.presenterMode} aria-controls={state.presenterMode ? 'presenter-controls' : undefined} onClick={() => dispatch({ type: 'set-presenter-mode', enabled: !state.presenterMode })}>
        {state.presenterMode ? 'Close presenter tools' : 'Open presenter tools'}
      </button>
    </section>
  </main>;
}

function UniversityExperiencePage({ page, children }: { page: PageContent; children: ReactNode }) {
  return <main id="main-content" className="page page--journey page-width">
    <PageHero page={page} />
    <MarkdownContent page={page} />
    {children}
  </main>;
}

function PageContentView({ page }: { page: Page }) {
  const content = pages[page];
  if (content.id !== page) throw new Error(`Page content mismatch for "${page}".`);

  switch (content.template) {
    case 'university':
      if (page !== 'home') break;
      return <UniversityPage page={content} />;
    case 'university-directory':
      if (page !== 'study') break;
      return <UniversityDirectoryPage page={content} />;
    case 'journey':
      if (page === 'application') return <ApplicationPage page={content} />;
      if (page === 'onboarding') return <OnboardingPage page={content} />;
      if (page === 'student') return <StudentPage page={content} />;
      if (page === 'teaching') return <UniversityExperiencePage page={content}><TeachingStudio /></UniversityExperiencePage>;
      if (page === 'research-workspace') return <UniversityExperiencePage page={content}><ResearchWorkspace /></UniversityExperiencePage>;
      if (page === 'registry') return <UniversityExperiencePage page={content}><RegistryAssistant /></UniversityExperiencePage>;
      break;
    case 'guide':
      if (page !== 'demo') break;
      return <GuidePage page={content} />;
    case 'editorial':
      if (page === 'explore') return <TransformationPage page={content} portfolio="directory"><TransformationDetails /></TransformationPage>;
      if (page === 'onboarding-comparison') return <TransformationPage page={content}><OnboardingComparison /></TransformationPage>;
      if (page === 'transformation-portfolio') return <TransformationPage page={content} portfolio="comparison" />;
      break;
    case 'learning':
      if (page !== 'learn') break;
      return <LearningPage page={content} />;
    case 'pattern-library':
      return <PatternLibraryPage page={content} />;
    case 'article':
      if (page === 'journey-map') return <main id="main-content" className="page page--article page-width">
        <PageHero page={content} />
        <MarkdownContent page={content} />
        <JourneyMap />
      </main>;
      if (page === 'climate') return <ProgrammePage page={content} programmeId="climate" />;
      if (page === 'digital-futures') return <ProgrammePage page={content} programmeId="technology" />;
      if (page === 'community-health') return <ProgrammePage page={content} programmeId="health" />;
      if (page === 'staff') return <StaffPage page={content} />;
      if (page === 'support') return <SupportPage page={content} />;
      return <ArticlePage page={content} />;
  }
  throw new Error(`Page "${page}" uses an unsupported template "${content.template}".`);
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const route = routeFromHash(hash);
  const page = route.kind === 'page' ? route.page : route.kind === 'library' ? libraryCatalogue(route.entry) : 'explore';
  const display = route.kind === 'library' ? libraryHeading(route.entry) : pages[page];
  const title = route.kind === 'hill' ? `${hillDirectory[route.id].title} - ${route.view === 'decision' ? 'Decision brief' : 'Demo and delivery'}` : display.title;
  const descriptionText = route.kind === 'hill' ? 'Explore the decision and the prepared example for this transformation hill.' : display.description;
  const previousHash = useRef(hash);
  useEffect(() => {
    const onHashChange = () => { setHash(window.location.hash); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  useEffect(() => {
    document.title = `${title} | Pine View University`;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = descriptionText;
    if (previousHash.current !== hash) {
      previousHash.current = hash;
      focusMain({ preventScroll: true });
    }
  }, [descriptionText, hash, title]);

  return <JourneyProvider>
    <SiteExperience page={page} hill={route.kind === 'hill' ? route.id : undefined}>
      {route.kind === 'hill' ? <main id="main-content" className="page page-width">
        <Suspense fallback={<p role="status">Loading the hill.</p>}><TransformationHill id={route.id} view={route.view} /></Suspense>
      </main> : route.kind === 'library' ? <PatternLibraryPage page={pages[page]} entry={route.entry} /> : <PageContentView page={page} />}
    </SiteExperience>
  </JourneyProvider>;
}

function SiteExperience({ page, hill, children }: { page: Page; hill?: HillId; children: ReactNode }) {
  const { state } = useJourney();
  return <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        focusMain();
      }}>Skip to content</a>
      <aside className="demo-notice" aria-label="Demonstration notice">
        <p className="page-width">Pine View is an imagined university and an open demo of an agentic software factory. <a href="#/about">About this demo</a></p>
      </aside>
      <SiteHeader page={page} hill={hill} />
      {state.presenterMode && <PresenterControls page={page} />}
      {children}
      <SiteFooter />
  </>;
}
