import { useQuery } from "@tanstack/react-query";
import { getAllSkills } from "../../services/candidate-skill.service";

export function useAllSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: getAllSkills,
  });
}
