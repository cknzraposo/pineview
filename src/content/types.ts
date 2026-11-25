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
  | 'explore'
  | 'learn'
  | 'about';
export type PageTemplate = 'university' | 'university-directory' | 'journey' | 'guide' | 'editorial' | 'learning' | 'article';

export interface PageContent {
  id: PageId;
  template: PageTemplate;
  title: string;
  eyebrow: string;
  description: string;
  body: string;
}

export type ContentRegistry = Record<PageId, PageContent>;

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
  'explore',
  'learn',
  'about',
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
  explore: 'explore',
  learn: 'learn',
  about: 'about',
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
  explore: 'editorial',
  learn: 'learning',
  about: 'article',
};
