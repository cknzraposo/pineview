export type Interest = 'environment' | 'health' | 'technology';
export type StudyMode = 'campus' | 'online';
export type ProgrammeId = 'climate' | 'health' | 'technology';
export type ProgrammeRoute = '#/study/climate' | '#/study/community-health' | '#/study/digital-futures';

export interface Programme {
  id: ProgrammeId;
  title: string;
  interest: Interest;
  modes: StudyMode[];
  description: string;
  source: string;
  detailRoute: ProgrammeRoute;
}

export const programmes: Programme[] = [
  {
    id: 'climate',
    title: 'Bachelor of Climate and Communities',
    interest: 'environment',
    modes: ['campus', 'online'],
    description: 'Explore climate resilience, environmental systems and community-led responses.',
    source: 'Pine View programme catalogue, Climate and Communities entry, section 1.',
    detailRoute: '#/study/climate',
  },
  {
    id: 'health',
    title: 'Bachelor of Community Health',
    interest: 'health',
    modes: ['campus'],
    description: 'Explore wellbeing, health promotion and the communities they serve.',
    source: 'Pine View programme catalogue, Community Health entry, section 2.',
    detailRoute: '#/study/community-health',
  },
  {
    id: 'technology',
    title: 'Bachelor of Digital Futures',
    interest: 'technology',
    modes: ['campus', 'online'],
    description: 'Explore software, responsible technology and digital problem-solving.',
    source: 'Pine View programme catalogue, Digital Futures entry, section 3.',
    detailRoute: '#/study/digital-futures',
  },
];
