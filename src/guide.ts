import { programmes } from '../data/demo/prospective-student-guide/catalogue.ts';
import type { Interest, Programme, ProgrammeId, StudyMode } from '../data/demo/prospective-student-guide/catalogue.ts';

export type { Interest, Programme, ProgrammeId, StudyMode };

export const programmeRoutes: Record<ProgrammeId, Programme['detailRoute']> = {
  climate: '#/study/climate',
  health: '#/study/community-health',
  technology: '#/study/digital-futures',
};

export function findProgrammes(interest: Interest, mode: StudyMode): Programme[] {
  return programmes.filter((programme) => programme.interest === interest && programme.modes.includes(mode));
}
