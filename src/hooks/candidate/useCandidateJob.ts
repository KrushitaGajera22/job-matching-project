import { useQuery } from "@tanstack/react-query";
import { getCandidateJob } from "../../services/candidate-job.service";

export function useCandidateJob(id: string) {
  return useQuery({
    queryKey: ["candidate-job", id],
    queryFn: () => getCandidateJob(id),
    enabled: !!id,
  });
}
