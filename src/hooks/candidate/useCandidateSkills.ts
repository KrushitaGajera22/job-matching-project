import { useQuery } from "@tanstack/react-query";
import { getCandidateSkills } from "../../services/candidate-skill.service";

export function useCandidateSkills() {
  return useQuery({
    queryKey: ["candidate-skills"],
    queryFn: getCandidateSkills,
  });
}
