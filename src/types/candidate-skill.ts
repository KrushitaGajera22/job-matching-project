export interface CandidateSkill {
  id: string;
  name: string;
  isActive: string;
}

export interface Skill {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateCandidateSkillsDto {
  skillIds: string[];
}
