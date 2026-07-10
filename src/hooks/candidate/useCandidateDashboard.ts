import { useQuery } from "@tanstack/react-query";
import { getCandidateDashboard } from "../../services/candidate.service";

export function useCandidateDashboard() {
  return useQuery({
    queryKey: ["candidate-dashboard"],
    queryFn: getCandidateDashboard,
  });
}
