import { useQuery } from "@tanstack/react-query";
import { jobSkillService } from "../../../services/job-skill.service";
import { jobSkillKeys } from "../../../utils/jobSkillKeys";
import type { Skill } from "../../../types/job-skill";

export const useJobSkills = (jobId: string) => {
  return useQuery<Skill[]>({
    queryKey: jobSkillKeys.jobSkills(jobId),

    queryFn: async () => {
      const res = await jobSkillService.getJobSkills(jobId);
      return res.data;
    },

    enabled: !!jobId,
  });
};
