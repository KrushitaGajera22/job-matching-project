import api from "../lib/api";
import type {
  CandidateSkill,
  Skill,
  UpdateCandidateSkillsDto,
} from "../types/candidate-skill";

export async function getCandidateSkills() {
  const { data } = await api.get<CandidateSkill[]>("/candidate-skills/skills");
  return data;
}

export async function getAllSkills() {
  const { data } = await api.get<Skill[]>("/candidate-skills");
  return data.filter((skill) => skill.isActive);
}

export async function updateCandidateSkills(payload: UpdateCandidateSkillsDto) {
  const { data } = await api.patch("/candidate-skills/update-skills", payload);
  return data;
}
