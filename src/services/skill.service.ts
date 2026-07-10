import api from "../lib/api";
import type {
  SkillsResponse,
  GetSkillsParams,
  CreateSkillsRequest,
  UpdateSkillRequest,
  Skill,
  ToggleSkillRequest,
} from "../types/skill";

export const skillService = {
  getSkills(params: GetSkillsParams) {
    return api.get<SkillsResponse>("/skills", {
      params,
    });
  },

  createSkills(data: CreateSkillsRequest) {
    return api.post("/skills", data);
  },

  updateSkill(data: UpdateSkillRequest) {
    return api.patch(`/skills`, data);
  },

  toggleSkill: (data: ToggleSkillRequest) => {
    return api.patch<Skill>("/skills/active-deactive-skill", data);
  },

  deleteSkill(id: string) {
    return api.delete(`/skills/${id}`);
  },
};
