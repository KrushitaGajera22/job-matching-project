import type { GetRecruitersParams } from "../types/admin";

export const recruiterKeys = {
  all: ["recruiters"] as const,

  list: (params?: GetRecruitersParams) =>
    [...recruiterKeys.all, "list", params] as const,

  detail: (id: string) => [...recruiterKeys.all, id] as const,
};
