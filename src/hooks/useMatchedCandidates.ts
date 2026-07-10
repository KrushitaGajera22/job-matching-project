import { useQuery } from "@tanstack/react-query";
import { matchService } from "../services/match.service";

export const useMatchedCandidates = (jobId: string) => {
  return useQuery({
    queryKey: ["job-matches", jobId],
    queryFn: async () => {
      const res = await matchService.getMatchedCandidates(jobId);
      return res.data;
    },
    enabled: !!jobId,
  });
};
