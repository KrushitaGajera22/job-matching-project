import api from "../lib/api";
import type { Skill, UpsertJobSkillsRequest } from "../types/job-skill";

export const jobSkillService = {
  // Dropdown
  getAllSkills: () => api.get<Skill[]>("/job-skills"),

  // Selected skills of one job
  getJobSkills: (jobId: string) =>
    api.get<Skill[]>(`/job-skills/skills/${jobId}`),

  // Assign skills to job
  upsertJobSkills: (data: UpsertJobSkillsRequest) =>
    api.patch("/job-skills/update-skills", data),
};
