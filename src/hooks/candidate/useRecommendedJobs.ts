import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRecommendedJobs } from "../../services/candidate.service";
import type { GetRecommendedJobsParams } from "../../types/candidate";
import { recommendedJobKeys } from "../../utils/recommendedJobKeys";

export function useRecommendedJobs(params?: GetRecommendedJobsParams) {
  return useQuery({
    queryKey: recommendedJobKeys.list(params),
    queryFn: () => getRecommendedJobs(params),
    placeholderData: keepPreviousData,
  });
}
