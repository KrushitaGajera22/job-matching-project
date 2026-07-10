export interface Skill {
  id: string;
  name: string;
  isActive: string;
}

export interface UpsertJobSkillsRequest {
  id: string; // Job Id
  skillIds: string[];
}
