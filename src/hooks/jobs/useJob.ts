import { useQuery, useQueryClient } from "@tanstack/react-query";
import { jobService } from "../../services/job.service";
import type { JobsResponse } from "../../types/job";
import { jobKeys } from "../../utils/jobKeys";

export const useJob = (id: string) => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: jobKeys.detail(id),

    queryFn: async () => {
      const res = await jobService.getJob(id);
      return res.data;
    },

    enabled: !!id,

    // Show cached list data immediately while fetching fresh details
    placeholderData: () => {
      const queries = queryClient.getQueriesData<JobsResponse>({
        queryKey: jobKeys.lists(),
      });

      for (const [, jobsResponse] of queries) {
        const job = jobsResponse?.data.find((j) => j.id === id);

        if (job) {
          return job;
        }
      }

      return undefined;
    },

    staleTime: 0,
  });
};
