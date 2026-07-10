import type { GetCandidatesParams, GetRecruitersParams } from "../types/admin";

export const adminKeys = {
  all: ["admin"] as const,

  dashboard: () => [...adminKeys.all, "dashboard"] as const,

  recruiters: () => [...adminKeys.all, "recruiters"] as const,

  recruiterList: (params?: GetRecruitersParams) =>
    [...adminKeys.recruiters(), params] as const,

  recruiter: (id: string) => [...adminKeys.recruiters(), id] as const,

  candidates: () => [...adminKeys.all, "candidates"] as const,

  candidateList: (params?: GetCandidatesParams) =>
    [...adminKeys.candidates(), params] as const,

  candidate: (id: string) => [...adminKeys.candidates(), id] as const,
};
