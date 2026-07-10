import api from "../lib/api";
import type { MatchedCandidatesResponse } from "../types/job";

export const matchService = {
  getMatchedCandidates: (jobId: string) =>
    api.get<MatchedCandidatesResponse>(`/jobs/matches/${jobId}`),
};
