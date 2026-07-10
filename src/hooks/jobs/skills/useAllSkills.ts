import { useQuery } from "@tanstack/react-query";
import { jobSkillService } from "../../../services/job-skill.service";
import { jobSkillKeys } from "../../../utils/jobSkillKeys";
import type { Skill } from "../../../types/job-skill";

export const useAllSkills = () => {
  return useQuery<Skill[]>({
    queryKey: jobSkillKeys.list(),

    queryFn: async () => {
      const res = await jobSkillService.getAllSkills();
      return res.data;
    },

    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
