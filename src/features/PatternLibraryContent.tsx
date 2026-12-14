import { useState } from 'react';
import problemStatementSkillUrl from '../../.github/skills/problem-statement/SKILL.md?url&no-inline';
import serviceWorkshopSkillUrl from '../../.github/skills/service-workshop/SKILL.md?url&no-inline';
import comparisonDesignSkillUrl from '../../.github/skills/comparison-design/SKILL.md?url&no-inline';
import reviewEvidenceSkillUrl from '../../.github/skills/review-evidence/SKILL.md?url&no-inline';
import transformationHillSkillUrl from '../../.github/skills/transformation-hill/SKILL.md?url&no-inline';
import humanAgentResponsibilityModelSkillUrl from '../../.github/skills/human-agent-responsibility-model/SKILL.md?url&no-inline';
import microsoftCapabilityMappingSkillUrl from '../../.github/skills/microsoft-capability-mapping/SKILL.md?url&no-inline';
import qualityGateAuditSkillUrl from '../../.github/skills/quality-gate-audit/SKILL.md?url&no-inline';
import decisionRecord from '../../docs/decision-and-test-record.md?raw';
import decisionRecordUrl from '../../docs/decision-and-test-record.md?url&no-inline';
import { MarkdownContent } from '../content/markdown-content';
import { readLibraryContent, requireLibraryEntry } from '../content/library-content';
import { slugifyHeading } from '../content/anchors';
import { pageRoutes, patternLibraryPages, type PageContent } from '../content/types';
import { hillDirectory, hillHref } from '../hill-routes';
import { casePatterns, isCaseId, libraryHeading, libraryHref, libraryPatterns, libraryStage, patternIds, type CaseId, type LibraryEntry, type PatternId } from '../library-routes';
import { journeyStages } from '../journey-map';
import pages from 'virtual:pine-view-content';

const library = readLibraryContent(pages);
const patternLink = (id: PatternId) => `[${libraryPatterns[id].title}](${libraryHref({ kind: 'pattern', id })})`;
const caseLink = (id: CaseId) => `[${libraryStage(id).label}](${libraryHref({ kind: 'case', id })})`;

function libraryPresentation(page: PageContent, entry?: LibraryEntry): PageContent {
  if (!entry) {
    if (page.id === 'architecture-patterns') return {
      ...page,
      body: `Choose by the task, not the technology. Each page explains what to try and what the example cannot prove.\n\n${patternIds.map((id) => {
        const pattern = libraryPatterns[id];
        return `## ${pattern.title}\n\n${pattern.task}\n\n**Start simpler:** ${pattern.simpler}\n\n**Rule it out if:** ${pattern.ruleOut}\n\n[Open ${pattern.title.toLowerCase()}](${libraryHref({ kind: 'pattern', id })})`;
      }).join('\n\n')}\n\n## What teams can share\n\n${library.sharedFoundations}`,
    };
    if (page.id === 'student-use-cases') return {
      ...page,
      body: `Browse by the student’s task. **Prepared demo** means a local interaction is available; **Concept only** means the opportunity has no prepared demo. Neither is evidence of measured benefit or permission to pilot.\n\n${library.chapters.map((chapter) => `- [${chapter}](#${slugifyHeading(chapter)})`).join('\n')}\n- [Microsoft platform mappings](#microsoft-platform-mappings)\n\n${library.chapters.map((chapter) =>
        `## ${chapter}\n\n${journeyStages.filter((stage) => stage.chapter === chapter).map((stage) => {
          if (!isCaseId(stage.id)) throw new Error(`Unknown library case "${stage.id}".`);
          const record = requireLibraryEntry(library.cases, stage.id);
          return `### ${stage.label}\n\n${record.problem}\n\n**${stage.status === 'prepared' ? 'Prepared demo' : 'Concept only'}.** ${caseLink(stage.id)}`;
        }).join('\n\n')}`
      ).join('\n\n')}\n\n## Microsoft platform mappings\n\n${library.platformMappings}`,
    };
    return page;
  }
  if (entry.kind === 'pattern') {
    const pattern = libraryPatterns[entry.id];
    const related = journeyStages.flatMap(({ id }) =>
      isCaseId(id) && casePatterns[id].some((patternId) => patternId === entry.id) ? [caseLink(id)] : []);
    return {
      ...page, ...libraryHeading(entry),
      body: `## Is this the right pattern?\n\n**Start simpler:** ${pattern.simpler}\n\n**Rule it out if:** ${pattern.ruleOut}\n\n${requireLibraryEntry(library.patterns, entry.id)}\n\n## Related use cases\n\n${related.map((link) => `- ${link}`).join('\n')}\n\nSee the relevant case for optional Microsoft mappings, prerequisites and source links. These examples do not establish licensing or production controls.\n\n[Plan a test and record the next decision](#/pattern-library/decision-guide).`,
    };
  }

  const stage = libraryStage(entry.id);
  const record = requireLibraryEntry(library.cases, entry.id);
  const demo = stage.status === 'prepared'
    ? `## Try a prepared example\n\nUses local rules and example data. It does not measure an outcome, verify live permissions or connect to a university system.\n\n${record.demo}`
    : `## Start with discovery\n\nNo prepared demo is available. Use the baseline and guardrail above to plan a local walkthrough before choosing a design.`;
  const hill = 'hill' in stage.portfolio
    ? `\n\n[${hillDirectory[stage.portfolio.hill].title}: demo and delivery](${hillHref(stage.portfolio.hill, 'delivery')}).`
    : '';
  return {
    ...page, ...libraryHeading(entry),
    body: `## Problem and ownership\n\n${record.problem}\n\n${record.stakeholders}\n\n## Compare the options\n\n${record.options}\n\n## Measure success and decide\n\n**Local baseline: not established.** ${record.success}\n\n**Decision guidance:** ${record.decision}\n\n## Choose a pattern\n\n${casePatterns[entry.id].map((id) => `- ${patternLink(id)}`).join('\n')}${hill}\n\n${demo}\n\n## Implementation options\n\n${record.mapping}\n\nThese are conditional mappings, not deployments or licensing entitlements. Verify the actual source, access, configuration and commercial conditions before use.\n\n[Use the decision and test record to plan a local comparison](#/pattern-library/decision-guide).`,
  };
}

export default function PatternLibraryContent({ page, entry }: { page: PageContent; entry?: LibraryEntry }) {
  return <div className="pattern-library-layout">
    <nav className="pattern-library-nav" aria-label="Pattern library">
      <ul>
        {patternLibraryPages.map((id) => <li key={id}>
          <a href={`#/${pageRoutes[id]}`} aria-current={page.id === id ? (entry ? 'location' : 'page') : undefined}>
            {id === 'pattern-library' ? 'Library overview' : pages[id].title}
          </a>
        </li>)}
      </ul>
    </nav>
    <div>
      {page.id === 'adoption-decisions' && <DecisionTestRecord />}
      <MarkdownContent page={libraryPresentation(page, entry)} className="markdown-body--pattern-library" />
      {page.id === 'skills-library' && <ul className="pattern-library-download pattern-library-download--list">
        <li><a className="button button--secondary" href={problemStatementSkillUrl} download="SKILL.md">Download the problem-statement skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={serviceWorkshopSkillUrl} download="SKILL.md">Download the service-workshop skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={comparisonDesignSkillUrl} download="SKILL.md">Download the comparison-design skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={reviewEvidenceSkillUrl} download="SKILL.md">Download the review-evidence skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={transformationHillSkillUrl} download="SKILL.md">Download the transformation-hill skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={humanAgentResponsibilityModelSkillUrl} download="SKILL.md">Download the human-agent-responsibility-model skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={microsoftCapabilityMappingSkillUrl} download="SKILL.md">Download the microsoft-capability-mapping skill (Markdown)</a></li>
        <li><a className="button button--secondary" href={qualityGateAuditSkillUrl} download="SKILL.md">Download the quality-gate-audit skill (Markdown)</a></li>
      </ul>}
    </div>
  </div>;
}

function DecisionTestRecord() {
  const [message, setMessage] = useState('');
  async function copyRecord() {
    const unavailable = 'Clipboard unavailable. Select the Markdown below or use the download link.';
    if (!navigator.clipboard) {
      setMessage(unavailable);
      return;
    }
    try {
      await navigator.clipboard.writeText(decisionRecord);
      setMessage('Decision and test record copied.');
    } catch (error) {
      if (!(error instanceof DOMException)) throw error;
      setMessage(unavailable);
    }
  }

  return <section className="library-record" aria-labelledby="library-record-title">
    <h2 id="library-record-title">Decision and test record</h2>
    <p>Use this record to agree what you will test, what would stop the work, and who decides what happens next.</p>
    <div className="hill-actions">
      <button className="button button--primary" type="button" onClick={copyRecord}>Copy the record</button>
      <a className="hill-link" href={decisionRecordUrl} download="decision-and-test-record.md">Download the record (Markdown)</a>
    </div>
    <p role="status">{message}</p>
    <details className="source-view">
      <summary>View the blank Markdown template</summary>
      <pre><code>{decisionRecord}</code></pre>
    </details>
    <details className="source-view">
      <summary>Read the worked onboarding record</summary>
      <MarkdownContent page={{ ...pages['adoption-decisions'], body: `**Discovery example, not a measured result.** The onboarding service owner wants more students ready on the first teaching day. Compare current instructions, an accessible static checklist and a read-only view.\n\n- **Baseline and target:** The real baseline is not established. Count all offer holders in a comparable intake and agree the target before testing.\n- **Checks:** Compare ready-by-day-one outcomes and staff effort. In the [prepared comparison](#/explore/onboarding), stale or denied status must not mark a student ready. Confirm the named staff fallback without using real records.\n- **Next decision:** Investigate the static checklist first. The modelled readiness example shows only three additional percentage points for the read-only view over the static option, below the example five-point threshold. Collect local accessibility, staffing, access and cost evidence before any pilot.\n- **Trace:** [Onboard and orient case](#/pattern-library/use-cases/onboard) and [onboarding hill decision brief](#/explore/hills/student-onboarding).` }} />
    </details>
  </section>;
}
