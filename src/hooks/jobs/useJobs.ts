import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { jobService } from "../../services/job.service";
import type { GetJobsParams, JobsResponse } from "../../types/job";
import { jobKeys } from "../../utils/jobKeys";

export const useJobs = (params?: GetJobsParams) => {
  return useQuery<JobsResponse>({
    queryKey: jobKeys.list(params),

    queryFn: async () => {
      const res = await jobService.getJobs(params);
      return res.data;
    },

    placeholderData: keepPreviousData,
  });
};
