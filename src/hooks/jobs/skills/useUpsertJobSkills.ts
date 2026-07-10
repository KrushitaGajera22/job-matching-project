import { useMutation, useQueryClient } from "@tanstack/react-query";
import { jobSkillService } from "../../../services/job-skill.service";
import { jobSkillKeys } from "../../../utils/jobSkillKeys";
import { showError, showSuccess } from "../../../utils/notify";
import type { UpsertJobSkillsRequest } from "../../../types/job-skill";
import axios from "axios";

export const useUpsertJobSkills = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpsertJobSkillsRequest) =>
      jobSkillService.upsertJobSkills(data).then((res) => res.data),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: jobSkillKeys.jobSkills(variables.id),
      });

      showSuccess("Skills updated successfully.");
    },

    onError: (error) => {
      if (axios.isAxiosError(error)) {
        showError(error.response?.data?.message ?? "Failed to update skills.");
      } else {
        showError("Failed to update skills.");
      }
    },
  });
};
