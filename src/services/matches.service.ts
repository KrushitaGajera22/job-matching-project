import api from "../lib/api";
import type { MatchQuery, MatchesResponse } from "../types/match";

export async function getMatchedCandidates(params?: MatchQuery) {
  const { data } = await api.get<MatchesResponse>("/jobs/matched-candidates", {
    params,
  });

  return data;
}
