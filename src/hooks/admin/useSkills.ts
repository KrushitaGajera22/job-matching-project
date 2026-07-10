import { useQuery } from "@tanstack/react-query";
import { skillService } from "../../services/skill.service";
import { skillKeys } from "../../utils/skillKeys";
import type { GetSkillsParams } from "../../types/skill";

export function useSkills(params: GetSkillsParams) {
  return useQuery({
    queryKey: skillKeys.list(params),

    queryFn: async () => {
      const res = await skillService.getSkills(params);
      return res.data;
    },

    placeholderData: (previous) => previous,
  });
}
