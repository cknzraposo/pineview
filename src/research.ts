export interface ResearchObservation {
  location: string;
  firstReading: number;
  secondReading: number;
}

export function averageDifference(observations: ResearchObservation[]): number {
  if (!observations.length) throw new Error('At least one research observation is required.');
  const totalDifference = observations.reduce((total, observation) =>
    total + observation.secondReading - observation.firstReading, 0);
  return totalDifference / observations.length;
}
