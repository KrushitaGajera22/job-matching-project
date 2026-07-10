import { useQuery } from "@tanstack/react-query";
import { getMatchedCandidates } from "../../services/matches.service";
import type { MatchQuery } from "../../types/match";

export function useMatches(params?: MatchQuery) {
  return useQuery({
    queryKey: ["matched-candidates", params],
    queryFn: () => getMatchedCandidates(params),
    placeholderData: (previousData) => previousData,
  });
}
