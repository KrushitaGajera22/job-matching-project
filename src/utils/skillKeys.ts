import type { GetSkillsParams } from "../types/skill";

export const skillKeys = {
  all: ["skills"] as const,

  list: (params?: GetSkillsParams) => [...skillKeys.all, params] as const,

  detail: (id: string) => [...skillKeys.all, id] as const,
};
