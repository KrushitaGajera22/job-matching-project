export interface CandidateJob {
  id: string;
  title: string;
  description: string;
  location: string;
  minExperience: number;
  maxExperience: number;
  finalScore: number;
  matchPercentage: number;
  skills: Skill[];
}

export interface Skill {
  id: string;
  name: string;
}
