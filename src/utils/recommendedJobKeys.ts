import type { GetRecommendedJobsParams } from "../types/candidate";

export const recommendedJobKeys = {
  all: ["jobs"] as const,

  lists: () => [...recommendedJobKeys.all, "list"] as const,

  list: (params?: GetRecommendedJobsParams) =>
    [...recommendedJobKeys.lists(), params] as const,
};
