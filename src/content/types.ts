export type PageId =
  | 'home'
  | 'study'
  | 'climate'
  | 'digital-futures'
  | 'community-health'
  | 'student-life'
  | 'support'
  | 'research'
  | 'application'
  | 'onboarding'
  | 'student'
  | 'staff'
  | 'teaching'
  | 'research-workspace'
  | 'registry'
  | 'demo'
  | 'journey-map'
  | 'lifecycle-glossary'
  | 'explore'
  | 'onboarding-comparison'
  | 'transformation-portfolio'
  | 'learn'
  | 'pattern-library'
  | 'architecture-patterns'
  | 'student-use-cases'
  | 'adoption-decisions'
  | 'build-guide'
  | 'skills-library'
  | 'about'
  | 'sector-glossary';
export type PageTemplate = 'university' | 'university-directory' | 'journey' | 'guide' | 'editorial' | 'learning' | 'article' | 'pattern-library';

export interface PageContent {
  id: PageId;
  template: PageTemplate;
  title: string;
  eyebrow: string;
  description: string;
  body: string;
}

export type ContentRegistry = Record<PageId, PageContent>;

export const patternLibraryPages = ['pattern-library', 'architecture-patterns', 'student-use-cases', 'adoption-decisions', 'build-guide', 'skills-library'] as const satisfies readonly PageId[];

export const pageIds: PageId[] = [
  'home',
  'study',
  'climate',
  'digital-futures',
  'community-health',
  'student-life',
  'support',
  'research',
  'application',
  'onboarding',
  'student',
  'staff',
  'teaching',
  'research-workspace',
  'registry',
  'demo',
  'journey-map',
  'lifecycle-glossary',
  'explore',
  'onboarding-comparison',
  'transformation-portfolio',
  'learn',
  ...patternLibraryPages,
  'about',
  'sector-glossary',
];

export const pageRoutes: Record<PageId, string> = {
  home: '',
  study: 'study',
  climate: 'study/climate',
  'digital-futures': 'study/digital-futures',
  'community-health': 'study/community-health',
  'student-life': 'student-life',
  support: 'support',
  research: 'research',
  application: 'application',
  onboarding: 'onboarding',
  student: 'student',
  staff: 'staff',
  teaching: 'teaching',
  'research-workspace': 'research-workspace',
  registry: 'registry',
  demo: 'demo',
  'journey-map': 'journey-map',
  'lifecycle-glossary': 'journey-map/glossary',
  explore: 'explore',
  'onboarding-comparison': 'explore/onboarding',
  'transformation-portfolio': 'explore/portfolio',
  learn: 'learn',
  'pattern-library': 'pattern-library',
  'architecture-patterns': 'pattern-library/patterns',
  'student-use-cases': 'pattern-library/use-cases',
  'adoption-decisions': 'pattern-library/decision-guide',
  'build-guide': 'pattern-library/build-guide',
  'skills-library': 'pattern-library/skills',
  about: 'about',
  'sector-glossary': 'glossary',
};

export const pageTemplates: Record<PageId, PageTemplate> = {
  home: 'university',
  study: 'university-directory',
  climate: 'article',
  'digital-futures': 'article',
  'community-health': 'article',
  'student-life': 'article',
  support: 'article',
  research: 'article',
  application: 'journey',
  onboarding: 'journey',
  student: 'journey',
  staff: 'article',
  teaching: 'journey',
  'research-workspace': 'journey',
  registry: 'journey',
  demo: 'guide',
  'journey-map': 'article',
  'lifecycle-glossary': 'article',
  explore: 'editorial',
  'onboarding-comparison': 'editorial',
  'transformation-portfolio': 'editorial',
  learn: 'learning',
  'pattern-library': 'pattern-library',
  'architecture-patterns': 'pattern-library',
  'student-use-cases': 'pattern-library',
  'adoption-decisions': 'pattern-library',
  'build-guide': 'pattern-library',
  'skills-library': 'pattern-library',
  about: 'article',
  'sector-glossary': 'article',
};
